import { Buffer } from 'node:buffer';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { URL } from 'node:url';
import type { PartnerRecord } from './model.mts';

type PublishedPartner = PartnerRecord & { active?: boolean };

const output = new URL('../../app/public/favicons/', import.meta.url);
const partners = JSON.parse(await readFile(new URL('../../data/data.json', import.meta.url), 'utf8')) as PublishedPartner[];
const hosts = [...new Set(partners
  .filter((partner): partner is PublishedPartner & { website: string } =>
    partner.active !== false && Boolean(partner.website))
  .map(({ website }) => new URL(website).hostname)
  .filter((host) => /^[a-z0-9.-]+$/.test(host)))].sort();

const maxBytes = 8192;
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

async function fetchIcon(host: string): Promise<Buffer | null> {
  const url = new URL('https://www.google.com/s2/favicons');
  url.searchParams.set('domain', host);
  url.searchParams.set('sz', '32');

  try {
    const response = await globalThis.fetch(url, { signal: globalThis.AbortSignal.timeout(6000) });
    if (!response.ok || !response.body || response.headers.get('content-type') !== 'image/png') {
      await response.body?.cancel();
      return null;
    }

    const chunks: Uint8Array[] = [];
    let size = 0;
    for await (const chunk of response.body) {
      size += chunk.length;
      if (size > maxBytes) return null;
      chunks.push(chunk);
    }
    const png = Buffer.concat(chunks, size);
    if (size < 33 || !png.subarray(0, 8).equals(pngSignature) || png.toString('ascii', 12, 16) !== 'IHDR') {
      return null;
    }
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    return width > 0 && width <= 32 && height > 0 && height <= 32 ? png : null;
  } catch {
    return null;
  }
}

await mkdir(output, { recursive: true });
const existingFiles = new Set(await readdir(output));
const available: string[] = [];
let downloaded = 0;
const pending = hosts.values();
await Promise.all(Array.from({ length: 12 }, async () => {
  for (const host of pending) {
    const icon = await fetchIcon(host);
    const filename = `${host}.png`;
    if (icon) {
      await writeFile(new URL(filename, output), icon);
      downloaded += 1;
    }
    if (icon || existingFiles.has(filename)) available.push(host);
  }
}));
await writeFile(new URL('index.json', output), `${JSON.stringify(available.sort(), null, 2)}\n`);
console.log(`Favicons available: ${String(available.length)}/${String(hosts.length)} (${String(downloaded)} downloaded)`);
