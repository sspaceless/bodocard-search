import { parseArgs } from 'node:util'
import { extract, fetchSources, fetchStores, parseOptions, refresh } from './workflow.ts'

const usage = `Commands:
  refresh                             Download sources, write the provider snapshot, and update activity
  fetch-sources                       Download the activation page and category pages
  parse-options [html] [--output path] Extract provider options from saved HTML
  fetch-stores                        Download uncached store pages
  extract                             Write the provider snapshot from cached HTML and update activity`

async function main([command, ...args]: [command?: string, ...args: string[]]): Promise<void> {
  if (command === undefined || command === '--help') {
    console.log(usage)
    return
  }

  const parsed = parseArgs({
    args,
    options: command === 'parse-options' ? { output: { type: 'string' } } : {},
    allowPositionals: command === 'parse-options',
  })
  if (parsed.positionals.length > 1) throw new Error('Expected one HTML input path')

  switch (command) {
    case 'refresh':
      return refresh()
    case 'fetch-sources':
      return fetchSources()
    case 'parse-options':
      return parseOptions(parsed.positionals[0], typeof parsed.values.output === 'string' ? parsed.values.output : undefined)
    case 'fetch-stores':
      return fetchStores()
    case 'extract':
      return extract()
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
