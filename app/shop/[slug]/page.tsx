import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { KitDetailSections } from "@/components/kit-detail-sections"
import { ShopProductDetail } from "@/components/shop-product-detail"
import { getProductSlug } from "@/lib/product-slugs"
import { getKitContent, KIT_CONTENT } from "@/lib/kits"
import { getPricedProducts } from "@/lib/products"

export const dynamic = "force-dynamic"

type PageProps = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ option?: string }>
}

export async function generateMetadata({ params }: Pick<PageProps, "params">): Promise<Metadata> {
  const { slug } = await params
  const kit = getKitContent(slug)
  if (!kit) return {}

  const title = `${kit.designName} Needlepoint Kit | The Hobby Hop`
  return {
    title,
    description: kit.metaDescription,
    openGraph: {
      title,
      description: kit.metaDescription,
      type: "website",
      images: [{ url: kit.kitImage, alt: `${kit.designName} hand-painted needlepoint kit` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: kit.metaDescription,
      images: [kit.kitImage],
    },
  }
}

export default async function ShopProductPage({ params, searchParams }: PageProps) {
  const [{ slug }, { option }] = await Promise.all([params, searchParams])
  const content = getKitContent(slug)
  if (!content) notFound()

  const products = await getPricedProducts()
  const kit = products.find((product) => product.category === "kit" && getProductSlug(product.key) === slug)
  const canvas = products.find((product) => product.category === "canvas" && getProductSlug(product.key) === slug)
  if (!kit || !canvas) notFound()

  const selected = option === "canvas" ? canvas : kit
  const related = KIT_CONTENT.filter((item) => item.slug !== slug)
  return <><Header /><ShopProductDetail key={`${slug}-${option ?? "kit"}`} kit={kit} canvas={canvas} selected={selected} content={content} /><KitDetailSections kit={content} related={related} /><Footer /></>
}
