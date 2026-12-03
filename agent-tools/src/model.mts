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
