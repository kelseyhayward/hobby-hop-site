import type { Metadata } from 'next'
import { DM_Serif_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { CartProvider } from '@/components/cart-provider'
import { getPricedProducts } from '@/lib/products'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const dmSerif = DM_Serif_Display({ 
  subsets: ["latin"], 
  weight: "400",
  variable: "--font-serif" 
});

export const metadata: Metadata = {
  title: 'The Hobby Hop - Try a New Hobby Every Month',
  description: 'Discover your next favorite obsession with The Hobby Hop. Choose a hobby, receive a beginner-friendly starter kit, and explore something new every month.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const products = await getPricedProducts()
  return (
    <html lang="en">
      <body className={`${inter.variable} ${dmSerif.variable} font-sans antialiased`}>
        <CartProvider products={products.map(({ key, name, image, category, priceInCents }) => ({ key, name, image, category, priceInCents }))}>
          {children}
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
