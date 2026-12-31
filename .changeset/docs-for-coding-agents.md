---
"@dem-ui/core": minor
"@dem-ui/next": minor
"@dem-ui/cli": minor
---

Ship the documentation in the package: `docs/index.md` in `@dem-ui/core` and `@dem-ui/next` lists every component, with props, defaults and examples generated from the types. `npx @dem-ui/cli init` points coding agents to it from `AGENTS.md` and `CLAUDE.md`; `--no-agents` skips that. Without `--theme`, `init` keeps the theme the project already uses.
