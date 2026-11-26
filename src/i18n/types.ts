import type { COPY } from "@/i18n/copy";

/** Keys for items in `copy.nav` used in the menu */
export type NavLabelKey = Exclude<
  keyof (typeof COPY)["en"]["nav"],
  "label"
>;