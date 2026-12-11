# Measurement gaps

This site is a Next.js static export (`next.config.ts` sets `output: "export"`). The repository has no Worker, no wrangler config, no `functions/`, no `migrations/`, and no D1 binding. `POST /api/_site/events` cannot be served from this repository.

Clarity and analytics tag ids are not in a settings module in the tree and were not supplied in the Change. There is no `owner-accounts.md` Events section and no `lib/site-config.json` `analyticsTags` for the site to read. Inline scripts in `src/app/layout.tsx` already load Clarity, Google Analytics, and Plausible with ids written directly in that file; this note does not copy, move, or invent tag ids.

A later implementation plan must use these real entrypoints only:

- `src/app/layout.tsx` — site-wide chrome and the existing third-party script tags.
- `src/app/page.tsx` — home page where the background-remover tool is mounted.
- a new small settings module — the one place the site would keep its own settings and load tag ids from, if a later change supplies them.
- one client event helper — the single place that would record an event when it happens.

`page_view` and key actions must not fire on page load. Each event fires at the moment it happens, once per occurrence.

This document adds no scripts, routes, migrations, or tag ids.
