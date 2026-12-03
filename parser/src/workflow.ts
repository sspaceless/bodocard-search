import { access } from 'node:fs/promises'
import { join } from 'node:path'
import { storePageName } from './bodocard.ts'
import { downloadSources, downloadStorePages } from './downloads.ts'
import { readJson, readOptionalText, readText, withFileLock, writeAtomic, writeJson } from './files.ts'
import type { Provider, ProviderOption, PublishedPartner } from './model.ts'
import { collectProviders, reconcilePartnerActivity } from './providers.ts'
import { parseActivationPage, parseCatalogPage, parseStoreWebsite } from './source-html.ts'

const parserDir = join(import.meta.dirname, '..')
const cache = join(parserDir, '.cache')
const activation = join(cache, 'activate.html')
const optionsPath = join(cache, 'bodocard-options.json')
const storeDirectory = join(cache, 'store-pages')
const snapshotPath = join(cache, 'providers.json')
const dataPath = join(parserDir, '..', 'data', 'data.json')
const syncPath = join(parserDir, '..', 'data', 'sync.json')
const updateLock = join(cache, 'partner-data.lock')

export async function fetchSources(): Promise<void> {
  const count = await downloadSources((file, html) => writeAtomic(join(cache, file), html))
  console.log(`Downloaded the activation page and ${String(count)} catalog filters to ${cache}`)
}

export async function parseOptions(html = activation, output = optionsPath): Promise<void> {
  const { options } = parseActivationPage(await readText(html))
  if (!options.length) throw new Error(`No provider options found in ${html}`)
  await writeJson(output, options)
  console.log(`${String(options.length)} options written to ${output}`)
}

async function readProviders(): Promise<Provider[]> {
  const [html, options] = await Promise.all([readText(activation), readJson<ProviderOption[]>(optionsPath)])
  const { categoryIds } = parseActivationPage(html)
  const catalogs = await Promise.all(categoryIds.map(async id => [
    id, parseCatalogPage(await readText(join(cache, 'catalog', `${id}.html`))),
  ] as const))
  return collectProviders(options, new Map(catalogs))
}

async function downloadStores(providers: readonly Provider[]): Promise<void> {
  const stores = new Map(providers.map(({ sources: [url] }) => [storePageName(url), url]))
  const existing = await Promise.all([...stores].map(async ([file, url]) => {
    try {
      await access(join(storeDirectory, file))
      return undefined
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
      return { file, url }
    }
  }))
  const failed = await downloadStorePages(existing.filter(store => store !== undefined),
    (file, html) => writeAtomic(join(storeDirectory, file), html))
  if (failed.length) console.warn(`Could not download ${String(failed.length)} store pages:\n${failed.join('\n')}`)
}

async function writeSnapshot(providers: readonly Provider[], recordSync = false): Promise<void> {
  const rows = await Promise.all(providers.map(async provider => {
    const html = await readOptionalText(join(storeDirectory, storePageName(provider.sources[0])))
    return {
      ...provider,
      website: html === undefined ? null : parseStoreWebsite(html) ?? null,
    }
  }))
  await withFileLock(updateLock, async () => {
    const [previousText, syncText] = await Promise.all([
      readOptionalText(dataPath),
      recordSync ? readOptionalText(syncPath) : undefined,
    ])
    const sync = JSON.parse(syncText ?? '{}') as Record<string, unknown>
    const previous = JSON.parse(previousText ?? '[]') as PublishedPartner[]
    const partners = reconcilePartnerActivity(rows, previous)
    await writeJson(snapshotPath, rows)
    await writeJson(dataPath, partners)
    if (recordSync) await writeJson(syncPath, { ...sync, lastSyncedAt: new Date().toISOString() })
    console.log(`${String(rows.length)} BODOCARD providers written to ${snapshotPath}, ${String(partners.length - rows.length)} inactive retained`)
  })
}

export async function fetchStores(): Promise<void> {
  await downloadStores(await readProviders())
}

export async function extract(): Promise<void> {
  await writeSnapshot(await readProviders())
}

export async function refresh(): Promise<void> {
  await fetchSources()
  await parseOptions()
  const providers = await readProviders()
  await downloadStores(providers)
  await writeSnapshot(providers, true)
}
