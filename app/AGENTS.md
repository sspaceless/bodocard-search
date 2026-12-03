# Frontend changes

- Keep page composition in [`src/App.tsx`](src/App.tsx). Put each component in its own folder under [`src/components/`](src/components/) with its CSS Module. Use `Component.types.ts` and `Component.const.ts` for component-specific types and constants that need separate files.
- Prefer CSS for layout, visual states, and animation. Use JavaScript for interaction state and measurements that CSS cannot express.
- Keep search state and tag handlers in [`CatalogFiltersContext`](src/contexts/CatalogFiltersContext/). Use [`src/catalog.ts`](src/catalog.ts) to prepare partner and tag data for search.
- Preserve SSR and hydration compatibility. Keep the initial render consistent between [the server entry](src/entry.server.tsx) and [the client entry](src/entry.client.tsx). Read browser-only APIs after hydration or in event handlers.
- Run lint and type checking for frontend code changes. Run the production build when changes affect rendering, data imports, or Rsbuild. See [local development](README.md#local-development) for the commands.
