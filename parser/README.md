# BODOCARD Parser

The parser requires Node.js 24 or later. Start in the project root.

## Refresh the provider snapshot

```sh
cd parser
npm ci
npm run refresh
```

The parser downloads BODOCARD pages and writes `parser/.cache/providers.json`. The snapshot contains provider IDs, BODOCARD names, source links, and official website URLs extracted from the saved store pages when available. Editorial tools use the snapshot as input. Both `refresh` and `extract` compare the freshly parsed provider IDs with the previous records in `data/data.json` and update `active`. Missing providers are retained as inactive, returning providers are reactivated, and new providers start active with empty tags. Existing records keep their editorial data. Only `refresh` updates `lastSyncedAt` in [`data/sync.json`](../data/sync.json).

Run individual stages with `npm run parser -- <stage>`:

- `fetch-sources` downloads the activation and category pages.
- `parse-options` extracts provider options from the activation page. It defaults to `.cache/activate.html` and writes `.cache/bodocard-options.json`. Pass an optional HTML path and `--output path` to override those defaults.
- `fetch-stores` downloads uncached store pages into `.cache/store-pages/`. The full refresh reuses these cached pages and reports any store downloads that still fail after retrying.
- `extract` writes the snapshot from the cached HTML and provider options, then reconciles activity in `data/data.json`.

The HTML and extracted form options are in the ignored `parser/.cache/` directory. Run `parse-options` and then `extract` to regenerate the snapshot locally from the cached activation, category, and store pages.

## Validation and next steps

Use the [agent tools](../agent-tools/README.md) to enrich the provider snapshot, validate the data, and build the catalog.

Run `npm run lint` to check the parser with ESLint and `npm run check:types` to check TypeScript with `tsgo`.
