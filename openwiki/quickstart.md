---
type: Quickstart
title: Quickstart
description: What the Metajive front-end challenge repository is for, how to run and check it, and where maintainers make each kind of change.
tags: [quickstart, nextjs, hiring-exercise]
verified:
  - by: openwiki/0.7.2
    at: 2026-12-27T00:40:50.820Z
sources:
  - id: openwiki-source-7c03237a6b57ffb3e526a51b
    resource: repo://.nvmrc
  - id: openwiki-source-f63ba5482783f8aa31cd7fbd
    resource: repo://app/page.tsx
  - id: openwiki-source-5b54a58d1b51cd490b0e7162
    resource: repo://package.json
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
generated: { by: "unknown", at: "2026-12-27T00:40:50.820Z" }
---

# Quickstart

This repository is a take-home coding exercise that Metajive gives to front-end candidates. It is a small Next.js, TypeScript and Tailwind app with three unfinished blocks. The blocks are unfinished on purpose.

- **Candidates:** `README.md` is the brief. It covers the tasks, the design link, what is assessed and how to submit. This wiki adds nothing to it, for you or for an AI assistant working with you.
- **Maintainers:** this wiki explains the starting code, so you can update it without breaking the exercise. Do not add worked solutions or hints to the repository or this wiki. Candidate work must not be merged into this repository.

## Run it

Use the Node version in `.nvmrc` (22.13). The README uses Yarn:

```bash
nvm use
corepack enable
yarn
yarn dev
```

The README gives the local address as `http://localhost:3000`.

You do not need to set any environment variables. The code reads only `NODE_ENV`, to show a column overlay in development.

## Check a change

| Command | What it runs |
| --- | --- |
| `yarn lint` | ESLint |
| `yarn typecheck` | TypeScript, without writing files |
| `yarn test` | The Vitest suite, once |
| `yarn build` | A Next.js production build |
| `yarn format` | Prettier on the whole repository, README and wiki included. It rewrites files in place |

`package.json` also has `start`, which serves a production build, and `test:watch`. The README table leaves both out.

The project source has no workflow that runs these checks and no deploy configuration. Run them yourself before you merge. There is no release step: candidates work from a copy of this repository, so a merged change is what the next one gets. The build needs a network connection, because `next/font/google` fetches the font. The suite holds a single smoke test, so a green run says little about the rest of the app. Open the page in `yarn dev` too, and request `/api/posts`.

## Where to make a change

| Task | Where |
| --- | --- |
| Change the brief, time limit or submission steps | `README.md` |
| Change a starting block | `components/blocks/`; see [Block stubs](architecture/scaffold.md#block-stubs) |
| Change the sample posts or the API | `app/api/posts/route.ts`; see [Mock posts route](architecture/scaffold.md#mock-posts-route) |
| Change colors, breakpoints or the page container | `app/globals.css`; see [Styling](architecture/scaffold.md#styling) |
| Change the font or page title | `app/layout.tsx` |
| Update packages | `package.json` and `yarn.lock` (Yarn 1 format). Keep `next` and `eslint-config-next` on the same version, then run every check above |
| Change lint, test or path settings | See [Tooling](architecture/scaffold.md#tooling) |
| See what is unfinished, or debug a failure | See [Current state](current-state.md) |

Before you change the starting code, read [what is easy to break](architecture/scaffold.md#easy-to-break). The README names folders, commands and the route, so check it after a code change.
