import { createHash } from 'node:crypto'
import type { PartnerRecord, TaggedPartner } from './model.mts'

interface Tag {
  label: string
  color: string
}

export type TagRegistry = Readonly<Record<string, Tag>>

function tagHash(label: string): string {
  return createHash('sha256').update(label).digest('hex')
}

function defaultColor(hash: string): string {
  const hue = Number.parseInt(hash.slice(0, 4), 16) % 360
  return `hsl(${String(hue)} 65% 86%)`
}

export function normalizeTagRegistry(
  registry: Readonly<Record<string, Tag | { id: string; color: string } | string>>,
): TagRegistry {
  const tags = new Map<string, Tag>()
  const labels = new Set<string>()
  for (const [key, entry] of Object.entries(registry)) {
    const [id, tag] = typeof entry === 'string'
      ? [entry, { label: key, color: defaultColor(tagHash(key)) }]
      : 'id' in entry
        ? [entry.id, { label: key, color: entry.color }]
        : [key, entry]
    if (tags.has(id)) throw new Error(`Duplicate tag ID: ${id}`)
    if (labels.has(tag.label)) throw new Error(`Duplicate tag label: ${tag.label}`)
    tags.set(id, tag)
    labels.add(tag.label)
  }
  return Object.fromEntries(tags)
}

export function encodePartnerTags(
  partners: readonly TaggedPartner[],
  existing: TagRegistry,
): { registry: TagRegistry; records: PartnerRecord[] } {
  const tagsById = new Map(Object.entries(existing))
  const idsByLabel = new Map([...tagsById].map(([id, { label }]) => [label, id]))
  const records = partners.map(({ tags, ...partner }) => {
    const tagIds = tags.map(label => {
      const existingId = idsByLabel.get(label)
      if (existingId !== undefined) return existingId
      const hash = tagHash(label)
      const id = hash.slice(0, 16)
      const duplicate = tagsById.get(id)
      if (duplicate) throw new Error(`Duplicate tag ID ${id} for ${label} and ${duplicate.label}`)
      tagsById.set(id, { label, color: defaultColor(hash) })
      idsByLabel.set(label, id)
      return id
    })
    return { ...partner, tagIds }
  })
  const registry = Object.fromEntries([...tagsById].sort(([a], [b]) => a < b ? -1 : Number(a > b)))
  return { registry, records }
}
