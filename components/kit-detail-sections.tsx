import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import type { KitContent } from "@/lib/kits"

export function KitDetailSections({ kit, related }: { kit: KitContent; related: KitContent[] }) {
  const includedItems = [
    `Your hand-painted canvas (${kit.canvasSize})`,
    "Every thread color matched by hand",
    "A needle and embroidery scissors",
    "Your First Stitch: a printed step-by-step guide plus a video walkthrough (scan the QR code inside)",
  ]

  const details = [
    ["Canvas size", kit.canvasSize],
    ["Skill level", "Beginner"],
    ...(kit.stitchTime ? [["Stitch time", kit.stitchTime]] : []),
    ["Made by", "Hand-painted by us"],
    ["Ships", "3–5 business days"],
  ]

  return <div className="mx-auto mt-20 flex max-w-6xl flex-col gap-16">
    <section aria-labelledby="story-heading" className="mx-auto w-full max-w-3xl">
      <h2 id="story-heading" className="font-serif text-3xl">The story</h2>
      <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
        {kit.stories.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {kit.founderNote && <blockquote className="mt-8 border-l-2 border-primary pl-5 text-base italic leading-relaxed text-muted-foreground">
        <p>{kit.founderNote}</p>
        <footer className="mt-3 not-italic">— The Hobby Hop founders</footer>
      </blockquote>}
    </section>

    <section aria-labelledby="perfect-for-heading">
      <h2 id="perfect-for-heading" className="font-serif text-3xl">Perfect for</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {kit.perfectFor.map((item) => <li key={item} className="flex min-h-24 items-start gap-3 rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed">
          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{item}</span>
        </li>)}
      </ul>
    </section>

    <section aria-labelledby="inside-heading" className="rounded-3xl bg-card p-6 sm:p-8">
      <h2 id="inside-heading" className="font-serif text-3xl">What&apos;s inside</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {includedItems.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{item}</span>
        </li>)}
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">Ordering just the canvas? You&apos;ll get the hand-painted canvas only.</p>
    </section>

    <section aria-labelledby="finish-heading">
      <h2 id="finish-heading" className="font-serif text-3xl">Finish it as</h2>
      <ul className="mt-5 flex flex-wrap gap-3">
        {kit.finishAs.map((idea) => <li key={idea} className="rounded-full border border-border bg-card px-4 py-2 text-sm">{idea}</li>)}
      </ul>
    </section>

    <section aria-labelledby="details-heading">
      <h2 id="details-heading" className="font-serif text-3xl">The details</h2>
      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        {details.map(([label, value]) => <div key={label} className="flex items-center justify-between gap-4 border-b border-border py-3">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="text-right text-sm font-medium">{value}</dd>
        </div>)}
      </dl>
    </section>

    <section aria-labelledby="related-heading">
      <div className="flex items-end justify-between gap-4">
        <h2 id="related-heading" className="font-serif text-3xl">You might also like</h2>
        <Link href="/shop" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">Shop all <ArrowRight aria-hidden="true" className="size-4" /></Link>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {related.map((item) => <Link key={item.slug} href={`/shop/${item.slug}`} className="group overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary">
          <div className="relative aspect-[4/3] bg-secondary">
            <Image src={item.kitImage} alt={item.designName} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
          </div>
          <div className="p-4">
            <h3 className="font-serif text-xl">{item.designName}</h3>
            <p className="mt-1 text-sm italic leading-relaxed text-muted-foreground">{item.tagline}</p>
          </div>
        </Link>)}
      </div>
    </section>
  </div>
}
