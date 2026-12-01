export type KitContent = {
  slug: string
  designName: string
  tagline: string
  stories: string[]
  perfectFor: string[]
  finishAs: string[]
  canvasSize: string
  kitImage: string
  canvasImage: string
  metaDescription: string
  founderNote?: string
  stitchTime?: string
}

export const KIT_CONTENT: KitContent[] = [
  {
    slug: "gingham-martini",
    designName: "The Gingham Martini",
    tagline: "For the friend who orders the martini and is home by ten.",
    stories: [
      "A strawberry-garnished coupe on pink gingham, the kind of thing you'd save to your \"someday\" board. We painted it for every woman who loves a good night out and an even better night in.",
      "Pour something cold, put your phone in the other room, and stitch your way through a season of your favorite show. Every canvas is painted by hand, so your martini will be a little different from anyone else's. Consider it your signature pour.",
    ],
    perfectFor: [
      "A cozy night in instead of scrolling",
      "A girls' night stitch-along where everyone picks a design",
      "A birthday, bridesmaid, or \"just because\" gift",
    ],
    finishAs: ["Bar-cart coaster", "Framed kitchen art", "Zip-pouch patch", "Holiday ornament"],
    canvasSize: '7" × 7"',
    kitImage: "/images/kit-martini.jpg",
    canvasImage: "/images/canvas-martini.jpg",
    metaDescription: "Meet The Gingham Martini needlepoint kit: a hand-painted strawberry-garnished coupe on pink gingham, made for cozy nights in and stitch-alongs.",
  },
  {
    slug: "market-berries",
    designName: "Market Berries",
    tagline: "Saturday-morning farmers' market, in thread.",
    stories: [
      "A heaping basket of ripe strawberries: the sweetest part of a slow weekend morning. We painted Market Berries for the woman who buys herself flowers, lingers over a second coffee, and wants a hobby that feels as good as it looks.",
      "It's our smallest canvas, which makes it the perfect first project. It's big enough to learn every stitch and small enough to actually finish, which is exactly the feeling we want your first piece to give you.",
    ],
    perfectFor: [
      "Your very first needlepoint project",
      "Slow Sunday mornings with coffee",
      "A hostess, teacher, or Mother's Day gift",
    ],
    finishAs: ["Framed kitchen art", "Coaster", "Mini pillow", "Tote-bag patch"],
    canvasSize: '6" × 5.5"',
    kitImage: "/images/kit-berries.jpg",
    canvasImage: "/images/canvas-berries.jpg",
    metaDescription: "Meet Market Berries, a beginner-friendly hand-painted needlepoint kit inspired by slow weekend mornings and the sweetest farmers' market basket.",
  },
  {
    slug: "gingerbread-cottage",
    designName: "The Gingerbread Cottage",
    tagline: "Stitch it this December. Hang it every December after.",
    stories: [
      "A frosted gingerbread cottage with a red bow and candy-cane trim, painted for the woman who starts the Christmas music a little early and isn't sorry about it.",
      "Stitch it by the tree this season, and it becomes the ornament you unbox every year after: the one you made yourself. Or give one to your sister, your best friend, or your mom, and start a stitch-together tradition of your own.",
    ],
    perfectFor: [
      "Starting a new holiday tradition",
      "A gift for mom, a sister, or Secret Santa",
      "A calm project between holiday parties",
    ],
    finishAs: ["Tree ornament", "Framed holiday art", "Mini pillow", "Gift for someone you love"],
    canvasSize: '7" × 7"',
    kitImage: "/images/kit-gingerbread.jpg",
    canvasImage: "/images/canvas-gingerbread.jpg",
    metaDescription: "Meet The Gingerbread Cottage needlepoint kit, a hand-painted holiday project to stitch this December and hang every December after.",
  },
]

export function getKitContent(slug: string) {
  return KIT_CONTENT.find((kit) => kit.slug === slug)
}
