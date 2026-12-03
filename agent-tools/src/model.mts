import type { Provider } from '../../parser/src/model.ts'

interface EditorialPartner extends Provider {
  displayLabel?: string
  website?: string | null
}

export interface TaggedPartner extends EditorialPartner {
  tags: string[]
}

export interface PartnerRecord extends EditorialPartner {
  tagIds: string[]
}

export interface CatalogEntry {
  label: string
  displayLabel?: string
  tags: string[]
  url: string
  website: string | null
}
