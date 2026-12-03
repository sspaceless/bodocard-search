# BODOCARD Agent Tools

This package applies editorial tags and verified display names to the BODOCARD provider snapshot. It writes the enriched partner data and tag registry used by the React catalog.

## Enrich partner data

Use Node.js 24 or later. Start in the repository root:

```sh
cd agent-tools
npm ci
npm run pending
```

`pending` lists snapshot providers without a nonempty editorial tag rule and includes their website and activation URLs. Both `pending` and `enrich` read the local BODOCARD snapshot without contacting BODOCARD. A separate [parser run](../parser/README.md) creates the snapshot and reconciles activity against the previous data. Editorial research uses official partner websites.

Follow [AGENTS.md](AGENTS.md) when researching partners. Apply approved changes using the original BODOCARD name as the rule key in [`src/classification-rules.mts`](src/classification-rules.mts), then run:

```sh
npm run enrich
npm run test:data
```

`enrich` writes [`data/data.json`](../data/data.json), [`data/tags.json`](../data/tags.json), and the local report `.cache/classification-audit.txt`. The parser sets partner activity during `refresh` or `extract`. Enrichment applies editorial rules to active partners and preserves their status. After a successful run it records `lastClassifiedAt` in [`data/sync.json`](../data/sync.json) as an ISO 8601 UTC timestamp. `test:data` verifies the JSON structure, source URLs, tag references, and classification timestamp.

The optional local `parser/.cache/store-websites.json` maps original BODOCARD names to fallback website URLs. Enrichment uses a fallback when the snapshot has no website for the partner.

## Build and validate

| Command | Purpose |
| --- | --- |
| `npm run build` | Run the React build from `app/`. Requires Node.js 26 and dependencies installed in `app/`. |
| `npm run agent -- coverage` | Report website coverage for active partners and list those with missing URLs. |
| `npm run lint` | Run ESLint. Warnings fail the check. |
| `npm run check:types` | Check the TypeScript code with `tsgo`. |

## Files

| Path | Purpose |
| --- | --- |
| [`src/cli.mts`](src/cli.mts) | Commands for research, enrichment, and website coverage |
| [`src/classification-rules.mts`](src/classification-rules.mts) | Editable tags, display names, and extra sources |
| [`src/editorial.mts`](src/editorial.mts) and [`src/tag-registry.mts`](src/tag-registry.mts) | Apply the rules and maintain stable tag IDs and colors |
| [`src/classification-audit.mts`](src/classification-audit.mts) | Format the local enrichment report |
| [`src/model.mts`](src/model.mts) | Editorial data types |
| [`test/data.test.cjs`](test/data.test.cjs) | Verify data integrity |
