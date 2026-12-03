# BODOCARD Search

An unofficial directory of BODOCARD partners. Find stores by name or tag, visit their websites, and open the certificate activation form for a specific partner.

## Open the catalog

Open [bodocard-catalog.html](bodocard-catalog.html) in a browser. Search and filters work offline. Store icons and external links require an internet connection.

Search by store name or by words from its tags. Select tags from the dropdown or click them on a store card. When you select multiple tags, the catalog shows stores that match all of them.

## Project structure

| Path | Contents |
| --- | --- |
| [app/catalog-template.html](app/catalog-template.html) | Catalog interface template |
| [data/data.json](data/data.json) and [data/tags.json](data/tags.json) | Enriched partner data and tag registry |
| [data/sync.json](data/sync.json) | Timestamp of the last successful partner classification |
| [agent-tools/](agent-tools/README.md) | Editorial rules, enrichment, and catalog generation |
| [parser/](parser/) | BODOCARD download and extraction scripts |
| [bodocard-catalog.html](bodocard-catalog.html) | Ready-to-open catalog with embedded data |

Downloaded pages and intermediate data are stored in `parser/.cache/`, which Git ignores.

## Build the catalog

After changing the interface or regenerating the data, run these commands from the project root:

```sh
cd agent-tools
npm run build
```

The parser and catalog build require Node.js 24 or later. The build uses the checked-in enriched data, including partner website URLs.

## Refresh BODOCARD data

Run `npm run refresh` from `parser/` to update the provider snapshot and reconcile activity in `data/data.json` by provider ID. Run `npm run enrich` from `agent-tools/` when you want to apply editorial rules and record the classification time. Run `npm run build` there to update the local catalog. See the [parser README](parser/README.md) for individual stages.
