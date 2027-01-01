# Using Dem UI

React 19 components on Tailwind v4. Components read theme tokens, so one interface works in every theme.

## Working on a task

1. Find the components in [index.md](index.md) and read their pages. Start from the example when there is one.
2. Check `dem-ui.config` for the project's theme, variants and default props.
3. Write the interface with the rules below.
4. Run the project's typecheck: a wrong prop name, token name or theme font is a type error.
5. In development, read the console: messages that start with `[dem-ui]` say what to fix.

## Setup

`npx @dem-ui/cli init --theme base` writes the config and the stylesheet imports, and prints the rest. By hand:

```css
/* The stylesheet that imports Tailwind. Order matters. */
@import "tailwindcss";
@import "@dem-ui/next/styles.css"; /* without Next.js: "@dem-ui/core/styles.css" */
@import "@dem-ui/theme-base/theme.css";
```

```tsx
// Next.js, app/layout.tsx. next/link and next/image are already connected.
import { DemProvider } from "@dem-ui/next";
import config from "../dem-ui.config";

<body><DemProvider config={config}>{children}</DemProvider></body>
```

```tsx
// Any other React app
import { UIProvider } from "@dem-ui/core";
import config from "./dem-ui.config";

<UIProvider config={config} isPage Link={RouterLink}>{children}</UIProvider>
```

Themes: `base`, `neobrutalism`, `industrial`, `editorial`, `glass`, `retro`, `seventies`, `console`, `soft`, each in `@dem-ui/theme-<name>`.

In a Next.js project import components from `@dem-ui/core`, and only `DemProvider` and `defineConfig` from `@dem-ui/next`. With pnpm, `@dem-ui/core` has to be a dependency of the project too.

## Rules

1. Look for a component in [index.md](index.md) before writing one, and check its props on its page. Do not guess them from other libraries.
2. `onChange` receives the **value**, not the event: `<Input value={name} onChange={setName} />`. `Checkbox` and `Switch` give a boolean, `Range` a number, `Select multiple` a `string[]`. `Tabs` calls it `onValueChange`. An element without its own `onChange` in these docs keeps React's event.
3. Use token classes, not fixed colours: `bg-primary text-on-primary`, `text-foreground-muted`, `border-border`, `rounded-card`. Not `bg-blue-600`, `text-gray-500`, `rounded-xl`. Names are in [tokens.md](tokens.md).
4. Do not add `dark:` variants to token classes: tokens already change with the mode.
5. To change a component everywhere, use `tokens`, `defaults` or `recipes` in `dem-ui.config.ts`. To change one instance, use `className` for the root and `classNames` for a slot. Do not wrap or copy a component to restyle it.
6. Build links with `href` on `Button`, or with `Link`: both go through the project's router.
7. Components hold no data logic. Fetching, sorting, permissions, storage and the URL stay in the project and arrive as props.

## Server Components

- Elements with no function props work in a Server Component.
- Anything with `onClick`, `onChange`, `render` or state goes in a `"use client"` file. That includes the columns of a `DataTable` that use `render`.
- Write `ModalHeader`, `ModalBody` and `ModalFooter`, not `Modal.Header`, which cannot be read from a Server Component.
- Import `cn` from `@dem-ui/core/utils`.
- Keep `"use client"` at the top of `dem-ui.config.ts`.

## Config

```ts
"use client";
import { defineConfig } from "@dem-ui/next"; // or "@dem-ui/core"
import industrial from "@dem-ui/theme-industrial";

export default defineConfig({
  theme: industrial,
  mode: "dark",
  density: "compact",
  tokens: { primary: "#e8590c", "on-primary": "#ffffff", "radius-control": "2px" },
  recipes: { button: { variants: { variant: { brand: "bg-rose-700 text-white" } } } }, // <Button variant="brand">
  defaults: { card: { variant: "outline" } },
  labels: { close: "Chiudi", cancel: "Annulla" },
});
```

Set `on-primary` along with `primary`, so the text on it stays readable.

## When something looks wrong

| Symptom | Cause |
|---|---|
| Components have no styles | A stylesheet import is missing, or comes before `tailwindcss` |
| Colours are missing | The theme's `theme.css` is not imported, or the element is outside the provider |
| The page background is not the theme's | `isPage` is missing on `UIProvider` |
| A class stored in a database does nothing | Tailwind cannot see it: safelist it with `@source inline(...)` |
| `[object Object]` in a field | An `onChange` that treats its value as an event |

## Other packages

- `@dem-ui/toggles`: dark mode toggles, used with `colorMode` on the provider and `useThemeMode()`.
- `@dem-ui/flags`: round flags, for `LocaleSwitch`.
- `@dem-ui/special-effects`: WebGL heroes. `/chrome-blob` needs `three`, `/grainient` needs `ogl`.
