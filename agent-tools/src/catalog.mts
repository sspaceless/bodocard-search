import type { CatalogEntry, TaggedPartner } from './model.mts'
import type { TagRegistry } from './tag-registry.mts'

export function buildCatalog(
  partners: readonly TaggedPartner[],
): CatalogEntry[] {
  return partners.map(({ label, displayLabel, tags, website, sources: [url] }) => ({
    label,
    displayLabel,
    tags,
    url,
    website: website ?? null,
  }))
}

function embeddedJson(value: unknown): string {
  return JSON.stringify(value).replaceAll('<', '\\u003c')
}

export function renderCatalog(
  template: string,
  entries: readonly CatalogEntry[],
  registry: TagRegistry,
): string {
  const colors = Object.fromEntries(Object.values(registry)
    .sort((a, b) => a.label < b.label ? -1 : Number(a.label > b.label))
    .map(({ label, color }) => [label, color]))
  const data = {
    __DATASET__: embeddedJson(entries),
    __TAG_COLORS__: embeddedJson(colors),
  }
  for (const key of Object.keys(data)) {
    if (!template.includes(key)) throw new Error(`Missing ${key} in the catalog template`)
  }
  return template.replace(/__DATASET__|__TAG_COLORS__/g, key => data[key as keyof typeof data])
}
