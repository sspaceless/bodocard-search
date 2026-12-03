import partners from '../../data/data.json';
import tagRegistry from '../../data/tags.json';

interface Tag { label: string; color: string }
interface Partner {
  value: string;
  label: string;
  displayLabel?: string;
  website?: string | null;
  sources: string[];
  tagIds: string[];
  active?: boolean;
}

const tagsById: Partial<Record<string, Tag>> = tagRegistry;
const publishedPartners: readonly Partner[] = partners;

export function normalize(value: string) {
  return value.toLocaleLowerCase('uk').normalize('NFKC').replace(/['’ʼ]/g, '');
}

export const catalog = publishedPartners.filter((partner) => partner.active !== false).map((partner) => {
  const tags = partner.tagIds.map((id) => {
    const tag = tagsById[id];
    if (!tag) throw new Error(`Unknown tag ID ${id} for ${partner.label}`);
    return tag;
  });
  return {
    id: partner.value,
    displayLabel: partner.displayLabel?.length ? partner.displayLabel : partner.label,
    website: partner.website,
    activationUrl: partner.sources[0],
    tags,
    searchText: normalize([partner.label, partner.displayLabel, ...tags.map((tag) => tag.label)].join(' ')),
  };
});

export type CatalogRow = (typeof catalog)[number];
export type { Tag };

export const catalogTags = [...new Map(
  catalog.flatMap((row) => row.tags.map((tag) => [tag.label, tag] as const)),
).values()].sort((a, b) => a.label.localeCompare(b.label, 'uk'));
