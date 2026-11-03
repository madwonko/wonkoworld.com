# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

wonkoworld.com is a one-page Astro static site: a map of all of MadWonko's sites and tools. Product facts and voice live in `PRODUCT.md`, and visual decisions live in `DESIGN.md`. Read both before changing copy or design.

## Commands

```sh
npm run dev      # dev server at localhost:4321
npm run build    # static build to dist/
npm run preview  # serve dist/
npm run check    # astro check (types and templates)
```

There is no test suite or linter. Use `npm run check` and look at the rendered page at desktop and phone widths.

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`. `public/CNAME` sets the custom domain.

## Architecture

- `src/data/sites.ts` is the single source of content. Each entry drives the map label, the gazetteer row, the note text, and the counts in the page intro.
- `src/lib/atlas.ts` generates the map geometry at build time from hand-authored control points: coastlines, borders, terrain symbols, routes, and grid references. The random generator is seeded, so builds are deterministic. Changing the order or number of `rng()` calls reshapes the whole map, including the islands. Routes start at survey base, or at the harbour for isles, and are found by a search that avoids labels, and `npm run build` prints an `[atlas]` warning if a route crosses a label or takes a long detour. Treat those warnings as bugs.
- `src/components/Atlas.astro` renders that geometry as inline SVG. `src/pages/index.astro` renders it twice, as `wide` and `tall`, and CSS shows one. The two layouts have separate coordinates, so a map change usually has to be made in both `specs` entries in `atlas.ts`.
- The script in `index.astro` handles the one interaction: hovering or focusing a place, or pressing a gazetteer grid reference, selects it, which draws its route and updates the note.

## Working with sites

- To add a site, add one entry to `sites` with coordinates for both layouts. Terrain avoids label boxes automatically, but check for label collisions in the render.
- To mark a site live, set `status: "live"` and `href`. Use `status: "development"` for a real page that is not open for business yet, as with PrinterMonitor Pro. Only entries with an `href` become links. Never link to a site that is parked or down.
- Don't invent descriptions, client names, or metrics. `PRODUCT.md` lists what is confirmed and what isn't. It is deliberately untracked and exists only on the owner's machine, as does `.impeccable/`.
- Public contact is GitHub only. Don't publish an email address.
