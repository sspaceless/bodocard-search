import { setTimeout as delay } from 'node:timers/promises'
import { activationUrl, catalogUrl } from './bodocard.ts'
import { parseActivationPage } from './source-html.ts'

type Request = typeof fetch

async function fetchSource(
  request: Request,
  url: string,
  headers?: HeadersInit,
): Promise<string> {
  let failure: unknown
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await request(url, { headers, signal: AbortSignal.timeout(30_000) })
      if (!response.ok) {
        await response.body?.cancel()
        throw new Error(`HTTP ${String(response.status)}`)
      }
      return await response.text()
    } catch (error) {
      failure = error
      if (attempt < 3) await delay(1_000 * 2 ** attempt)
    }
  }
  throw new Error(`Could not download ${url}: ${String(failure)}`, { cause: failure })
}

export async function downloadSources(
  save: (file: string, html: string) => Promise<void>,
  request: Request = fetch,
): Promise<number> {
  const activation = await fetchSource(request, activationUrl)
  const { categoryIds } = parseActivationPage(activation)
  if (!categoryIds.length) throw new Error('No catalog filters found on the BODOCARD activation page.')

  for (const id of categoryIds) {
    const html = await fetchSource(request, catalogUrl(id), { 'X-Requested-With': 'XMLHttpRequest' })
    await save(`catalog/${id}.html`, html)
  }
  await save('activate.html', activation)
  return categoryIds.length
}

export async function downloadStorePages(
  stores: readonly { file: string; url: string }[],
  save: (file: string, html: string) => Promise<void>,
  {
    request = fetch,
    pause = delay,
    progress = console.log,
  }: {
    request?: Request
    pause?: (milliseconds: number) => Promise<unknown>
    progress?: (attempt: number, start: number, total: number, statuses: number[]) => void
  } = {},
): Promise<string[]> {
  let pending = stores
  for (let attempt = 0; attempt < 3 && pending.length; attempt++) {
    const failed: typeof stores[number][] = []
    for (let start = 0; start < pending.length; start += 3) {
      const batch = pending.slice(start, start + 3)
      const statuses = await Promise.all(batch.map(async ({ file, url }) => {
        let status: number
        let html: string | undefined
        try {
          const response = await request(url, { signal: AbortSignal.timeout(15_000) })
          status = response.status
          if (status === 200 || status === 404) html = await response.text()
          else await response.body?.cancel()
        } catch {
          return 0
        }
        if (html !== undefined) await save(file, html)
        return status
      }))
      failed.push(...batch.filter((_, index) => ![200, 404].includes(statuses[index])))
      if (start % 30 === 0) progress(attempt, start, pending.length, statuses)
      await pause(statuses.includes(429) ? 2_000 : 270)
    }
    pending = failed
  }
  return pending.map(({ url }) => url)
}
