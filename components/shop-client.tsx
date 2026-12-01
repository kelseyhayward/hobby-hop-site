"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useState } from "react"
import { useHolidayActive } from "@/hooks/use-holiday-active"
import { HOLIDAY } from "@/lib/site-config"
import type { ProductKey } from "@/lib/products"
import { getProductSlug } from "@/lib/product-slugs"
import { getKitContent } from "@/lib/kits"
import { useCart } from "@/components/cart-provider"

type PricedProduct = { key: ProductKey; name: string; description: string; size: string; image: string; category: "kit" | "canvas"; priceInCents: number | null }

function ProductCard({ product }: { product: PricedProduct }) {
  const [imageFailed, setImageFailed] = useState(false)
  const { add, quantities } = useCart()
  const slug = getProductSlug(product.key)
  const isCanvas = product.category === "canvas"
  const detailHref = `/shop/${slug}${isCanvas ? "?option=canvas" : ""}`
  const kitContent = getKitContent(slug)
  const cardDescription = !isCanvas ? product.description.replace(/^[^.]+\.\s*/, "") : product.description
  const inBag = quantities[product.key] ?? 0
  const price = product.priceInCents == null ? "Price unavailable" : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(product.priceInCents / 100)

  return <article className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card">
    <div className="relative aspect-square bg-[#b8c9b0]">
      <Link href={detailHref} aria-label={`View ${product.name} details`} className="absolute inset-0">
        {product.image && !imageFailed ? <Image src={product.image} alt="" fill className="object-cover" onError={() => setImageFailed(true)} /> : <span className="grid size-full place-items-center p-8 text-center text-sm text-[#304936]">{product.name}</span>}
      </Link>
    </div>
    <div className="flex flex-1 flex-col gap-4 p-6">
      <div><p className="mb-2 text-xs font-medium uppercase tracking-wider text-primary">{product.size}</p><h3 className="font-serif text-2xl leading-tight"><Link href={detailHref} className="hover:underline">{product.name}</Link></h3>{kitContent && <p className="mt-2 text-sm italic leading-relaxed text-muted-foreground">{kitContent.tagline}</p>}</div>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{cardDescription}</p>
      <div className="border-t border-border pt-4"><span className="font-serif text-xl">{price}</span></div>
      {isCanvas ? <>
        <button type="button" onClick={() => add(product.key)} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"><ShoppingBag aria-hidden="true" className="size-4" />Add to bag</button>
        <Link href={detailHref} className="inline-flex min-h-9 items-center justify-center text-xs text-muted-foreground underline underline-offset-2">View details</Link>
      </> : <>
        <Link href={detailHref} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">View kit →</Link>
        <button type="button" onClick={() => add(product.key)} className="inline-flex min-h-9 items-center justify-center text-xs text-muted-foreground underline underline-offset-2">Quick add to bag</button>
      </>}
      {inBag > 0 && <p className="text-center text-xs text-muted-foreground">In your bag ({inBag})</p>}
    </div>
  </article>
}

export function ShopClient({ products }: { products: PricedProduct[] }) {
  const holidayActive = useHolidayActive()
  return <main className="mx-auto max-w-6xl px-6 pb-20 pt-36">
    <div className="mx-auto mb-16 max-w-2xl text-center"><p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary">The Hobby Hop shop</p><h1 className="font-serif text-5xl md:text-6xl">Shop Needlepoint</h1><p className="mt-5 text-lg leading-relaxed text-muted-foreground">Beginner-friendly kits, designed in-house and packed in our signature sage box. Ships in 3–5 business days.</p>{holidayActive && <p className="mt-4 inline-flex rounded-full border border-accent bg-accent/30 px-4 py-2 text-sm text-accent-foreground">{HOLIDAY.message}</p>}</div>
    {(["kit", "canvas"] as const).map((category) => <section key={category} id={category === "canvas" ? "canvases" : undefined} className="mb-16"><div className="mb-7 flex items-end justify-between gap-4"><div><h2 className="font-serif text-3xl">{category === "kit" ? "Starter Kits" : "Canvases Only"}</h2>{category === "canvas" && <p className="mt-2 text-sm text-muted-foreground">Canvas only — threads not included.</p>}</div></div><div className="grid gap-6 md:grid-cols-3">{products.filter((product) => product.category === category).map((product) => <ProductCard key={product.key} product={product} />)}</div></section>)}
  </main>
}
