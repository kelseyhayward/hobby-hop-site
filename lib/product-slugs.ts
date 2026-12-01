const DESIGN_SLUGS: Record<string, string> = {
  martini: "gingham-martini",
  berries: "market-berries",
  gingerbread: "gingerbread-cottage",
}

export function getProductSlug(key: string) {
  const design = key.slice(key.indexOf("_") + 1)
  return DESIGN_SLUGS[design] ?? design
}
