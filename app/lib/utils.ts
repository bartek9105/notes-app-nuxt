import { createCn } from "cn/config";

/*
 * Class merger used by every shadcn-vue component.
 *
 * It has to know about our custom design-token classes. Otherwise it can't
 * tell that `text-label` is a font size (it assumes a text colour) and drops
 * it when a component also sets `text-primary-foreground`.
 * Keep these lists in sync with app/assets/css/tailwind.css.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "title-xl",
            "title-lg",
            "heading",
            "title-sm",
            "body",
            "body-sm",
            "label",
            "label-sm",
            "caption",
            "overline",
            "code",
          ],
        },
      ],
      shadow: [{ shadow: ["xs", "popover", "modal", "toast", "focus"] }],
      rounded: [{ rounded: ["card"] }],
      "border-w": [{ border: ["thick"] }],
    },
  },
});
