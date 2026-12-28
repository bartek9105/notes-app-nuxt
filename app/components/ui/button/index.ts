import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";

export { default as Button } from "./Button.vue";

/*
 * Matches the Figma components v2/Button and v2/Icon Button.
 *
 * Variant names stay shadcn's, because other shadcn-vue components use them:
 *   default     → Figma Type=Primary   (indigo, white text)
 *   outline     → Figma Type=Secondary (white, 1px border)
 *   ghost       → Figma Type=Ghost     (no fill, grey text) · pressed = Icon Button Style=Active
 *   destructive → Figma Type=Danger    (solid red, white text)
 *   secondary   → grey fill, not in Figma (kept for shadcn-vue internals)
 *   link        → text link in the accent colour
 *
 * Sizes: default = 36px (Figma), icon = 32px with 18px icon (Figma Icon Button).
 */
export const buttonVariants = cva(
  [
    "cursor-pointer group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none",
    "rounded-lg border border-transparent bg-clip-padding text-label",
    "transition-[color,background-color,border-color,box-shadow] outline-none",
    "active:not-aria-[haspopup]:translate-y-px",
    "focus-visible:border-line-accent focus-visible:shadow-focus",
    "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary-hover aria-expanded:bg-primary-hover",
        outline:
          "border-line bg-surface text-fg shadow-xs hover:bg-subtle aria-expanded:bg-subtle",
        ghost:
          "text-fg-secondary hover:bg-hover hover:text-fg aria-expanded:bg-hover aria-expanded:text-fg aria-pressed:bg-hover aria-pressed:text-fg data-[state=on]:bg-hover data-[state=on]:text-fg",
        destructive:
          "bg-danger text-fg-on-accent hover:bg-danger-hover focus-visible:border-danger focus-visible:ring-3 focus-visible:ring-danger/20 focus-visible:shadow-none",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-hover aria-expanded:bg-hover",
        link: "text-fg-accent underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-9 gap-1.5 px-3.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-7 gap-1 rounded-md px-2.5 text-label-sm has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*=size-])]:size-3.5",
        sm: "h-8 gap-1.5 rounded-md px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        lg: "h-10 gap-2 px-4 has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5",
        icon: "size-8 rounded-md [&_svg:not([class*=size-])]:size-[18px]",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*=size-])]:size-3.5",
        "icon-sm": "size-7 rounded-md [&_svg:not([class*=size-])]:size-4",
        "icon-lg": "size-9 rounded-lg [&_svg:not([class*=size-])]:size-5",
      },
    },
    compoundVariants: [
      {
        // Figma Icon Button Style=Outline: grey icon, darker on hover
        variant: "outline",
        size: ["icon", "icon-xs", "icon-sm", "icon-lg"],
        class: "text-fg-secondary hover:text-fg",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
export type ButtonVariants = VariantProps<typeof buttonVariants>;
