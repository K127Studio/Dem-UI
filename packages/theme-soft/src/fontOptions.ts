import type { FontOptions } from "@dem-ui/foundation";

export const fontOptions = {
  primary: [
    { family: "Quicksand", label: "Quicksand", fallback: "sans-serif", package: "@fontsource/quicksand" },
    { family: "Baloo 2", label: "Baloo 2", fallback: "sans-serif", package: "@fontsource/baloo-2" },
    { family: "Varela Round", label: "Varela Round", fallback: "sans-serif", package: "@fontsource/varela-round" },
    { family: "Sniglet", label: "Sniglet", fallback: "sans-serif", package: "@fontsource/sniglet" },
    { family: "Grandstander", label: "Grandstander", fallback: "sans-serif", package: "@fontsource/grandstander" },
  ],
  secondary: [
    { family: "Outfit", label: "Outfit", fallback: "sans-serif", package: "@fontsource/outfit" },
    { family: "Karla", label: "Karla", fallback: "sans-serif", package: "@fontsource/karla" },
    { family: "DM Sans", label: "DM Sans", fallback: "sans-serif", package: "@fontsource/dm-sans" },
    { family: "Rubik", label: "Rubik", fallback: "sans-serif", package: "@fontsource/rubik" },
    { family: "Plus Jakarta Sans", label: "Plus Jakarta Sans", fallback: "sans-serif", package: "@fontsource/plus-jakarta-sans" },
  ],
  secondaryRoles: ["body", "interactive"],
} as const satisfies FontOptions;
