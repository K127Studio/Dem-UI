import { createRecipes, defineTheme } from "@dem-ui/foundation";
import { createLucideIcons } from "@dem-ui/icons-lucide";
import base from "@dem-ui/theme-base";
import { fontOptions } from "./fontOptions";

// Fields are filled instead of outlined, but keep an edge dark enough to be found.
const FIELD = "border-border-strong/70 bg-surface-muted font-semibold placeholder:font-normal focus:bg-surface focus:ring-4";

// Mixed with the surface instead of see-through: over mint or peach a transparent tint goes muddy.
const TINT = {
  primary: "bg-[color-mix(in_srgb,var(--ui-primary)_12%,var(--ui-surface))]",
  success: "bg-[color-mix(in_srgb,var(--ui-success)_24%,var(--ui-surface))]",
  warning: "bg-[color-mix(in_srgb,var(--ui-warning)_14%,var(--ui-surface))]",
  danger: "bg-[color-mix(in_srgb,var(--ui-danger)_10%,var(--ui-surface))]",
};

const recipes = createRecipes({
  button: {
    slots: { root: "rounded-full ease-(--ui-ease) hover:scale-[1.03] active:scale-95" },
    variants: {
      variant: {
        // The glow is the button's own colour, as if light came through it.
        primary: "shadow-[0_12px_24px_-10px_var(--ui-primary)] hover:bg-primary",
        secondary: "hover:bg-secondary",
        accent: "hover:bg-accent",
        danger: "shadow-[0_12px_24px_-10px_var(--ui-danger)] hover:bg-danger",
        success: "shadow-[0_12px_24px_-10px_var(--ui-success)] hover:bg-success",
        outline: "bg-surface",
        ghost: "text-foreground",
        link: "hover:scale-100",
      },
      size: { sm: "px-4", md: "px-6", lg: "px-8", xl: "px-10", icon: "px-0" },
    },
  },
  label: { slots: { root: "ml-2 font-bold" } },
  input: {
    slots: { field: FIELD, leftIcon: "left-4", rightIcon: "right-4", description: "ml-2", error: "ml-2 font-bold" },
    variants: {
      size: { sm: { field: "px-4" }, md: { field: "px-5 text-base" }, lg: { field: "px-6" } },
      hasLeftIcon: { true: { field: "pl-11" } },
      hasRightIcon: { true: { field: "pr-11" } },
      invalid: { true: { field: "border-danger" } },
    },
  },
  select: {
    slots: {
      trigger: FIELD,
      panel: "rounded-control border-0",
      list: "p-2",
      option: "rounded-full px-4",
      optionSelected: "font-extrabold",
    },
    variants: { size: { sm: { trigger: "px-4" }, md: { trigger: "px-5 text-base" }, lg: { trigger: "px-6" } } },
  },
  nativeSelect: { slots: { field: FIELD }, variants: { size: { md: { field: "px-5 pr-10 text-base" } } } },
  switch: {
    slots: { root: "items-center", thumb: "ease-(--ui-ease) duration-(--ui-duration)", label: "font-bold" },
    variants: {
      size: { md: { track: "h-8 w-14", thumb: "h-7 w-7" } },
      thumbOffset: { md: { thumb: "translate-x-6" } },
    },
  },
  badge: {
    slots: { root: "font-bold" },
    variants: {
      variant: {
        neutral: "bg-accent text-on-accent",
        primary: TINT.primary,
        success: TINT.success,
        warning: TINT.warning,
        danger: TINT.danger,
        outline: "text-foreground",
      },
      size: { sm: "px-3 py-1", md: "px-4 py-1.5" },
    },
  },
  card: {
    slots: { header: "p-7", title: "text-2xl", content: "p-7", footer: "p-7" },
    variants: {
      variant: {
        default: "border-0",
        outline: "border-border-strong/60",
        elevated: { root: "bg-secondary text-on-secondary shadow-none", subtitle: "text-current" },
      },
      interactive: { true: "ease-(--ui-ease) hover:-translate-y-1" },
    },
  },
  modal: {
    slots: {
      panel: "ease-(--ui-ease)",
      header: "border-0 pt-7 pb-2 sm:px-8",
      title: "text-2xl",
      close: "rounded-full bg-surface-muted",
      body: "sm:px-8",
      footer: "border-0 pt-2 sm:px-8 sm:pb-7",
    },
  },
  tabs: {
    slots: { trigger: "font-bold" },
    variants: {
      variant: {
        underline: { list: "gap-2 border-0", trigger: "rounded-full border-0 px-4", triggerActive: "bg-accent text-on-accent hover:text-on-accent" },
        pills: { trigger: "rounded-full px-5" },
        enclosed: { list: "rounded-full bg-surface p-1.5", trigger: "rounded-full px-5 py-2", triggerActive: "bg-primary text-on-primary shadow-none hover:text-on-primary" },
      },
    },
  },
  accordion: {
    slots: {
      root: "mb-3 rounded-[1.5rem] border-0 bg-surface px-6",
      trigger: "text-base font-bold",
      chevron: "h-7 w-7 rounded-full bg-secondary p-1.5 text-on-secondary",
      content: "pb-5 text-base",
    },
  },
  dataTable: {
    slots: {
      root: "rounded-card border-0 bg-surface p-2 shadow-card",
      table: "border-separate border-spacing-0",
      head: "bg-transparent text-sm font-bold tracking-normal normal-case",
      headCell: "font-bold",
      sortButton: "normal-case",
      row: "border-0 hover:bg-transparent [&:hover>td]:bg-surface-muted [&>td:first-child]:rounded-l-full [&>td:last-child]:rounded-r-full",
      rowSelected: "bg-transparent hover:bg-transparent [&>td]:bg-[color-mix(in_srgb,var(--ui-primary)_14%,var(--ui-surface))] [&:hover>td]:bg-[color-mix(in_srgb,var(--ui-primary)_14%,var(--ui-surface))]",
    },
  },
  imageDropzone: { slots: { zone: "rounded-card border-border-strong bg-surface-muted", prompt: "font-bold" } },
  quote: {
    slots: {
      text: "font-display text-3xl leading-snug font-normal not-italic text-current md:text-4xl",
      iconStart: "text-primary",
      iconEnd: "text-primary",
      meta: "text-sm font-semibold tracking-normal text-current/80 normal-case",
    },
  },
  blockquote: { slots: { root: "rounded-card border-0 bg-surface p-6 not-italic" } },
  simpleHero: { slots: { root: "bg-primary", title: "text-on-primary", subtitle: "text-on-primary" } },
  tabHeading: { slots: { title: "text-4xl", subtitle: "text-base" } },
  form: {
    slots: {
      card: "rounded-card border-0 p-8",
      sectionHeading: "border-0 pb-0",
      sectionIconBox: "h-12 w-12 rounded-full bg-accent text-on-accent",
      sectionTitle: "text-2xl",
      groupHeading: "text-sm tracking-normal normal-case",
      toggleRow: "rounded-[1.5rem] border-0 bg-surface-muted px-5",
      toggleTitle: "font-bold",
      note: "rounded-[1.5rem] px-5 font-semibold",
    },
    variants: { noteTone: { info: { note: TINT.primary }, warning: { note: TINT.warning }, danger: { note: TINT.danger } } },
  },
  progress: { slots: { bar: "h-4 appearance-none overflow-hidden rounded-full border-0 bg-surface-muted [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-primary" } },
  localeTabs: { slots: { tab: "rounded-full px-4 font-bold" } },
  adminShell: { slots: { root: "bg-background" } },
  adminSidebar: {
    slots: {
      root: "border-0 md:my-4 md:ml-4 md:rounded-card md:shadow-card",
      logo: "h-20 border-0 px-7 font-display text-2xl text-primary",
      nav: "px-4",
      item: "rounded-full px-4 py-2.5 font-bold",
      itemActive: "bg-secondary text-on-secondary hover:bg-secondary",
      footer: "border-0 p-4",
    },
  },
  adminHeader: { slots: { root: "h-20 border-0 bg-background", title: "text-2xl" } },
  loginForm: { slots: { root: "bg-background", card: "rounded-modal border-0", title: "text-3xl" } },
});

export default defineTheme({
  name: "soft",
  extends: base,
  recipes,
  icons: createLucideIcons({ strokeWidth: 2.5 }),
  fontOptions,
  fonts: [
    { family: "Fredoka Variable", roles: ["display"] },
    { family: "Nunito Variable", roles: ["body", "interactive"] },
    { family: "DM Mono", roles: ["mono"] },
  ],
  meta: { label: "Soft", description: "Sherbet pastels, pills, rounded type, wide coloured shadows, springy buttons.", modes: ["light", "dark"] },
});
