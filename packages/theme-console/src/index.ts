import { createRecipes, defineTheme } from "@dem-ui/foundation";
import { createLucideIcons } from "@dem-ui/icons-lucide";
import base from "@dem-ui/theme-base";
import { fontOptions } from "./fontOptions";

const TEXT = "text-[13px] leading-5";
// A row or an item is marked by a bar on its left edge, never by a filled block.
const MARKED = "shadow-[inset_2px_0_0_var(--ui-primary)]";
const FIELD_SIZES = {
  sm: "px-2 py-0.5 text-xs",
  md: `px-2 py-1 ${TEXT}`,
  lg: "px-3 py-1.5 text-sm",
};

const recipes = createRecipes({
  button: {
    slots: { root: "gap-1.5 active:scale-100 active:brightness-90 focus-visible:ring-offset-1" },
    variants: {
      variant: {
        secondary: "hover:bg-border",
        outline: "border-border-strong bg-surface",
        ghost: "hover:text-foreground",
        danger: "border-(length:--ui-border-width) border-danger bg-transparent text-danger hover:bg-danger hover:text-on-danger",
      },
      size: {
        xs: "min-h-6 px-1.5 py-0 text-xs",
        sm: "px-2 py-0.5 text-xs",
        md: `px-3 py-1 ${TEXT}`,
        lg: "px-4 py-1.5 text-sm",
        xl: "min-h-11 px-5 py-2 text-base",
      },
    },
  },
  label: { slots: { root: "mb-1 text-xs text-foreground-muted" } },
  input: {
    slots: { leftIcon: "left-2", rightIcon: "right-2", field: "border-border-strong focus:ring-1 focus:ring-primary", description: "mt-1", error: "mt-1" },
    variants: {
      size: { sm: { field: FIELD_SIZES.sm }, md: { field: FIELD_SIZES.md }, lg: { field: FIELD_SIZES.lg } },
      hasLeftIcon: { true: { field: "pl-8" } },
      hasRightIcon: { true: { field: "pr-8" } },
      invalid: { true: { field: "border-danger focus:ring-danger" } },
    },
  },
  select: {
    slots: {
      trigger: "border-border-strong focus:ring-1 focus:ring-primary",
      option: `rounded-[3px] px-2 py-1 ${TEXT}`,
      optionSelected: "font-medium",
      search: "px-2 py-1.5 text-[13px]",
    },
    variants: { size: { sm: { trigger: FIELD_SIZES.sm }, md: { trigger: FIELD_SIZES.md }, lg: { trigger: FIELD_SIZES.lg } } },
  },
  nativeSelect: {
    slots: { field: "border-border-strong focus:ring-1 focus:ring-primary" },
    variants: { size: { sm: { field: FIELD_SIZES.sm }, md: { field: FIELD_SIZES.md }, lg: { field: FIELD_SIZES.lg } } },
  },
  switch: {
    slots: { label: TEXT },
    variants: {
      size: { md: { track: "h-5 w-9", thumb: "h-4 w-4" } },
      thumbOffset: { md: { thumb: "translate-x-4" } },
    },
  },
  // The dot carries the colour and the word stays readable. `ping` draws its own dot.
  badge: {
    slots: {
      root: "border-(length:--ui-border-width) border-border bg-surface font-medium text-foreground tabular-nums before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:content-[''] has-[.animate-ping]:before:hidden",
      pingPulse: "bg-success",
      pingDot: "bg-success",
    },
    variants: {
      variant: {
        neutral: "bg-surface text-foreground before:bg-border-strong",
        primary: "bg-surface text-foreground before:bg-primary",
        success: "bg-surface text-foreground before:bg-success",
        warning: "bg-surface text-foreground before:bg-warning",
        danger: "border-danger bg-surface text-danger before:bg-danger",
        outline: "border-border-strong text-foreground before:hidden",
      },
      size: { sm: "px-1.5 py-0 text-xs leading-5", md: `px-2 py-0.5 ${TEXT}` },
    },
  },
  card: {
    slots: {
      header: "gap-3 px-4 pt-3 pb-2",
      title: "text-base",
      subtitle: "mt-0 text-xs",
      content: `p-4 ${TEXT} not-first:pt-1`,
      footer: "gap-2 px-4 py-3",
    },
    variants: {
      variant: { elevated: "border-(length:--ui-border-width) border-border-strong" },
      interactive: { true: "hover:translate-y-0 hover:border-primary hover:shadow-none" },
      headerBorder: { true: { header: "pb-3" } },
    },
  },
  modal: {
    slots: {
      backdrop: "backdrop-blur-none",
      header: "px-4 py-2.5 sm:px-4",
      title: "text-base",
      close: "rounded-control p-1",
      body: "p-4 text-sm sm:p-4",
      footer: "gap-2 bg-surface-muted px-4 py-2.5 sm:px-4",
    },
  },
  tabs: {
    slots: { trigger: TEXT },
    variants: {
      orientation: { horizontal: { root: "gap-3" } },
      variant: {
        underline: { list: "gap-4", trigger: "px-0 py-1.5", triggerActive: "text-foreground" },
        pills: { trigger: "rounded-control px-2.5 py-1", triggerActive: "bg-accent text-on-accent hover:text-on-accent" },
        enclosed: { list: "gap-0 rounded-control border-(length:--ui-border-width) border-border-strong p-0.5", trigger: "rounded-[3px] px-2.5 py-0.5", triggerActive: "bg-surface shadow-none" },
      },
    },
  },
  accordion: { slots: { trigger: `py-2 ${TEXT}`, content: `pb-3 ${TEXT}` } },
  dataTable: {
    slots: {
      root: "rounded-card bg-surface",
      table: `${TEXT} tabular-nums`,
      head: "bg-surface-muted text-xs font-medium tracking-normal normal-case",
      headCell: "font-medium",
      sortButton: "normal-case",
      row: "hover:bg-surface-muted/60",
      rowSelected: `bg-accent/40 hover:bg-accent/40 ${MARKED}`,
      checkbox: "h-3.5 w-3.5 align-middle",
      empty: "p-6",
    },
    variants: {
      density: {
        compact: { headCell: "px-2 py-1", cell: "px-2 py-0.5" },
        normal: { headCell: "px-3 py-1.5", cell: "px-3 py-1" },
        relaxed: { headCell: "px-4 py-2", cell: "px-4 py-2" },
      },
    },
  },
  table: { slots: { root: `${TEXT} tabular-nums` } },
  listToolbar: { slots: { root: "gap-2", start: "gap-2" } },
  pagination: { slots: { root: "gap-2", info: "text-xs tabular-nums" } },
  filters: { slots: { root: "gap-2", tag: "px-2 py-0.5" } },
  imageDropzone: { slots: { zone: "min-h-28 rounded-card border p-4" } },
  tabHeading: { slots: { root: "gap-2", title: "text-xl", subtitle: "mt-0 text-[13px]" } },
  quote: { slots: { root: "py-8", text: "text-xl font-medium not-italic", name: "text-sm", meta: "text-xs font-normal tracking-normal normal-case" } },
  simpleHero: { slots: { root: "min-h-[40vh] py-12", title: "text-4xl md:text-5xl", subtitle: "mt-3 text-base md:text-lg" } },
  form: {
    slots: {
      formRoot: "gap-3",
      card: "rounded-card p-4",
      sectionHeading: "mb-4 gap-3 pb-3",
      sectionIconBox: "h-7 w-7 rounded-control",
      sectionIcon: "h-4 w-4",
      sectionTitle: "text-base",
      sectionSubtitle: "text-xs",
      groupHeading: "mb-2 font-medium tracking-normal normal-case",
      toggleRow: "rounded-control px-3 py-2",
      toggleTitle: TEXT,
      note: `rounded-control border-l-2 border-current px-3 py-2 ${TEXT}`,
      actions: "gap-2",
    },
    variants: { noteTone: { info: { note: "bg-surface" }, warning: { note: "bg-surface" }, danger: { note: "bg-surface" } } },
  },
  progress: { slots: { bar: "h-1.5 appearance-none overflow-hidden rounded-full border-0 bg-surface-muted [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-primary" } },
  localeTabs: { slots: { tab: "rounded-control px-2 py-1 text-[13px]" } },
  adminShell: { slots: { root: "bg-background", content: "p-3 md:p-4" } },
  adminSidebar: {
    slots: {
      root: "w-52",
      logo: "h-11 px-3 font-display",
      nav: "gap-px p-2",
      item: `gap-2 rounded-control px-2 py-1 ${TEXT} hover:text-foreground`,
      itemActive: `rounded-l-none bg-surface-muted text-foreground hover:bg-surface-muted ${MARKED}`,
      footer: "p-2",
    },
  },
  adminHeader: { slots: { root: "h-11 px-3 md:px-4", title: "text-base", end: "gap-2" } },
  loginForm: { slots: { card: "rounded-card p-6", title: "text-left text-xl", subtitle: "text-left", form: "mt-4 gap-3" } },
});

export default defineTheme({
  name: "console",
  extends: base,
  recipes,
  icons: createLucideIcons({ strokeWidth: 1.75 }),
  fontOptions,
  fonts: [
    { family: "IBM Plex Sans Condensed", roles: ["display"] },
    { family: "IBM Plex Sans", roles: ["body", "interactive"] },
    { family: "IBM Plex Mono", roles: ["mono"] },
  ],
  meta: { label: "Console", description: "Dense dashboard, hairlines, tabular figures, status dots, one teal signal colour.", modes: ["light", "dark"] },
});
