/** Trade tiles + URL slugs shared with the budowlane landing form. */
export const BLOG_TRADES = [
  { label: "Budowa domów", slug: "budowa-domow" },
  { label: "Remonty i wykończenia", slug: "remonty" },
  { label: "Dachy", slug: "dachy" },
  { label: "Elewacje", slug: "elewacje" },
  { label: "Nadzór i kosztorysy", slug: "nadzor" },
  { label: "Inne", slug: "inne" },
] as const;

export function budowlaneFormUrl(branzaSlug: string) {
  return `/strony-dla-firm-budowlanych?branza=${branzaSlug}#formularz`;
}
