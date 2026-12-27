---
type: Architecture
title: How the scaffold fits together
description: How the page, block stubs, mock posts route, styling and tooling connect as shipped, for maintainers of the exercise.
tags: [architecture, nextjs, scaffold, tooling]
verified:
  - by: openwiki/0.7.2
    at: 2026-12-27T00:40:50.820Z
sources:
  - id: openwiki-source-e58cbf8d88163b8646e159c1
    resource: repo://app/api/posts/route.ts
  - id: openwiki-source-9f4bb955ff4b1a8ac130e5cd
    resource: repo://app/globals.css
  - id: openwiki-source-850cd942fe1e04537aa0d1df
    resource: repo://app/layout.tsx
  - id: openwiki-source-f63ba5482783f8aa31cd7fbd
    resource: repo://app/page.tsx
  - id: openwiki-source-0acd366a03e0d87ce3e89a05
    resource: repo://components/blocks/slider/slider.tsx
  - id: openwiki-source-861daa161281a560ef697e51
    resource: repo://components/blocks/text_image/text_image.test.tsx
  - id: openwiki-source-e616d953abad650327c53626
    resource: repo://components/blocks/text_image/text_image.tsx
  - id: openwiki-source-e9f1761d08a8e5f5befbc8f2
    resource: repo://components/blocks/three_up/three_up.tsx
  - id: openwiki-source-75c2bddb8525846038241a26
    resource: repo://components/generic/dev_grid/dev_grid.tsx
  - id: openwiki-source-1d42cf5eaa38a60f3f82dc05
    resource: repo://next.config.mjs
  - id: openwiki-source-05e2b0767246ac84ffc965a9
    resource: repo://postcss.config.mjs
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
  - id: openwiki-source-98d5ddb014a0fd4d678f6f2a
    resource: repo://tsconfig.json
  - id: openwiki-source-b58f839a189d87a7e1f37d39
    resource: repo://vitest.config.mts
generated: { by: "unknown", at: "2026-12-27T00:40:50.820Z" }
---

# How the scaffold fits together

This page describes the starting code as it ships. It is for people who maintain the exercise. It does not discuss how to complete the tasks; the brief is in `README.md`.

## From request to page

This is a Next.js App Router project with one page. There is no CMS and no database.

- `app/layout.tsx` sets the page title and description, loads Source Sans 3 through `next/font/google`, and imports `app/globals.css`. It exposes the font as the CSS variable `--font-source-sans`.
- `app/page.tsx` renders the three blocks in a fixed order: `text_image`, `slider`, `three_up`. When `NODE_ENV` is `development`, it also renders the column overlay.

## Block stubs

Each block has a folder in `components/blocks/` with three main files:

| File | Purpose |
| --- | --- |
| `<name>.tsx` | The component. As shipped, it returns one section with placeholder text. |
| `<name>.module.scss` | Its styles. As shipped, one near-empty `.root` rule. |
| `<name>.interface.ts` | A TypeScript interface for its props. |

The stubs take no props, and nothing imports the three props interfaces yet. `slider` and `three_up` are marked `'use client'`; `text_image` is not. Shared types live in `interfaces/`: `Asset` for media and `Post` for posts.

To add another block to the exercise, copy this folder pattern, import the component in `app/page.tsx`, and describe the task in `README.md`.

## Mock posts route

`app/api/posts/route.ts` answers `GET /api/posts`. It builds 12 sample posts in memory when the module loads, and nothing is stored. Post images are links to `picsum.photos`, a host that `next.config.mjs` allows for Next.js images.

The route takes `offset` and `limit`. Without usable numbers it falls back to an offset of 0 and a limit of 3. It returns `posts`, `total` and `hasMore`. The README and the comment in the route both state this contract, so change all three together, along with `interfaces/post.ts` if a field changes.

## Styling

Two systems sit side by side:

- **Tailwind 4**, run through PostCSS. There is no separate Tailwind config file: colours, breakpoints and the font are set in the `@theme` block of `app/globals.css`.
- **SCSS modules**, one per block. Each one loads `styles/_variables.scss`, which holds only a comment.

`app/globals.css` also defines a project `container` utility with its own gutters and maximum width, and sets the root font size so that 1rem is 10px.

The column overlay, `components/generic/dev_grid/dev_grid.tsx`, uses that same `container` utility. A change to the utility moves the overlay and the blocks together.

## Tooling

- **Path alias.** `@/` points to the repository root. It is set in both `tsconfig.json` and `vitest.config.mts`, so change both.
- **Tests.** Vitest runs in jsdom with Testing Library. The one test is a smoke test that checks that the `text_image` stub renders its placeholder text. If you reword that stub, update the test. The other two blocks and the posts route have no tests.
- **Lint.** ESLint uses the Next.js core-web-vitals and TypeScript rule sets.
- **Format.** Prettier uses single quotes, trailing commas and no semicolons.

## Easy to break

- **The brief and the code drifting apart.** The README names component folders, commands, the route and its response. No check compares them. Reread the README after any rename.
- **The posts contract.** Types catch a wrong field on a post. No test covers paging or the response itself.
- **The SCSS import path.** Each block module reaches `styles/` by a relative path, so moving a block to a different depth breaks it. `yarn build` compiles the page and its styles.

See the [quickstart](../quickstart.md) for the commands.
