const assert = require('node:assert/strict');
const test = require('node:test');
const { existsSync } = require('node:fs');
const { join } = require('node:path');
const snapshot = join(__dirname, '../../parser/.cache/providers.json');
const partners = require('../../data/data.json');
const tags = require('../../data/tags.json');
const sync = require('../../data/sync.json');

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isNonemptyText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

test('tag registry has unique labels and valid IDs', () => {
  assert(isRecord(tags), 'tags.json must be an object keyed by tag ID');
  const labels = new Set();

  for (const [id, tag] of Object.entries(tags)) {
    assert.match(id, /^[a-f0-9]{16}$/, `Invalid tag ID: ${id}`);
    assert(isRecord(tag), `Tag ${id} must be an object`);
    assert.deepEqual(Object.keys(tag).sort(), ['color', 'label'], `Unexpected fields for tag ${id}`);
    assert(isNonemptyText(tag.label), `Missing label for tag ${id}`);
    assert(isNonemptyText(tag.color), `Missing color for tag ${id}`);
    assert(!labels.has(tag.label), `Duplicate tag label: ${tag.label}`);
    labels.add(tag.label);
  }
});

test('sync metadata records a UTC classification timestamp', () => {
  assert(isRecord(sync), 'sync.json must be an object');
  const timestamp = sync.lastClassifiedAt;
  assert(isNonemptyText(timestamp), 'Missing lastClassifiedAt in sync.json');
  const instant = new Date(timestamp);
  assert(Number.isFinite(instant.getTime()), 'Invalid lastClassifiedAt timestamp');
  assert.equal(instant.toISOString(), timestamp, 'lastClassifiedAt must be an ISO 8601 UTC timestamp');
});

test('the BODOCARD snapshot contains only source fields and unique provider IDs', {
  skip: !existsSync(snapshot) && 'Provider snapshot is absent from the cache',
}, () => {
  const providers = require(snapshot);
  assert(Array.isArray(providers) && providers.length > 0, 'providers.json must be a non-empty array');
  const ids = new Set();

  for (const [index, provider] of providers.entries()) {
    const row = `Source provider at index ${index}`;
    assert(isRecord(provider), `${row} must be an object`);
    assert.deepEqual(Object.keys(provider).sort(), ['label', 'sources', 'value', 'website'], row);
    assert(isNonemptyText(provider.label) && isNonemptyText(provider.value), row);
    assert(!ids.has(provider.value), `Duplicate source provider ID: ${provider.value}`);
    ids.add(provider.value);

    assert(Array.isArray(provider.sources) && provider.sources.length > 0, `Missing sources for ${row}`);
    const [activation, ...categories] = provider.sources.map(source => {
      const url = typeof source === 'string' ? URL.parse(source) : null;
      assert(url?.origin === 'https://bodocard.ua', `Invalid BODOCARD source for ${row}: ${source}`);
      return url;
    });
    assert.match(activation.pathname, /^\/activate\/[^/]+\/?$/, `Invalid activation path for ${row}`);
    for (const category of categories) {
      assert.equal(category.pathname, '/provider-catalog-filter/', `Invalid category URL for ${row}`);
      assert.match(category.searchParams.get('categoryId') ?? '', /^[0-9]+$/, `Invalid category ID for ${row}`);
    }
    if (provider.website !== null) {
      const website = typeof provider.website === 'string' ? URL.parse(provider.website) : null;
      assert(website && ['https:', 'http:'].includes(website.protocol), `Invalid website for ${row}`);
    }
  }
});

test('partners have unique provider IDs, valid sources, and known tag IDs', () => {
  assert(Array.isArray(partners) && partners.length > 0, 'data.json must be a non-empty array');
  const providerIds = new Set();
  const requiredFields = ['active', 'label', 'sources', 'tagIds', 'value', 'website'];

  for (const [index, partner] of partners.entries()) {
    const row = `Partner at index ${index}`;
    assert(isRecord(partner), `${row} must be an object`);
    assert.deepEqual(
      Object.keys(partner).filter(key => key !== 'displayLabel').sort(),
      requiredFields,
      `${row} has unexpected fields`,
    );
    assert.equal(typeof partner.active, 'boolean', `Invalid active status for ${row}`);
    assert(isNonemptyText(partner.value), `${row} must have a provider ID`);
    assert(!providerIds.has(partner.value), `Duplicate provider ID: ${partner.value}`);
    providerIds.add(partner.value);
    assert(isNonemptyText(partner.label), `${row} must have a label`);
    if (Object.hasOwn(partner, 'displayLabel')) {
      assert(isNonemptyText(partner.displayLabel), `Invalid displayLabel for ${partner.label}`);
    }

    if (partner.website !== null) {
      const website = typeof partner.website === 'string' ? URL.parse(partner.website) : null;
      assert(website && ['https:', 'http:'].includes(website.protocol), `Invalid website for ${partner.label}`);
    }
    assert(Array.isArray(partner.sources) && partner.sources.length > 0, `Missing sources for ${partner.label}`);
    const urls = partner.sources.map(source => {
      const url = typeof source === 'string' ? URL.parse(source) : null;
      assert(url && ['https:', 'http:'].includes(url.protocol), `Invalid source for ${partner.label}: ${source}`);
      return url;
    });
    const activation = urls[0];
    assert.equal(activation.origin, 'https://bodocard.ua', `Invalid activation origin for ${partner.label}`);
    assert.match(activation.pathname, /^\/activate\/[^/]+\/?$/, `Invalid activation path for ${partner.label}`);

    assert(Array.isArray(partner.tagIds), `tagIds must be an array for ${partner.label}`);
    assert.equal(new Set(partner.tagIds).size, partner.tagIds.length, `Duplicate tag IDs for ${partner.label}`);
    for (const id of partner.tagIds) {
      assert(typeof id === 'string' && Object.hasOwn(tags, id), `Unknown tag ID for ${partner.label}: ${id}`);
    }
  }
});

test('provider IDs determine which partners are active across snapshots', async () => {
  const { reconcilePartnerActivity } = await import('../../parser/src/providers.ts');
  const retained = {
    value: '1',
    label: 'Original name',
    displayLabel: 'Verified name',
    website: 'https://example.com/',
    sources: ['https://bodocard.ua/activate/partner/'],
    tagIds: ['0123456789abcdef'],
    active: true,
  };
  const added = {
    value: '2',
    label: 'New partner',
    website: null,
    sources: ['https://bodocard.ua/activate/new-partner/'],
  };

  const afterRemoval = reconcilePartnerActivity([added], [retained]);
  assert.deepEqual(afterRemoval, [
    { ...added, tagIds: [], active: true },
    { ...retained, active: false },
  ]);
  assert.deepEqual(reconcilePartnerActivity([added], afterRemoval), afterRemoval);

  const renamed = { ...retained, label: 'Updated name' };
  assert.deepEqual(reconcilePartnerActivity([renamed, added], afterRemoval), [
    { ...retained, active: true },
    { ...added, tagIds: [], active: true },
  ]);
});
