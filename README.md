# BODOCARD Search

An unofficial directory of BODOCARD partners. Find stores by name or tag, visit their websites, and open the certificate activation form for a specific partner.

The catalog lists active partners. Every search word must match the BODOCARD name, the verified display name, or a tag. Select tags from the dropdown or click them on a store card. A store must match at least one selected tag as well as the search query. The **Інфо** panel shows the latest sync and classification times in Kyiv time and the number of unclassified partners when there are any.

## Project structure

| Path | Contents |
| --- | --- |
| [app/](app/README.md) | React frontend and Rsbuild configuration |
| [data/data.json](data/data.json) and [data/tags.json](data/tags.json) | Enriched partner data and tag registry |
| [data/sync.json](data/sync.json) | Timestamps of the last parser refresh and editorial classification |
| [agent-tools/](agent-tools/README.md) | Editorial rules and enrichment |
| [parser/](parser/README.md) | BODOCARD download and extraction scripts |

Downloaded pages and intermediate data are stored in `parser/.cache/`, which Git ignores.

## Local setup

Use Node.js 26 for the full project. To run the catalog with the committed data, install dependencies and start the dev server from the repository root.

```sh
npm ci --prefix app
npm --prefix app run dev
```

See the [frontend README](app/README.md) for builds, checks, and GitHub Pages deployment.

## Pre-commit lint

Run `npm ci` at the repository root to install the Husky hook. Install all three packages with `npm ci --prefix app`, `npm ci --prefix parser`, and `npm ci --prefix agent-tools`. The hook runs the root `npm run lint`, which checks all three packages and fails the commit if any check fails.

## Refresh BODOCARD data

From the repository root, run the following sequence after installing the package dependencies.

```sh
npm --prefix parser run refresh
npm --prefix agent-tools run enrich
npm --prefix agent-tools run test:data
npm --prefix agent-tools run sync:favicons
npm --prefix app run build
```

`refresh` updates the local provider snapshot, reconciles activity by provider ID, and records `lastSyncedAt`. For editorial updates, use the [agent tools workflow](agent-tools/README.md#enrich-partner-data) to inspect pending partners and edit rules before enrichment. `enrich` regenerates the published partner data and tag registry and records `lastClassifiedAt`. See the [parser README](parser/README.md) for individual stages.

Commit the updated files in `data/`, the generated PNGs and index in `app/public/favicons/`, and any editorial rule changes. A push to `main` builds and deploys the catalog using those committed files.
