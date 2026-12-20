"use client"

import Image from "next/image"
import Link from "next/link"
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { LoaderCircle, Minus, Plus, ShoppingBag, X } from "lucide-react"
import { useRouter } from "next/navigation"
import { HOLIDAY, isHolidayActive } from "@/lib/site-config"
import type { ProductKey } from "@/lib/products"

type CatalogProduct = { key: ProductKey; name: string; image: string; category: "kit" | "canvas"; priceInCents: number | null }
type CartContextValue = { quantities: Partial<Record<ProductKey, number>>; count: number; open: () => void; add: (key: ProductKey, quantity?: number) => void; setQuantity: (key: ProductKey, quantity: number) => void; clear: () => void }
const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = "hobby-hop-cart"
const currency = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount / 100)
const displayName = (name: string) => name.replace(/ — (Starter Kit|Canvas Only)$/, "")

export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error("useCart must be used inside CartProvider")
  return value
}

export function ClearBagAfterPaidOrder() {
  const { clear } = useCart()
  useEffect(() => clear(), [clear])
  return null
}

export function CartProvider({ products, children }: { products: CatalogProduct[]; children: ReactNode }) {
  const [quantities, setQuantities] = useState<Partial<Record<ProductKey, number>>>({})
  const [isOpen, setIsOpen] = useState(false)
  const [removed, setRemoved] = useState<{ key: ProductKey; quantity: number } | null>(null)
  const [holidayActive, setHolidayActive] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [hydrated, setHydrated] = useState(false)
  const panelRef = useRef<HTMLElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, unknown>
        const valid = Object.fromEntries(Object.entries(parsed).filter(([key, value]) => products.some((product) => product.key === key) && Number.isInteger(value) && Number(value) >= 1 && Number(value) <= 10)) as Partial<Record<ProductKey, number>>
        setQuantities(valid)
      }
    } catch { setQuantities({}) }
    setHydrated(true)
  }, [products])

  useEffect(() => {
    if (!hydrated) return
    if (Object.keys(quantities).length === 0) window.localStorage.removeItem(STORAGE_KEY)
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities))
  }, [quantities, hydrated])

  useEffect(() => {
    if (!removed) return
    const timeout = window.setTimeout(() => setRemoved(null), 5_000)
    return () => window.clearTimeout(timeout)
  }, [removed])

  useEffect(() => {
    const update = () => setHolidayActive(isHolidayActive())
    update()
    const timer = window.setInterval(update, 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const open = useCallback(() => {
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setIsOpen(true)
  }, [])
  const close = useCallback(() => {
    setIsOpen(false)
    window.setTimeout(() => returnFocusRef.current?.focus(), 0)
  }, [])
  const setQuantity = useCallback((key: ProductKey, quantity: number) => {
    setQuantities((current) => {
      const next = { ...current }
      if (quantity < 1) delete next[key]
      else next[key] = Math.min(10, quantity)
      return next
    })
  }, [])
  const add = useCallback((key: ProductKey, quantity = 1) => {
    setQuantities((current) => ({ ...current, [key]: Math.min(10, (current[key] ?? 0) + quantity) }))
    open()
  }, [open])
  const clear = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY)
    setQuantities({})
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const panel = panelRef.current
    const focusable = () => panel?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
    focusable()?.[0]?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); close(); return }
      if (event.key === "Tab") {
        const elements = focusable()
        if (!elements?.length) return
        const first = elements[0]
        const last = elements[elements.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKeyDown) }
  }, [isOpen, close])

  const selected = products.filter((product) => (quantities[product.key] ?? 0) > 0)
  const count = Object.values(quantities).reduce((sum, quantity) => sum + (quantity ?? 0), 0)
  const subtotal = selected.reduce((sum, product) => sum + (product.priceInCents ?? 0) * (quantities[product.key] ?? 0), 0)
  const subtotalAvailable = selected.every((product) => product.priceInCents != null)
  const canvasSuggestions = products.filter((product) => product.category === "canvas" && !quantities[product.key])
  const checkout = () => {
    if (!selected.length || checkoutLoading) return
    setCheckoutLoading(true)
    const query = new URLSearchParams(Object.entries(quantities).filter(([, quantity]) => quantity).map(([key, quantity]) => [key, String(quantity)]))
    router.push(`/checkout?${query.toString()}`)
  }
  const value = useMemo(() => ({ quantities, count, open, add, setQuantity, clear }), [quantities, count, open, add, setQuantity, clear])

  return <CartContext.Provider value={value}>
    {children}
    {isOpen && <div className="fixed inset-0 z-[70]" role="presentation">
      <button type="button" aria-label="Close bag" onClick={close} className="absolute inset-0 size-full cursor-default bg-black/40" />
      <aside ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="bag-title" className="absolute inset-y-0 right-0 flex w-full flex-col bg-[#F7F0E8] shadow-2xl shadow-black/20 sm:max-w-[560px]">
        <header className="flex shrink-0 items-center justify-between border-b border-border px-6 py-5">
          <h2 id="bag-title" className="font-serif text-2xl">Your bag ({count})</h2>
          <button type="button" aria-label="Close bag" onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-secondary"><X aria-hidden="true" className="size-5" /></button>
        </header>
        {selected.length === 0 ? <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center"><p className="font-serif text-2xl">Your bag is empty.</p>{removed && <p role="status" className="text-sm text-muted-foreground">Removed. <button type="button" onClick={() => { setQuantity(removed.key, removed.quantity); setRemoved(null) }} className="underline underline-offset-2">Undo</button></p>}<Link onClick={close} href="/shop" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">Shop needlepoint kits</Link></div> : <>
          <div className="min-h-0 flex-1 overflow-y-auto px-6">
            <ul className="divide-y divide-border">{selected.map((product) => {
              const quantity = quantities[product.key] ?? 0
              return <li key={product.key} className="flex gap-3 py-5">
                <Image src={product.image} alt={displayName(product.name)} width={72} height={72} className="size-[72px] shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="font-serif text-base leading-tight">{displayName(product.name)}</h3><p className="mt-1 text-xs text-muted-foreground">{product.category === "kit" ? "Starter Kit" : "Canvas only"}</p></div><span className="shrink-0 text-sm">{product.priceInCents == null ? "Price unavailable" : currency(product.priceInCents)}</span></div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center rounded-full border border-border bg-white/60">
                      <button type="button" onClick={() => setQuantity(product.key, Math.max(1, quantity - 1))} aria-label="Decrease quantity" className="grid size-11 place-items-center rounded-full hover:bg-secondary"><Minus aria-hidden="true" className="size-4" /></button>
                      <span aria-live="polite" className="min-w-8 text-center text-sm">{quantity}</span>
                      <button type="button" onClick={() => setQuantity(product.key, Math.min(10, quantity + 1))} disabled={quantity >= 10} aria-label="Increase quantity" className="grid size-11 place-items-center rounded-full hover:bg-secondary disabled:opacity-40"><Plus aria-hidden="true" className="size-4" /></button>
                    </div>
                    <span className="text-sm font-medium">{product.priceInCents == null ? "Unavailable" : currency(product.priceInCents * quantity)}</span>
                    <button type="button" onClick={() => { setRemoved({ key: product.key, quantity }); setQuantity(product.key, 0) }} className="min-h-11 px-2 text-xs text-muted-foreground underline underline-offset-2">Remove</button>
                  </div>
                </div>
              </li>
            })}</ul>
            {removed && <p role="status" className="py-3 text-sm text-muted-foreground">Removed. <button type="button" onClick={() => { setQuantity(removed.key, removed.quantity); setRemoved(null) }} className="underline underline-offset-2">Undo</button></p>}
            {!!canvasSuggestions.length && <section className="border-t border-border py-5"><h3 className="mb-3 font-serif text-lg">Add a canvas for $20</h3><ul className="flex flex-col gap-3">{canvasSuggestions.map((product) => <li key={product.key} className="flex items-center gap-3"><Image src={product.image} alt="" width={48} height={48} className="size-12 rounded-md object-cover" /><span className="min-w-0 flex-1 text-sm">{displayName(product.name)}</span><button type="button" onClick={() => add(product.key)} className="min-h-11 rounded-full px-3 text-sm font-medium text-primary hover:bg-secondary">+ Add</button></li>)}</ul></section>}
          </div>
          <footer className="shrink-0 border-t border-border bg-[#F7F0E8] px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
            <div className="flex items-center justify-between"><span className="font-medium">Subtotal</span><span className="font-serif text-xl">{subtotalAvailable ? currency(subtotal) : "Unavailable"}</span></div>
            <p className="mt-1 text-xs text-muted-foreground">Shipping and tax calculated at checkout</p>
            {holidayActive && <p className="mt-3 inline-flex rounded-full border border-accent bg-accent/30 px-3 py-1 text-xs text-accent-foreground">{HOLIDAY.message}</p>}
            <button type="button" disabled={checkoutLoading} onClick={checkout} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-70">{checkoutLoading && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}{checkoutLoading ? "Loading checkout" : "Checkout"}</button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">By checking out, you agree to our <Link onClick={close} className="underline underline-offset-2" href="/terms">Terms of Service</Link> and <Link onClick={close} className="underline underline-offset-2" href="/refund-policy">Refund &amp; Return Policy</Link>.</p>
            <button type="button" onClick={close} className="mt-2 min-h-11 w-full text-center text-sm text-muted-foreground hover:text-foreground">Keep shopping</button>
          </footer>
        </>}
      </aside>
    </div>}
  </CartContext.Provider>
}
