"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { getProductSlug } from "@/lib/product-slugs"
import type { ProductKey } from "@/lib/products"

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

export function ShopProductDetail({ kit, canvas, selected }: { kit: Product; canvas: Product; selected: Product }) {
  const { add } = useCart()
  const slug = getProductSlug(kit.key)
  const canvasSelected = selected.category === "canvas"
  const variantHref = (option: "kit" | "canvas") => `/shop/${slug}${option === "canvas" ? "?option=canvas" : ""}`

  return <main className="mx-auto max-w-6xl px-6 pb-20 pt-36">
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground"><Link href="/shop" className="underline underline-offset-2">Shop</Link><span aria-hidden="true"> / </span><span>{kit.name.replace(/ — Starter Kit$/, "")}</span></nav>
    <div className="grid gap-10 md:grid-cols-2 md:items-start">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#b8c9b0]">
        <Image src={canvasSelected ? canvas.image : kit.image} alt={kit.name.replace(/ — Starter Kit$/, "")} fill priority className="object-cover" />
      </div>
      <section>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-primary">{selected.size}</p>
        <h1 className="font-serif text-4xl leading-tight md:text-5xl">{kit.name.replace(/ — Starter Kit$/, "")}</h1>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{canvasSelected ? canvas.description : kit.description}</p>
        <div className="mt-8 border-t border-border pt-5">
          <h2 className="font-serif text-xl">Choose your option</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link href={variantHref("kit")} aria-current={!canvasSelected ? "page" : undefined} className={`rounded-2xl border p-4 transition-colors ${!canvasSelected ? "border-primary bg-secondary" : "border-border hover:bg-secondary"}`}>
              <span className="block text-sm font-medium">Starter Kit</span>
              <span className="mt-1 block text-sm text-muted-foreground">{formatPrice(kit.priceInCents)}</span>
            </Link>
            <Link href={variantHref("canvas")} aria-current={canvasSelected ? "page" : undefined} className={`rounded-2xl border p-4 transition-colors ${canvasSelected ? "border-primary bg-secondary" : "border-border hover:bg-secondary"}`}>
              <span className="block text-sm font-medium">Canvas only</span>
              <span className="mt-1 block text-sm text-muted-foreground">{formatPrice(canvas.priceInCents)}</span>
            </Link>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <span className="font-serif text-2xl">{formatPrice(selected.priceInCents)}</span>
          <span className="text-sm text-muted-foreground">{selected.size}</span>
        </div>
        <button type="button" onClick={() => add(selected.key)} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"><ShoppingBag aria-hidden="true" className="size-4" />Add to bag</button>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{canvasSelected ? "Canvas only — threads, needle, scissors, and guide are not included." : "Includes your hand-painted canvas, every thread color for the design, a needle, rose-gold embroidery scissors, and Your First Stitch, our beginner’s guide."}</p>
      </section>
    </div>
  </main>
}
