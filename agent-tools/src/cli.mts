import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { readJson, readOptionalText, readText, withFileLock, writeAtomic, writeJson } from '../../parser/src/files.ts'
import type { PublishedPartner, SourcePartner } from '../../parser/src/model.ts'
import { buildCatalog, renderCatalog } from './catalog.mts'
import { formatClassificationAudit } from './classification-audit.mts'
import { editorialTags } from './classification-rules.mts'
import { applyEditorialRules } from './editorial.mts'
import type { TaggedPartner } from './model.mts'
import { encodePartnerTags, normalizeTagRegistry } from './tag-registry.mts'

const toolsDir = join(import.meta.dirname, '..')
const root = join(toolsDir, '..')
const dataDir = join(root, 'data')
const parserCache = join(root, 'parser', '.cache')
const providersPath = join(parserCache, 'providers.json')
const overridesPath = join(parserCache, 'store-websites.json')
const dataPath = join(dataDir, 'data.json')
const tagsPath = join(dataDir, 'tags.json')
const syncPath = join(dataDir, 'sync.json')

async function readSnapshot(): Promise<SourcePartner[]> {
  const text = await readOptionalText(providersPath)
  if (text === undefined) throw new Error('Missing provider snapshot. Run npm run refresh from parser/.')
  const providers = JSON.parse(text)
  if (!Array.isArray(providers) || providers.length === 0) {
    throw new Error('The provider snapshot is empty or invalid. Run npm run refresh from parser/.')
  }
  return providers
}

async function pending(): Promise<void> {
  const providers = await readSnapshot()
  const untagged = providers
    .filter(({ label }) => !editorialTags.get(label)?.length)
    .map(({ value, label, website, sources: [activationUrl] }) => ({ value, label, website, activationUrl }))
  console.log(JSON.stringify(untagged, null, 2))
}

async function enrich(): Promise<void> {
  await withFileLock(join(parserCache, 'partner-data.lock'), async () => {
    const [providers, registryText, overridesText, previous] = await Promise.all([
      readSnapshot(),
      readOptionalText(tagsPath),
      readOptionalText(overridesPath),
      readJson<PublishedPartner[]>(dataPath),
    ])
    const activeIds = new Set(previous.filter(({ active }) => active).map(({ value }) => value))
    const activeProviders = providers.filter(({ value }) => activeIds.has(value))
    const partners = applyEditorialRules(activeProviders, new Map(Object.entries(JSON.parse(overridesText ?? '{}'))))
    const audit = formatClassificationAudit(partners)
    const { registry, records } = encodePartnerTags(partners, normalizeTagRegistry(JSON.parse(registryText ?? '{}')))
    const byId = new Map(records.map(partner => [partner.value, partner]))
    const updated = previous.map(partner => {
      const editorial = byId.get(partner.value)
      return editorial ? { ...editorial, active: partner.active } : partner
    })
    await writeJson(tagsPath, registry)
    await writeJson(dataPath, updated)
    await writeAtomic(join(toolsDir, '.cache', 'classification-audit.txt'), audit)
    await writeJson(syncPath, { lastClassifiedAt: new Date().toISOString() })
    console.log(audit.trimEnd().split('\n').at(-1))
  })
}

async function build(write: boolean): Promise<void> {
  const [records, registryText] = await Promise.all([
    readJson<(PublishedPartner | TaggedPartner)[]>(dataPath),
    readOptionalText(tagsPath),
  ])
  const registry = normalizeTagRegistry(JSON.parse(registryText ?? '{}'))
  const activeRecords = records.filter(record => !('active' in record) || record.active !== false)
  const partners = activeRecords.map(record => {
    if ('tags' in record) return record
    const { tagIds, ...partner } = record
    const tags = tagIds.map(id => {
      if (!Object.hasOwn(registry, id)) throw new Error(`Unknown tag ID ${id} for ${partner.label}`)
      return registry[id].label
    })
    return { ...partner, tags }
  })

  if (partners.some(partner => partner.website === undefined)) {
    const [snapshotText, overridesText] = await Promise.all([
      readOptionalText(providersPath),
      readOptionalText(overridesPath),
    ])
    const providers: SourcePartner[] = JSON.parse(snapshotText ?? '[]')
    const overrides = new Map<string, string>(Object.entries(JSON.parse(overridesText ?? '{}')))
    const websites = new Map(providers.map(({ sources: [url], website }) => [url, website]))
    for (const partner of partners) {
      if (partner.website === undefined) {
        partner.website = websites.get(partner.sources[0]) ?? overrides.get(partner.label) ?? null
      }
    }
  }

  const entries = buildCatalog(partners)
  const missing = entries.filter(entry => !entry.website)
  console.log(`${entries.length - missing.length} official links, ${missing.length} missing`)
  for (const { label, url } of missing) console.log(label, url)
  if (write) {
    const template = await readText(join(root, 'app', 'catalog-template.html'))
    await writeAtomic(join(root, 'bodocard-catalog.html'), renderCatalog(template, entries, registry))
  }
}

const usage = `Commands:
  pending           List providers without editorial tags
  enrich            Apply editorial rules and write partner data, tags, and audit
  build [--write]   Report website coverage and optionally write the catalog`

async function main([command, ...args]: string[]): Promise<void> {
  if (command === undefined || command === '--help') {
    console.log(usage)
    return
  }
  const { values } = parseArgs({
    args,
    options: command === 'build' ? { write: { type: 'boolean' } } : {},
  })
  switch (command) {
    case 'pending':
      return pending()
    case 'enrich':
      return enrich()
    case 'build':
      return build(values.write === true)
    default:
      throw new Error(`Unknown command: ${command}\n${usage}`)
  }
}

try {
  await main(process.argv.slice(2))
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
