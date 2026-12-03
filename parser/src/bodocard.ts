const origin = 'https://bodocard.ua'

export const activationUrl = `${origin}/activate/`
export const catalogPrefix = `${origin}/provider-catalog-filter/?categoryId=`

export function catalogUrl(categoryId: string): string {
  return catalogPrefix + categoryId
}

export function storePageName(url: string): string {
  const slug = new URL(url).pathname.replace(/\/+$/, '').split('/').at(-1)
  if (!slug || slug === '.' || slug === '..') {
    throw new Error(`Invalid store activation URL: ${url}`)
  }
  return `${slug}.html`
}
