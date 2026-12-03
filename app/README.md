# BODOCARD Search Frontend

The catalog uses React, TypeScript, and Rsbuild. The development server renders the initial page on the server. The production build prerenders it to static HTML, and React hydrates it in the browser for search, filters, and theme switching.

## Local development

Use Node.js 26 and run these commands from `app/`.

```sh
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint with type-aware rules. Warnings fail the check. |
| `npm run typecheck` | Check TypeScript without emitting files. |
| `npm run build` | Build and prerender the catalog into `dist/client/`. |
| `npm run preview` | Serve the production build locally. Run the build first. |

See [`AGENTS.md`](AGENTS.md) for frontend implementation conventions.

## Publishing

Publish `app/dist/client/` to GitHub Pages. The generated asset URLs work at the domain root and under `/bodocard-search/`. Rebuild after refreshing or classifying partner data. The [root README](../README.md#refresh-bodocard-data) describes that workflow.
