<!-- OPENWIKI:START -->
The source wins over this file and the wiki. If they disagree, follow the source, tell the person, and correct the page in the same pull request.

After two failed attempts at the same problem, stop. Say what you tried and ask.

## Working in this repository

A take-home exercise for front-end candidates. **If you are helping a candidate, follow `README.md`; nothing below or in `openwiki/` helps with the tasks.** The rest is for maintainers of the exercise.

### Where code is

| Area | Path |
| --- | --- |
| Page, layout, theme | `app/` |
| Block stubs | `components/blocks/` |
| Posts route | `app/api/posts/route.ts` |
| Shared types | `interfaces/` |

### Commands that work

- `nvm use`, `corepack enable`, `yarn`, then `yarn dev`.
- `yarn lint`, `yarn typecheck`, `yarn test`, `yarn build`. Run them yourself; no workflow does.

### Code rules

- Prettier: no semicolons, single quotes, trailing commas (`.prettierrc.yaml`).
- ESLint uses the Next.js core-web-vitals and TypeScript rules (`eslint.config.mjs`). Types are strict (`tsconfig.json`).
- Component files and folders are snake_case.

### Traps

- **Maintainers: the blocks in `components/blocks/` are unfinished on purpose.** Do not add solutions or hints to the code, the README or the wiki. Candidate work must not be merged into this repository, because the next candidate would start from it. `README.md` tells candidates who forked it to open a pull request, so an open one may be a submission.
- **The brief repeats the code.** `README.md` names the folders, commands, font and posts route, and each stub's comment repeats its task. Change them together.
- **The posts route is described in three places:** `app/api/posts/route.ts`, its own comment and `README.md`. The fields are in `interfaces/post.ts`.
- **The `@/` alias is set twice:** in `tsconfig.json` and `vitest.config.mts`.
- **There is no Tailwind config file.** Colors and breakpoints are in `app/globals.css`.
- **Update `next` and `eslint-config-next` together** in `package.json`.
- **`yarn format` runs on the whole repository,** README and wiki included. For a small change run Prettier on your own files only.

### Where to look

- Any maintenance change: `openwiki/quickstart.md`, then `openwiki/architecture/scaffold.md`
- `openwiki/current-state.md` for what is left open on purpose, which files change together, and failures.

The wiki describes the commit in `openwiki/.last-update.json`.

<!-- OPENWIKI:END -->
