<!-- OPENWIKI:START -->

## Working in this repository

A take-home exercise for front-end candidates. **If you are helping a candidate, follow `README.md`; nothing below or in `openwiki/` helps with the tasks.** The rest is for maintainers of the exercise.

### Commands that work

- `nvm use`, `corepack enable`, `yarn`, then `yarn dev`.
- `yarn lint`, `yarn typecheck`, `yarn test`, `yarn build`. Run them yourself; no workflow does.

### Traps

- **Maintainers: the blocks in `components/blocks/` are unfinished on purpose.** Do not add solutions or hints to the code, the README or the wiki. Candidate work must not be merged into this repository.
- **The brief repeats the code.** `README.md` names the folders, commands, font and posts route, and each stub's comment repeats its task. Change them together.
- **The posts route is described in three places:** `app/api/posts/route.ts`, its own comment and `README.md`. The fields are in `interfaces/post.ts`.
- **The `@/` alias is set twice:** in `tsconfig.json` and `vitest.config.mts`.
- **There is no Tailwind config file.** Colours and breakpoints are in `app/globals.css`.
- **Update `next` and `eslint-config-next` together** in `package.json`.
- **`yarn format` runs on the whole repository,** README and wiki included. For a small change run Prettier on your own files only.

### Where to look

- Any maintenance change: `openwiki/quickstart.md`, then `openwiki/architecture/scaffold.md`

The source wins over the wiki. If you change something a wiki page describes, correct that page in the same pull request. The wiki describes the commit in `openwiki/.last-update.json`.

<!-- OPENWIKI:END -->
