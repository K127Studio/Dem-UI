# @dem-ui/core

Themeable React 19 and Tailwind v4 components, built coding agents first: HTML elements, forms, dialogs, data tables, blog content and an admin shell. A theme changes the look, the code stays the same.

```bash
npx @dem-ui/cli init --theme base
```

It writes `dem-ui.config`, adds the stylesheet imports and prints the install command and the code that is left. With Next.js use [`@dem-ui/next`](https://www.npmjs.com/package/@dem-ui/next).

```tsx
import { Button, Input } from "@dem-ui/core";

<Input label="Name" value={name} onChange={setName} /> // the value, not the event
<Button variant="primary" isLoading={isSaving}>Save</Button>
```

## Coding agents first

The docs of every component ship in this package and match its version: `node_modules/@dem-ui/core/docs/index.md`. Props and defaults are generated from the types, and the examples are type-checked. `npx @dem-ui/cli init` points Codex, Claude Code, Antigravity and other agents to them from `AGENTS.md`.

More on [GitHub](https://github.com/K127Studio/Dem-UI#readme). MIT licensed.
