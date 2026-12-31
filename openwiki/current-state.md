---
type: Guide
title: Current state
description: What the scaffold does as it ships, what is left open, and where to look when something fails.
tags: [status, maintenance]
---

# Current state

For people who maintain the exercise. It says nothing about how to complete the tasks; the brief is `README.md`.

## What it does today, and what it does not

**Working**

- One page that renders three blocks (`app/page.tsx`), and a column overlay in development (`components/generic/dev_grid/dev_grid.tsx`).
- A posts route with sample data (`app/api/posts/route.ts`).
- Scripts for lint, types, tests, format and build (`package.json`).

**Not finished, on purpose**

- The three blocks in `components/blocks/` are stubs. Leave them that way.

**Not there**

- A CI workflow, a deploy setup or a Tailwind config file.

## If you change this, also change that

- **The placeholder text in `components/blocks/text_image/text_image.tsx`:** also the check in `components/blocks/text_image/text_image.test.tsx`.
- **The image host in `app/api/posts/route.ts`:** also `next.config.mjs`.

More are listed in [Easy to break](architecture/scaffold.md#easy-to-break).

## When something fails

| Symptom | Likely cause | Look in |
| --- | --- | --- |
| A test cannot resolve an `@/` import | The alias is set in one file only | `vitest.config.mts`, `tsconfig.json` |
| A style import fails after a move | The path to `styles/` is relative | The block's `.module.scss` file |

## Tests that protect behavior

One smoke test, `components/blocks/text_image/text_image.test.tsx`. It checks only that the stub renders its placeholder text.
