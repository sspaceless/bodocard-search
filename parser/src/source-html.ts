import { Parser } from 'htmlparser2'
import { catalogPrefix } from './bodocard.ts'
import type { CatalogLink, ProviderOption } from './model.ts'

export function parseActivationPage(html: string): {
  options: ProviderOption[]
  categoryIds: string[]
} {
  const categoryIds = new Set<string>()
  const options: ProviderOption[] = []
  let inProviderSelect = false
  let option: { value?: string; label: string } | undefined

  const parser = new Parser({
    onopentag(tag, attributes: Partial<Record<string, string>>) {
      if (tag === 'select') {
        inProviderSelect = attributes.id === 'activation_data_providersData_0_provider'
      }
      if (tag === 'option' && inProviderSelect) {
        option = { value: attributes.value, label: '' }
      }
      if (tag === 'a' && attributes.href?.startsWith(catalogPrefix)) {
        const id = attributes.href.slice(catalogPrefix.length)
        if (/^\d+$/.test(id)) categoryIds.add(id)
      }
    },
    ontext(text) {
      if (option) option.label += text
    },
    onclosetag(tag) {
      if (tag === 'option' && option) {
        const label = option.label.trim()
        options.push({ value: option.value ?? label, label })
        option = undefined
      }
      if (tag === 'select') inProviderSelect = false
    },
  })
  parser.end(html)
  return { options, categoryIds: [...categoryIds] }
}

export function parseCatalogPage(html: string): CatalogLink[] {
  const links: CatalogLink[] = []
  const parser = new Parser({
    onopentag(tag, attributes: Partial<Record<string, string>>) {
      if (tag === 'a' && attributes.href && attributes['data-title']) {
        links.push({ label: attributes['data-title'].trim(), activationUrl: attributes.href })
      }
    },
  })
  parser.end(html)
  return links
}

export function parseStoreWebsite(html: string): string | undefined {
  let website: string | undefined
  const parser = new Parser({
    onopentag(_tag, attributes: Partial<Record<string, string>>) {
      if (website || !attributes.class?.split(/\s+/).includes('activation-info__link')) return
      const encoded = attributes['data-link']
      if (!encoded || !/^[\dA-Za-z+/=\s]+$/.test(encoded)) return

      try {
        const decoded = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.from(encoded, 'base64')).trim()
        if (!/^https?:\/\//i.test(decoded)) return
        const url = new URL(decoded)
        if (url.hostname && !url.username && !url.password) website = decoded
      } catch {
        // Malformed source links are skipped so a later valid link can be used.
      }
    },
  })
  parser.end(html)
  return website
}
