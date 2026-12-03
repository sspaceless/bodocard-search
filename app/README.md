# BODOCARD Search Frontend

The catalog uses React, TypeScript, and Rsbuild. The development server renders the initial page on the server. The production build prerenders it to static HTML, and React hydrates it in the browser for search, filters, and theme switching.

The app imports the committed partner data, tag registry, and sync timestamps from [`data/`](../data/). A fresh checkout can build and run the catalog with those files.

## Local development

Use Node.js 26 and run these commands from `app/`.

```sh
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with server-side rendering. |
| `npm run lint` | Run ESLint with type-aware rules. Warnings fail the check. |
| `npm run typecheck` | Check TypeScript without emitting files. |
| `npm run build` | Build and prerender the catalog into `dist/client/`. |
| `npm run preview` | Serve the production build locally. Run the build first. |

See [`AGENTS.md`](AGENTS.md) for frontend implementation conventions and [partner favicons](../agent-tools/AGENTS.md#partner-favicons) for local icon builds.

## Publishing

In the GitHub repository, select **Settings → Pages → Build and deployment → Source → GitHub Actions**. The deployment workflow downloads available partner favicons into `public/favicons/` before it builds and publishes `app/dist/client/` on pushes to `main`. To deploy `main` manually, run **Deploy to GitHub Pages** from the **Actions** tab.

Relative asset URLs support both the domain root and `/bodocard-search/`. The workflow uses the committed catalog data. Follow the [data refresh workflow](../README.md#refresh-bodocard-data) to publish updated partner data.
