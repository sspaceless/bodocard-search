# BODOCARD Search

An unofficial directory of BODOCARD partners. Find stores by name or tag, visit their websites, and open the certificate activation form for a specific partner.

Search by store name or by words from its tags. Select tags from the dropdown or click them on a store card. With multiple tags selected, a store appears if it matches any selected tag and the search query.

## Project structure

| Path | Contents |
| --- | --- |
| [app/](app/README.md) | React frontend and Rsbuild configuration |
| [data/data.json](data/data.json) and [data/tags.json](data/tags.json) | Enriched partner data and tag registry |
| [data/sync.json](data/sync.json) | Timestamps of the last automatic refresh and agent classification |
| [agent-tools/](agent-tools/README.md) | Editorial rules and enrichment |
| [parser/](parser/) | BODOCARD download and extraction scripts |

Downloaded pages and intermediate data are stored in `parser/.cache/`, which Git ignores.

## Run the React frontend

See the [frontend README](app/README.md) for local development, checks, and publishing.

## Pre-commit lint

From the repository root, run `npm ci` to install the Husky hook. Install the dependencies in `app/`, `parser/`, and `agent-tools/` with `npm ci --prefix <directory>` for each package.

The pre-commit hook runs `npm run lint` across all three packages and blocks the commit if any check fails. Run the same command from the repository root to check manually.

## Refresh BODOCARD data

Run `npm run refresh` from `parser/` to update the provider snapshot and reconcile activity in `data/data.json` by provider ID and record the automatic sync time. Run `npm run enrich` from `agent-tools/` when you want to apply editorial rules and record the agent classification time. Rebuild the React catalog from `app/` to publish the updated data and timestamps. See the [parser README](parser/README.md) for individual stages.
