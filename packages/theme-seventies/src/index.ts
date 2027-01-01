import { createRecipes, defineTheme } from "@dem-ui/foundation";
import { createLucideIcons } from "@dem-ui/icons-lucide";
import base from "@dem-ui/theme-base";
import { fontOptions } from "./fontOptions";

// The stripes of a van or a record sleeve, in the theme's own colours. Used only on large
// surfaces: a dialog's top edge, the sidebar's logo, a hero.
// Written out whole: Tailwind only finds classes that appear literally in the source.
const STRIPE_EDGE =
  "after:pointer-events-none after:absolute after:inset-x-0 after:content-[''] after:bg-[linear-gradient(to_bottom,var(--ui-primary)_0_33.4%,var(--ui-accent)_0_66.7%,var(--ui-success)_0)]";

const recipes = createRecipes({
  button: {
    slots: { root: "rounded-full" },
    variants: {
      variant: {
        primary: "hover:bg-secondary hover:text-on-secondary",
        secondary: "hover:bg-primary hover:text-on-primary",
        accent: "hover:bg-secondary hover:text-on-secondary",
        outline: "border-foreground hover:bg-foreground hover:text-background",
        ghost: "text-foreground hover:bg-accent hover:text-on-accent",
        link: "decoration-2",
      },
      size: { sm: "px-4", md: "px-5", lg: "px-7" },
    },
  },
  label: { slots: { root: "font-semibold" } },
  input: { slots: { field: "border-border-strong" } },
  select: {
    slots: {
      trigger: "border-border-strong",
      panel: "border-border-strong",
      option: "rounded-lg",
      optionSelected: "text-foreground",
    },
  },
  nativeSelect: { slots: { field: "border-border-strong" } },
  badge: {
    slots: { root: "font-semibold" },
    variants: {
      variant: {
        neutral: "bg-secondary text-on-secondary",
        primary: "bg-primary text-on-primary",
        success: "bg-success text-on-success",
        warning: "bg-accent text-on-accent",
        danger: "bg-danger text-on-danger",
        outline: "border-foreground text-foreground",
      },
    },
  },
  card: {
    slots: { title: "text-2xl leading-tight" },
    variants: {
      variant: {
        default: "border-0 bg-surface",
        outline: "border-foreground",
        elevated: { root: "bg-secondary text-on-secondary", subtitle: "text-current" },
      },
      interactive: { true: "hover:translate-y-0 hover:bg-surface-muted hover:shadow-none" },
    },
  },
  modal: {
    slots: {
      header: `relative border-0 pt-10 sm:pt-10 ${STRIPE_EDGE} after:top-0 after:h-5`,
      title: "text-2xl",
      close: "rounded-full",
      footer: "border-0 pt-0",
    },
  },
  tabs: {
    slots: { trigger: "font-semibold" },
    variants: {
      variant: {
        underline: { trigger: "border-b-4", triggerActive: "border-primary text-foreground" },
        pills: { trigger: "rounded-full px-4" },
        enclosed: { list: "rounded-full bg-secondary p-1.5", trigger: "rounded-full px-4 text-on-secondary hover:text-accent", triggerActive: "bg-accent text-on-accent shadow-none hover:text-on-accent" },
      },
    },
  },
  accordion: {
    slots: {
      root: "mb-2 rounded-(--ui-radius-card) border-0 bg-surface px-6",
      trigger: "font-display text-lg font-normal",
      chevron: "h-5 w-5 text-primary",
      content: "pb-5 text-base",
    },
  },
  dataTable: {
    slots: {
      root: "rounded-card border-0 bg-surface",
      head: "bg-secondary text-sm font-semibold tracking-normal text-on-secondary normal-case",
      sortButton: "normal-case hover:text-accent",
      row: "first:border-t-0",
      rowSelected: "bg-accent/30 hover:bg-accent/30",
    },
  },
  table: { slots: { head: "border-foreground" } },
  imageDropzone: { slots: { zone: "rounded-card border-border-strong", zoneActive: "bg-accent/20" } },
  confirmModal: {
    variants: {
      tone: {
        danger: { iconBox: "bg-danger", icon: "text-on-danger" },
        warning: { iconBox: "bg-accent", icon: "text-on-accent" },
        success: { iconBox: "bg-success", icon: "text-on-success" },
        info: { iconBox: "bg-primary", icon: "text-on-primary" },
      },
    },
  },
  quote: {
    slots: {
      text: "font-display text-4xl leading-tight font-normal not-italic text-current md:text-5xl",
      iconStart: "text-primary",
      iconEnd: "text-primary",
      meta: "text-sm font-medium tracking-normal text-current/80 normal-case",
    },
  },
  blockquote: { slots: { root: "border-l-8 border-accent not-italic" } },
  simpleHero: {
    slots: {
      root: `bg-secondary pb-44 ${STRIPE_EDGE} after:bottom-0 after:z-10 after:h-[18%] after:max-h-32`,
      title: "text-6xl leading-[0.95] text-balance text-accent md:text-8xl",
      subtitle: "text-on-secondary",
    },
  },
  tabHeading: { slots: { title: "text-4xl md:text-5xl", subtitle: "text-base" } },
  form: {
    slots: {
      card: "rounded-card border-0",
      sectionHeading: "border-0 pb-0",
      sectionIconBox: "rounded-full bg-accent text-on-accent",
      sectionTitle: "text-2xl",
      groupHeading: "text-sm tracking-normal normal-case",
      toggleRow: "rounded-control bg-surface-muted/50 border-0",
      note: "rounded-control",
    },
    variants: {
      noteTone: {
        info: { note: "bg-secondary text-on-secondary" },
        warning: { note: "bg-accent text-on-accent" },
        danger: { note: "bg-danger text-on-danger" },
      },
    },
  },
  progress: { slots: { bar: "h-4 appearance-none overflow-hidden rounded-full border-0 bg-surface-muted [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-primary" } },
  localeTabs: { slots: { tab: "rounded-full" } },
  adminShell: { slots: { root: "bg-background" } },
  adminSidebar: {
    slots: {
      root: "border-0 bg-secondary text-on-secondary",
      logo: `relative mb-3 h-20 border-0 pb-3 font-display text-2xl font-normal text-accent ${STRIPE_EDGE} after:bottom-0 after:h-3`,
      item: "rounded-full px-4 text-on-secondary hover:bg-black/20",
      itemActive: "bg-accent text-on-accent hover:bg-accent",
      footer: "border-white/15",
    },
  },
  adminHeader: { slots: { root: "border-0 bg-background", title: "text-xl" } },
  loginForm: { slots: { root: "bg-background", card: "rounded-modal border-0", title: "text-4xl" } },
});

export default defineTheme({
  name: "seventies",
  extends: base,
  recipes,
  icons: createLucideIcons({ strokeWidth: 2.5 }),
  fontOptions,
  fonts: [
    { family: "Caprasimo", roles: ["display"] },
    { family: "Outfit Variable", roles: ["body", "interactive"] },
    { family: "DM Mono", roles: ["mono"] },
  ],
  meta: { label: "Seventies", description: "Burnt orange and mustard, fat soft serifs, parallel stripes, generous curves.", modes: ["light", "dark"] },
});
