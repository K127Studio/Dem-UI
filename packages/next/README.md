# @dem-ui/next

[Dem UI](https://www.npmjs.com/package/@dem-ui/core) for Next.js: a provider already wired to `next/link` and `next/image`, with the colour mode read on the server.

```bash
npx @dem-ui/cli init --theme base
```

```tsx
// app/layout.tsx
import { DemProvider } from "@dem-ui/next";
import config from "../dem-ui.config";

<body><DemProvider config={config}>{children}</DemProvider></body>
```

Components come from `@dem-ui/core`.

## Coding agents first

The docs of every component ship in this package and match its version: `node_modules/@dem-ui/next/docs/index.md`. Props and defaults are generated from the types, and the examples are type-checked. `npx @dem-ui/cli init` points Codex, Claude Code, Antigravity and other agents to them from `AGENTS.md`.

More on [GitHub](https://github.com/K127Studio/Dem-UI#readme). MIT licensed.
