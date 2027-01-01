# @dem-ui/next

## 0.2.2

### Patch Changes

- 0c0c994: Add three themes: Seventies, Console and Soft. `init --theme` accepts them. In `@dem-ui/themes`, Console is exported as `consoleTheme`, and as `themes.console`.
- Updated dependencies [0c0c994]
  - @dem-ui/core@0.4.2

## 0.2.1

### Patch Changes

- 687ff0e: Add a README to each package, and the steps for working on a task to the guide.
- Updated dependencies [687ff0e]
  - @dem-ui/core@0.4.1

## 0.2.0

### Minor Changes

- 7dffe56: Ship the documentation in the package: `docs/index.md` in `@dem-ui/core` and `@dem-ui/next` lists every component, with props, defaults and examples generated from the types. `npx @dem-ui/cli init` points coding agents to it from `AGENTS.md` and `CLAUDE.md`; `--no-agents` skips that. Without `--theme`, `init` keeps the theme the project already uses.

### Patch Changes

- Updated dependencies [7dffe56]
  - @dem-ui/core@0.4.0
