import base from "@dem-ui/theme-base";
import neobrutalism from "@dem-ui/theme-neobrutalism";
import industrial from "@dem-ui/theme-industrial";
import editorial from "@dem-ui/theme-editorial";
import glass from "@dem-ui/theme-glass";
import retro from "@dem-ui/theme-retro";
import seventies from "@dem-ui/theme-seventies";
import consoleTheme from "@dem-ui/theme-console";
import soft from "@dem-ui/theme-soft";

// `console` is a global, so the export has a name of its own.
export { base, neobrutalism, industrial, editorial, glass, retro, seventies, consoleTheme, soft };

/** Every theme, by name. Importing this pulls all of them in: prefer a single theme package in an app. */
export const themes = { base, neobrutalism, industrial, editorial, glass, retro, seventies, console: consoleTheme, soft };
export type ThemeName = keyof typeof themes;
