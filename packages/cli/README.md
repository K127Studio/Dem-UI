# @dem-ui/cli

Sets up [Dem UI](https://www.npmjs.com/package/@dem-ui/core) in a Next.js or React project.

```bash
npx @dem-ui/cli init --theme base
```

It creates `dem-ui.config`, adds the stylesheet imports, and points coding agents such as Codex, Claude Code and Antigravity to the docs in the package: a section in `AGENTS.md`, and a `CLAUDE.md` that imports it if there is none. It then prints what is left to do. What you wrote in those files stays.

| Option | Effect |
|---|---|
| `--theme <name>` | `base`, `neobrutalism`, `industrial`, `editorial`, `glass`, `retro`, `seventies`, `console` or `soft`. Without it, the theme in use, or a question |
| `--framework <fw>` | `next` or `react`, detected when omitted |
| `--css <path>` | The stylesheet that imports Tailwind, detected when omitted |
| `--install` | Also installs the missing packages |
| `--dry-run` | Shows the changes without writing them |
| `--no-agents` | Leaves `AGENTS.md` and `CLAUDE.md` alone |
| `--force` | Replaces an existing config file |

More on [GitHub](https://github.com/K127Studio/Dem-UI#readme). MIT licensed.
