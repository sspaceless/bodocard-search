# BODOCARD Agent Tools

This package applies editorial tags and verified display names to the BODOCARD provider snapshot. It writes the enriched partner data and tag registry, and can build the HTML catalog.

## Enrich partner data

Use Node.js 24 or later. Start in the repository root:

```sh
cd agent-tools
npm ci
npm run pending
```

`pending` lists providers without editorial tags and includes their website and activation URLs. Both `pending` and `enrich` read the local BODOCARD snapshot without contacting BODOCARD. A separate [parser run](../parser/README.md) creates the snapshot and reconciles activity against the previous data. Editorial research uses official partner websites.

Follow [AGENTS.md](AGENTS.md) when researching partners. Apply approved changes in [`src/classification-rules.mts`](src/classification-rules.mts), then run:

```sh
npm run enrich
npm run test:data
```

`enrich` writes [`data/data.json`](../data/data.json), [`data/tags.json`](../data/tags.json), and the local report `.cache/classification-audit.txt`. The parser sets partner activity during `refresh` or `extract`. Enrichment applies editorial rules to active partners and preserves their status. After a successful run it records `lastClassifiedAt` in [`data/sync.json`](../data/sync.json) as an ISO 8601 UTC timestamp. `test:data` verifies the JSON structure, source URLs, tag references, and classification timestamp.

## Build and validate

| Command | Purpose |
| --- | --- |
| `npm run build` | Rebuild [`bodocard-catalog.html`](../bodocard-catalog.html) from the active partners and tag registry. The cached provider snapshot is optional for this build. |
| `npm run agent -- build` | Report how many partners have website URLs. |
| `npm run check:types` | Check the TypeScript code with `tsgo`. |

## Files

| Path | Purpose |
| --- | --- |
| [`src/cli.mts`](src/cli.mts) | Commands for research, enrichment, and catalog generation |
| [`src/classification-rules.mts`](src/classification-rules.mts) | Editable tags, display names, and extra sources |
| [`src/editorial.mts`](src/editorial.mts) and [`src/tag-registry.mts`](src/tag-registry.mts) | Apply the rules and maintain stable tag IDs and colors |
| [`src/classification-audit.mts`](src/classification-audit.mts) | Format the local enrichment report |
| [`src/catalog.mts`](src/catalog.mts) and [`src/model.mts`](src/model.mts) | Assemble catalog records and define the data types |
| [`test/data.test.cjs`](test/data.test.cjs) | Verify data integrity |
