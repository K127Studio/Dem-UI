import type { FontOptions } from "@dem-ui/foundation";

export const fontOptions = {
  primary: [
    { family: "Geist Sans", label: "Geist Sans", fallback: "sans-serif", package: "@fontsource/geist-sans" },
    { family: "Public Sans", label: "Public Sans", fallback: "sans-serif", package: "@fontsource/public-sans" },
    { family: "Manrope", label: "Manrope", fallback: "sans-serif", package: "@fontsource/manrope" },
    { family: "Work Sans", label: "Work Sans", fallback: "sans-serif", package: "@fontsource/work-sans" },
    { family: "Space Grotesk", label: "Space Grotesk", fallback: "sans-serif", package: "@fontsource/space-grotesk" },
  ],
  secondary: [
    { family: "JetBrains Mono", label: "JetBrains Mono", fallback: "monospace", package: "@fontsource/jetbrains-mono" },
    { family: "Roboto Mono", label: "Roboto Mono", fallback: "monospace", package: "@fontsource/roboto-mono" },
    { family: "DM Mono", label: "DM Mono", fallback: "monospace", package: "@fontsource/dm-mono" },
    { family: "Fira Code", label: "Fira Code", fallback: "monospace", package: "@fontsource/fira-code" },
    { family: "Inconsolata", label: "Inconsolata", fallback: "monospace", package: "@fontsource/inconsolata" },
  ],
  secondaryRoles: ["mono"],
} as const satisfies FontOptions;
