import { catalogPrefix } from '../../parser/src/bodocard.ts'
import { multicategoryTag } from './classification-rules.mts'
import type { TaggedPartner } from './model.mts'

const ignoredCategories = new Set(['19', '24', '30'])

export function formatClassificationAudit(partners: readonly TaggedPartner[]): string {
  const groups = new Map<string, { categories: string[]; names: string[] }>()
  for (const partner of partners) {
    const categories = partner.sources
      .filter(url => url.startsWith(catalogPrefix))
      .map(url => url.slice(catalogPrefix.length))
      .filter(code => !ignoredCategories.has(code))
    const key = categories.join(',')
    if (!groups.has(key)) groups.set(key, { categories, names: [] })
    groups.get(key)?.names.push(partner.label)
  }

  const ordered = [...groups.entries()].sort(([keyA, a], [keyB, b]) =>
    a.categories.length - b.categories.length
    || b.names.length - a.names.length
    || (keyA < keyB ? -1 : Number(keyA > keyB)),
  )
  const lines = ordered.map(([key, { names }]) => `${key || 'NONE'} ${String(names.length)} ${names.join('| ')}`)
  const multicategory = partners.filter(partner => partner.tags.includes(multicategoryTag)).length
  const tagged = partners.filter(partner => partner.tags.length > 0).length
  lines.push(`${String(partners.length)} partners, ${String(multicategory)} multi-category, ${String(tagged)} with tags`)
  return lines.join('\n') + '\n'
}
