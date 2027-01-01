import type { FontOptions } from "@dem-ui/foundation";

export const fontOptions = {
  primary: [
    { family: "Fraunces Variable", label: "Fraunces", fallback: "serif", package: "@fontsource-variable/fraunces" },
    { family: "Shrikhand", label: "Shrikhand", fallback: "serif", package: "@fontsource/shrikhand" },
    { family: "Chango", label: "Chango", fallback: "serif", package: "@fontsource/chango" },
    { family: "Rammetto One", label: "Rammetto One", fallback: "serif", package: "@fontsource/rammetto-one" },
    { family: "Young Serif", label: "Young Serif", fallback: "serif", package: "@fontsource/young-serif" },
  ],
  secondary: [
    { family: "DM Sans", label: "DM Sans", fallback: "sans-serif", package: "@fontsource/dm-sans" },
    { family: "Karla", label: "Karla", fallback: "sans-serif", package: "@fontsource/karla" },
    { family: "Work Sans", label: "Work Sans", fallback: "sans-serif", package: "@fontsource/work-sans" },
    { family: "Manrope", label: "Manrope", fallback: "sans-serif", package: "@fontsource/manrope" },
    { family: "Plus Jakarta Sans", label: "Plus Jakarta Sans", fallback: "sans-serif", package: "@fontsource/plus-jakarta-sans" },
  ],
  secondaryRoles: ["body", "interactive"],
} as const satisfies FontOptions;
