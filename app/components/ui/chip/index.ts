import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";

export { default as Chip } from "./Chip.vue";

/*
 * Matches the Figma component v2/Chip (filter chips: All · Shared · Markdown).
 *   Active=false → white, 1px border, grey text
 *   Active=true  → dark fill, white text
 *
 * The active look is keyed on data-state="on", which Reka UI sets on both
 * Toggle and ToggleGroupItem. So the same classes work for a single <Chip>
 * and for chips inside a single-select <ToggleGroupRoot>:
 *   <ToggleGroupItem value="all" :class="chipVariants()">All</ToggleGroupItem>
 */
export const chipVariants = cva([
  "cursor-pointer inline-flex h-6 shrink-0 items-center justify-center gap-1 rounded-full whitespace-nowrap select-none",
  "border border-line bg-surface px-2.5 text-label-sm text-fg-secondary",
  "transition-[color,background-color,border-color,box-shadow] outline-none",
  "hover:bg-subtle hover:text-fg",
  "data-[state=on]:border-transparent data-[state=on]:bg-fg data-[state=on]:text-fg-on-accent",
  "focus-visible:border-line-accent focus-visible:shadow-focus",
  "disabled:pointer-events-none disabled:opacity-50",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-3.5",
]);

export type ChipVariants = VariantProps<typeof chipVariants>;
