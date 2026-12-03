export interface ProviderOption {
  value: string
  label: string
}

export interface Provider extends ProviderOption {
  sources: [activationUrl: string, ...otherSources: string[]]
}

export interface SourcePartner extends Provider {
  website: string | null
}

export interface CatalogLink {
  label: string
  activationUrl: string
}

export interface PublishedPartner extends SourcePartner {
  tagIds: string[]
  displayLabel?: string
  active: boolean
}
