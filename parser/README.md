# BODOCARD Parser

The parser requires Node.js 24 or later. Start in the project root.

## Refresh the provider snapshot

```sh
cd parser
npm ci
npm run refresh
```

The parser downloads BODOCARD pages and writes `parser/.cache/providers.json`. The snapshot contains provider IDs, BODOCARD names, source links, and official website URLs extracted from the saved store pages. Editorial tools use the snapshot as input. Both `refresh` and `extract` compare the freshly parsed provider IDs with the previous records in `data/data.json` and update `active`. Missing providers are retained as inactive, returning providers are reactivated, and new providers start active with empty tags.

Run individual stages with `npm run parser -- <stage>`:

- `fetch-sources` downloads the activation and category pages.
- `parse-options` extracts provider options from the activation page. It accepts an optional HTML path and `--output path`.
- `fetch-stores` downloads uncached store pages.
- `extract` writes the snapshot from the cached HTML and provider options, then reconciles activity in `data/data.json`.

The HTML and extracted form options are in the ignored `parser/.cache/` directory. Use `parse-options` and `extract` to regenerate a snapshot from saved HTML. These stages run when invoked.

## Editorial tools and catalog

Use the [agent tools](../agent-tools/README.md) to enrich the provider snapshot, validate the data, and build the catalog.

Run `npm run check:types` to check the parser code with `tsgo`.
