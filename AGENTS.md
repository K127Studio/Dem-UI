# Dem UI: working on this repository

Monorepo (npm workspaces) of a themeable React 19 and Tailwind v4 component system. To *use* the components, read `packages/core/docs/index.md`; this file is about changing them.

## Layout

Dependencies point one way: `foundation` < `base` < `functional` < `content`, `ui` < `core` < `next`.

| Path | Contents |
|---|---|
| `packages/foundation` | Provider, tokens, icons, `cn`, and every default class in `src/theme/recipes.ts` |
| `packages/base` | HTML elements (`src/html`), Button, Input, Select, Switch, Badge, Card (`src/controls`) |
| `packages/functional` | Modal, Tabs, DataTable, filters, uploads, colour pickers |
| `packages/content` | Blog modules and their editors |
| `packages/ui` | Admin shell, forms, login |
| `packages/core` | Re-exports the five above; holds the docs and their examples |
| `packages/next`, `packages/cli` | Next.js provider and plugin; `dem-ui init` |
| `packages/theme-*`, `packages/toggle-*` | Themes and toggles, one package each |
| `apps/storybook`, `apps/next-example` | Every component in every theme; a real Next.js app |

## To change X, touch these files

- **Classes of a component**: `packages/foundation/src/theme/recipes.ts`. A look that belongs to one theme goes in that theme's `src/index.ts`.
- **Props of a component**: its source, with JSDoc on what the type does not say, then `npm run generate:docs`.
- **New component**: source file, export in the package's `src/index.ts`, recipe in `recipes.ts`, story in `apps/storybook/src/stories`, source file in `PAGES` of `scripts/generate-docs.mjs` if it is new. If using it is not obvious, add `packages/core/examples/<Component>.tsx`, which ends up in the docs. Then `npm run generate:docs`.
- **Token**: `packages/foundation/styles/tokens.json` and `styles.css`, a value in `packages/theme-base/tokens.css`, then `npm run generate:tokens` and `npm run generate:docs`.
- **New theme**: see "Writing a theme" in `README.md`.
- **Rules for people using the library**: `packages/core/docs/guide.md`, written by hand.

Never edit by hand: `packages/foundation/src/theme/tokens.ts`, every file of `packages/core/docs` except `guide.md`, `packages/next/docs` (a build copy), `dist`.

## Conventions

- Components contain no fixed colours and no class strings of their own beyond small layout ones: use `useStyles("recipe", variants, classNames)` with token classes.
- `useDefaults("recipe", props)` lets themes set default props.
- `onChange` passes the value, not the event. Open state is `isOpen` and `onClose`.
- Visible strings come from `useUI().labels`, icons from `<Icon name="..." />`, links and images from the provider's `Link` and `Image`.
- No data logic, router or storage: those arrive as props.
- Comments say why, in plain English. No comment for what the code already shows.

## Checks

Tests, typecheck and Storybook run on the sources, with no build.

| After changing | Run |
|---|---|
| Anything | `npm run typecheck` and `npm test` |
| One area | `npx vitest run packages/cli` while working |
| Tokens or a theme | `npm run check:themes` |
| Exports, `package.json`, build config | `npm run build`, then `npm run check:packages` |
| `packages/next` | `npm run build`, then `npm run example:build` and `npm run example:build:webpack` |

A change to a published package needs a changeset: a file in `.changeset/`, as `npx changeset` writes it.

Needs Node 22.12 or newer.
