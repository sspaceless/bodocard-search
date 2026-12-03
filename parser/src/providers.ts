import assert from 'node:assert/strict'
import { catalogUrl } from './bodocard.ts'
import type { CatalogLink, Provider, ProviderOption, PublishedPartner, SourcePartner } from './model.ts'

export function collectProviders(
  options: readonly ProviderOption[],
  catalogs: ReadonlyMap<string, readonly CatalogLink[]>,
): Provider[] {
  const links = new Map<string, string>()
  const memberships = new Map<string, Set<string>>()
  for (const [code, catalog] of catalogs) {
    for (const { label, activationUrl } of catalog) {
      links.set(label, activationUrl)
      if (code === '0') continue
      if (!memberships.has(label)) memberships.set(label, new Set())
      memberships.get(label)?.add(code)
    }
  }

  const ids = new Set<string>()
  const partners: Provider[] = []
  for (const option of options) {
    if (!option.value) continue
    const { label, value } = option
    assert(!ids.has(value), `Duplicate provider ID: ${value}`)
    ids.add(value)
    const activationUrl = links.get(label)
    assert(activationUrl, `Missing catalog link for ${label}`)
    const categories = memberships.get(label) ?? new Set<string>()
    partners.push({
      ...option,
      sources: [activationUrl, ...[...categories].map(catalogUrl)],
    })
  }
  assert(partners.length > 0, 'No providers found')
  return partners
}

export function reconcilePartnerActivity(
  providers: readonly SourcePartner[],
  previous: readonly PublishedPartner[],
): PublishedPartner[] {
  const previousById = new Map(previous.map(partner => [partner.value, partner]))
  const activeIds = new Set(providers.map(provider => provider.value))
  const active = providers.map(provider => {
    const saved = previousById.get(provider.value)
    return saved ? { ...saved, active: true } : { ...provider, tagIds: [], active: true }
  })
  const inactive = previous
    .filter(partner => !activeIds.has(partner.value))
    .map(partner => ({ ...partner, active: false }))
  return [...active, ...inactive]
}
