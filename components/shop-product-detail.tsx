"use client"

import Image from "next/image"
import Link from "next/link"
import { BookOpen, Minus, Palette, Plus, ShoppingBag, Truck } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/components/cart-provider"
import { useHolidayActive } from "@/hooks/use-holiday-active"
import { getProductSlug } from "@/lib/product-slugs"
import { HOLIDAY } from "@/lib/site-config"
import { cn } from "@/lib/utils"
import type { ProductKey } from "@/lib/products"
import type { KitContent } from "@/lib/kits"

type Product = {
  key: ProductKey
  name: string
  description: string
  size: string
  image: string
  category: "kit" | "canvas"
  priceInCents: number | null
}

function formatPrice(priceInCents: number | null) {
  if (priceInCents == null) return "Price unavailable"
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(priceInCents / 100)
}

function KitGallery({ kit, content }: { kit: Product; content: KitContent }) {
  const images = [
    { src: kit.image, alt: `${content.designName} complete starter kit` },
    { src: content.canvasImage, alt: `${content.designName} hand-painted canvas` },
  ]
  const [activeImage, setActiveImage] = useState(images[0])

  return <div>
    <div className="relative aspect-square overflow-hidden rounded-3xl bg-secondary">
      <Image src={activeImage.src} alt={activeImage.alt} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
    </div>
    <div className="mt-4 flex gap-3" aria-label="Product images">
      {images.map((image, index) => <button key={image.src} type="button" aria-label={`Show ${index === 0 ? "starter kit" : "canvas only"} photo`} aria-pressed={activeImage.src === image.src} onClick={() => setActiveImage(image)} className={cn("relative size-16 overflow-hidden rounded-xl border-2", activeImage.src === image.src ? "border-primary" : "border-transparent")}>
        <Image src={image.src} alt="" fill sizes="64px" className="object-cover" />
      </button>)}
    </div>
  </div>
}

export function ShopProductDetail({ kit, canvas, selected, content }: { kit: Product; canvas: Product; selected: Product; content: KitContent }) {
  const { add } = useCart()
  const holidayActive = useHolidayActive()
  const [quantity, setQuantity] = useState(1)
  const slug = getProductSlug(kit.key)
  const canvasSelected = selected.category === "canvas"
  const totalPrice = selected.priceInCents == null ? null : selected.priceInCents * quantity
  const variantHref = (option: "kit" | "canvas") => `/shop/${slug}${option === "canvas" ? "?option=canvas" : ""}`
  const optionCardClass = "flex flex-col rounded-2xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"

  return <main className="mx-auto max-w-6xl px-6 pb-8 pt-36">
    <div className="grid gap-9 md:grid-cols-2 md:items-start md:gap-12">
      <KitGallery kit={kit} content={content} />
      <section>
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground"><Link href="/shop" className="underline underline-offset-2">Shop</Link><span aria-hidden="true"> / </span><span>{content.designName}</span></nav>
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-primary">{content.canvasSize}</p>
        <h1 className="font-serif text-4xl leading-tight md:text-5xl">{content.designName}</h1>
        <p className="mt-2 text-base italic leading-relaxed text-muted-foreground">{content.tagline}</p>

        <div className="mt-7 grid gap-3">
          <Link href={variantHref("kit")} aria-current={!canvasSelected ? "page" : undefined} className={cn(optionCardClass, !canvasSelected ? "border-primary bg-secondary" : "border-border hover:bg-secondary")}>
            <span className="text-sm font-medium">Complete Starter Kit</span>
            <span className="mt-1 text-sm leading-relaxed text-muted-foreground">Hand-painted canvas, every thread color, needle, scissors, and Your First Stitch guide + video</span>
            <span className="mt-2 text-sm font-medium">{formatPrice(kit.priceInCents)}</span>
          </Link>
          <Link href={variantHref("canvas")} aria-current={canvasSelected ? "page" : undefined} className={cn(optionCardClass, canvasSelected ? "border-primary bg-secondary" : "border-border hover:bg-secondary")}>
            <span className="text-sm font-medium">Canvas only</span>
            <span className="mt-1 text-sm leading-relaxed text-muted-foreground">Hand-painted canvas only. Threads, needle, scissors, and guide not included.</span>
            <span className="mt-2 text-sm font-medium">{formatPrice(canvas.priceInCents)}</span>
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <span className="text-sm font-medium">Quantity</span>
          <div className="flex items-center gap-3 rounded-full border border-border bg-card p-1">
            <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="inline-flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"><Minus aria-hidden="true" className="size-4" /></button>
            <span aria-live="polite" className="min-w-5 text-center text-sm tabular-nums">{quantity}</span>
            <button type="button" aria-label="Increase quantity" disabled={quantity >= 10} onClick={() => setQuantity((value) => Math.min(10, value + 1))} className="inline-flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"><Plus aria-hidden="true" className="size-4" /></button>
          </div>
        </div>
        <button type="button" onClick={() => add(selected.key, quantity)} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"><ShoppingBag aria-hidden="true" className="size-4" />Add to bag — {formatPrice(totalPrice)}</button>
        {holidayActive && <p className="mt-4 inline-flex rounded-full border border-accent bg-accent/30 px-4 py-2 text-sm text-accent-foreground">{HOLIDAY.message}</p>}

        <ul className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground">
          <li className="flex items-center gap-2"><Palette aria-hidden="true" className="size-4 shrink-0 text-primary" />Hand-painted by us in Texas</li>
          <li className="flex items-center gap-2"><Truck aria-hidden="true" className="size-4 shrink-0 text-primary" />Ships in 3–5 business days</li>
          {!canvasSelected && <li className="flex items-center gap-2"><BookOpen aria-hidden="true" className="size-4 shrink-0 text-primary" />Guide + video walkthrough included</li>}
        </ul>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Contains a sharp needle and scissors. Not a toy. For adults.</p>
      </section>
    </div>
  </main>
}
