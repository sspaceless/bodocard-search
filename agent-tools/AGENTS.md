# Enrich partner data

`data/data.json` and `data/tags.json` are generated. Partner rows store `tagIds`. Look up the IDs in `tags.json`, which maps each tag ID to its Ukrainian `label` and `color`. Add or update tags in [`src/classification-rules.mts`](src/classification-rules.mts) so enrichment survives the next refresh.

## BODOCARD input

Use the finished snapshot at `parser/.cache/providers.json` and the activity flags in `data/data.json`. During classification, do not visit, search, or fetch the BODOCARD site, and do not run `refresh` automatically. If the snapshot is missing, report that the parser must run first. Run a source refresh only when the user requests it separately. For editorial research, follow the partner's official website URL or use the partner name to find its official site.

1. For routine enrichment, run `npm run pending` from `agent-tools/` to list providers without editorial tags and their research links. When the user explicitly requests a fresh search for specific partners, research those partners even if they already have tag IDs. Match each selected partner to its exact `label` in `providers.json`. Keep its provider ID, label, and first source URL from BODOCARD. The first source URL opens the partner's activation page.
2. For every partner selected for research, check its official website for both its current brand name and what it sells or offers. Use the offering to choose tags. Compare the verified brand name with the BODOCARD `label`. If they differ, record the official spelling in the `displayLabels` map in `src/classification-rules.mts`, keyed by the original `label`. If the name matches or cannot be verified, leave `displayLabel` unset for a new entry. BODOCARD category pages and category IDs are excluded as tag sources.
3. Choose suitable tags from `tags.json` and reuse their exact Ukrainian spelling. If no existing tag fits a verified offering, propose a short Ukrainian tag to the user and explain what it would describe. Add the proposed tag after the user approves it. After `npm run enrich` creates its registry entry, compare its generated `color` in `tags.json` with existing colors, especially the colors of tags shown alongside it. If it looks too similar, choose a visibly distinct light color that keeps the dark label readable. Edit only that new tag’s `color` before building the catalog. Keep one tag list per partner. Put the tag that best describes the partner’s main offering first in its rule, followed by the other relevant tags. Update its existing rule if one exists. Leave an empty list when the offering cannot be verified.
4. To finish an editorial classification, run `npm run enrich` from `agent-tools/`. Verify that [`data/sync.json`](../data/sync.json) records the completed classification time in `lastClassifiedAt`. The command writes the timestamp automatically after a successful run. The parser maintains partner activity during `refresh` or `extract`. Preserve the status recorded by the parser during enrichment. Keep inactive records in `data.json`.
5. After any change to partner data, the tag registry, or their editorial rules, run the data integrity test from `agent-tools/` with `npm run test:data`. When changing editorial rules, regenerate the JSON before testing. Use the full sequence below when rebuilding the catalog. Confirm the requested partners have the intended tag IDs in `data.json` and matching labels in `tags.json`. For a name update, verify `displayLabel` in `data.json` and the catalog. Report any partners whose offerings could not be verified.

Run the commands below from `agent-tools/`. Install the local type-checking dependencies with `npm ci` if needed.

```sh
npm run check:types
npm run enrich
npm run test:data
npm run build
```

## Partner favicons

Run `npm run sync:favicons` from `agent-tools/` after changing partner websites or activity when preparing a local build with icons. Also run it before testing favicon rendering in a fresh checkout. It requires network access to Google and uses the active partner websites in `data/data.json`. GitHub Pages runs it automatically before each deployment build.

The command reports how many domains received icons. It writes PNGs and their index to the Git-ignored `app/public/favicons/` directory. Run `npm run build` from `agent-tools/` afterward and verify that catalog image URLs are relative paths under `./favicons/`. Partners without an available icon use their initial. A regular build can run before icons are generated.
