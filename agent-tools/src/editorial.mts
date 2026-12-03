import type { SourcePartner } from '../../parser/src/model.ts'
import { displayLabels, editorialTags, extraSources } from './classification-rules.mts'
import type { TaggedPartner } from './model.mts'

export function applyEditorialRules(providers: readonly SourcePartner[], websites: ReadonlyMap<string, string>): TaggedPartner[] {
  return providers.map(({ value, label, website, sources: [activationUrl, ...sources] }) => {
    const displayLabel = displayLabels.get(label)
    const extraSource = Object.hasOwn(extraSources, label) ? extraSources[label] : undefined
    return {
      value,
      label,
      website: website ?? websites.get(label) ?? null,
      ...(displayLabel ? { displayLabel } : {}),
      tags: [...(editorialTags.get(label) ?? [])],
      sources: [activationUrl, ...(extraSource ? [extraSource] : []), ...sources],
    }
  })
}
