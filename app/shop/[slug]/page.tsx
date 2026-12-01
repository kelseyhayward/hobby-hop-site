import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ShopProductDetail } from "@/components/shop-product-detail"
import { getProductSlug } from "@/lib/product-slugs"
import { getPricedProducts, PRODUCTS } from "@/lib/products"

export const dynamic = "force-dynamic"

type PageProps = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ option?: string }>
}

export default async function ShopProductPage({ params, searchParams }: PageProps) {
  const [{ slug }, { option }] = await Promise.all([params, searchParams])
  const kit = PRODUCTS.find((product) => product.category === "kit" && getProductSlug(product.key) === slug)
  if (!kit) notFound()

  const products = await getPricedProducts()
  const pricedKit = products.find((product) => product.key === kit.key)
  const canvas = products.find((product) => product.category === "canvas" && getProductSlug(product.key) === slug)
  if (!pricedKit || !canvas) notFound()

  const selected = option === "canvas" ? canvas : pricedKit
  return <><Header /><ShopProductDetail kit={pricedKit} canvas={canvas} selected={selected} /><Footer /></>
}
