import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'
import {
  CAR_MODEL_OPTIONS,
  PARTS_CATALOG,
  PART_CATEGORY_OPTIONS,
  formatInr,
  getPartImage,
} from '../data/partsCatalog'
import { useCart } from '../context/useCart'
import { SafeImg } from '../components/ui/SafeImg'
import { Button } from '../components/ui/Button'
import { CartQtyStepperOrAdd } from '../components/cart/CartQtyStepper'

export function PartsCatalogPage() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 9

  useEffect(() => {
    const q = searchParams.get('q')
    if (q != null) setQuery(q)
  }, [searchParams])
  const [carFilter, setCarFilter] = useState('All vehicles')
  const [category, setCategory] = useState('All categories')
  const { lineItems, itemCount, subtotal, openCart } = useCart()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PARTS_CATALOG.filter((p) => {
      if (category !== 'All categories' && p.category !== category) return false
      const matchesCar =
        carFilter === 'All vehicles' ||
        p.compatibleCars.includes('All vehicles') ||
        p.compatibleCars.includes(carFilter)
      if (!matchesCar) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.compatibleCars.some((c) => c.toLowerCase().includes(q))
      )
    })
  }, [query, carFilter, category])

  useEffect(() => {
    setPage(1)
  }, [query, carFilter, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pagedParts = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  return (
    <div className="relative min-h-svh overflow-hidden bg-slate pt-[calc(var(--nav-h)+1rem)] pb-16">
      <img
        src="/images/engine.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        loading="lazy"
        decoding="async"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-slate/75" aria-hidden />
      <div className="relative z-[1] mx-auto flex max-w-[1680px] flex-col gap-8 px-4 lg:flex-row lg:gap-6 lg:px-6 xl:px-10">
        {/* Filters — apply on change, no submit */}
        <aside className="w-full shrink-0 space-y-6 lg:sticky lg:top-[calc(var(--nav-h)+1rem)] lg:w-64 lg:self-start xl:w-72">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-hud transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            Back to home
          </Link>

          <div className="ad-store-card rounded-2xl border border-[#d8dce3] bg-white/95 p-5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] backdrop-blur-sm">
            <h2 className="font-display text-lg font-bold uppercase tracking-wide text-fog">Filters</h2>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-mist">Updates instantly</p>

            <div className="relative mt-5">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mist"
                strokeWidth={1.5}
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SKU, name…"
                className="w-full rounded-xl border border-[#d8dce3] bg-white py-3 pl-10 pr-3 font-sans text-sm text-[#1a1d24] outline-none transition-[border-color,box-shadow] placeholder:text-[#9aa0a8] focus:border-[#f15a24] focus:ring-2 focus:ring-[#f15a24]/20"
                aria-label="Search catalog"
              />
            </div>

            <div className="mt-5">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-hud">Category</p>
              <div className="flex max-h-48 flex-col gap-1 overflow-y-auto pr-1">
                {PART_CATEGORY_OPTIONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={`rounded-xl border px-3 py-2.5 text-left font-mono text-[11px] uppercase tracking-wide transition-[border-color,background-color,color] ${
                      category === c
                        ? 'border-[#f15a24]/40 bg-[#fff3ee] text-[#f15a24]'
                        : 'border-[#d8dce3] bg-white text-[#5c6370] hover:border-[#f15a24]/25 hover:text-[#1a1d24]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="cat-vehicle" className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-hud">
                Vehicle fitment
              </label>
              <select
                id="cat-vehicle"
                value={carFilter}
                onChange={(e) => setCarFilter(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#d8dce3] bg-white py-3 pl-3 pr-8 font-mono text-xs text-[#1a1d24] outline-none transition-[border-color,box-shadow] focus:border-[#f15a24] focus:ring-2 focus:ring-[#f15a24]/20"
              >
                {CAR_MODEL_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div className="min-w-0 flex-1">
          <header className="mb-6 rounded-2xl border border-steel/70 bg-ink/80 p-5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.22)] backdrop-blur-sm">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-hud">Marketplace</p>
            <h1 className="mt-2 font-display text-3xl font-black uppercase tracking-wide text-fog sm:text-4xl">
              All parts
            </h1>
            <p className="mt-3 font-sans text-sm text-mist">
              <span className="text-accent">{filtered.length}</span> SKUs match your filters
            </p>
          </header>

          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3">
            {pagedParts.map((part) => (
              <CatalogPartRow key={part.id} part={part} img={getPartImage(part.imageKey)} />
            ))}
          </ul>

          {filtered.length > PAGE_SIZE && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="rounded-lg border border-steel/70 bg-ink/90 px-3 py-2 font-sans text-xs font-semibold uppercase tracking-wide text-fog transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`min-w-9 rounded-lg border px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                    safePage === n
                      ? 'border-accent/50 bg-accent-muted text-accent'
                      : 'border-steel/70 bg-ink/90 text-fog hover:border-accent/40'
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="rounded-lg border border-steel/70 bg-ink/90 px-3 py-2 font-sans text-xs font-semibold uppercase tracking-wide text-fog transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}

          {filtered.length === 0 && (
            <p className="py-16 text-center font-sans text-mist">No parts match these filters.</p>
          )}
        </div>

        {/* Cart summary */}
        <aside className="w-full shrink-0 lg:sticky lg:top-[calc(var(--nav-h)+1rem)] lg:w-72 lg:self-start xl:w-80">
          <div className="ad-store-card rounded-2xl border border-steel/70 bg-ink/95 p-5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.25)] backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-fog">Cart</h2>
              {itemCount > 0 && (
                <span className="font-mono text-[10px] uppercase tracking-wider text-hud">{itemCount} pcs</span>
              )}
            </div>

            {lineItems.length === 0 ? (
              <p className="mt-4 font-sans text-sm text-mist">No parts yet — add from the grid.</p>
            ) : (
              <ul className="mt-4 max-h-[min(50vh,420px)] space-y-3 overflow-y-auto pr-1">
                {lineItems.map(({ part, qty, lineTotal }) => (
                  <li
                    key={part.id}
                    className="flex gap-3 border-b border-fog/10 pb-3 text-left last:border-0 last:pb-0"
                  >
                    <SafeImg
                      src={getPartImage(part.imageKey).src}
                      alt=""
                      fw={120}
                      fh={96}
                      className="h-14 w-16 shrink-0 object-cover"
                      width={96}
                      height={72}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 font-display text-[11px] font-bold uppercase leading-tight text-fog">
                        {part.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-mist">
                        ×{qty} · {formatInr(part.price)} ea.
                      </p>
                      <p className="font-mono text-xs font-semibold text-accent">{formatInr(lineTotal)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 border-t border-fog/10 pt-4">
              <div className="flex items-center justify-between font-mono text-sm">
                <span className="text-mist">Total</span>
                <span className="text-lg font-semibold text-accent">{formatInr(subtotal)}</span>
              </div>
              <Button
                variant="primary"
                size="md"
                className="mt-4 w-full"
                type="button"
                disabled={lineItems.length === 0}
                onClick={() => {
                  window.alert('Demo checkout — no payment is processed. Thanks for trying CARNALYSYS.')
                }}
              >
                Proceed to buy
              </Button>
              <Button variant="ghost" size="md" className="mt-2 w-full" type="button" onClick={openCart}>
                Open full cart
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

function CatalogPartRow({ part, img }) {
  const { getQty } = useCart()
  const inCart = getQty(part.id)
  const left = Math.max(0, part.totalStock - inCart)
  const canAdd = left > 0

  return (
    <li className="ad-store-card group overflow-hidden rounded-xl border border-steel/70 bg-ink/95 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.1)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(0,51,102,0.18)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate">
        <SafeImg
          src={img.src}
          alt={img.alt}
          fw={800}
          fh={600}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          width={700}
          height={525}
          loading="lazy"
        />
        <span className="part-card-category-pill absolute left-3 top-3 rounded-lg px-2 py-1 font-mono text-[10px] uppercase tracking-wider">
          {part.category}
        </span>
      </div>
      <div className="flex flex-col p-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-hud">{part.sku}</p>
        <p className="mt-1 font-display text-base font-bold uppercase leading-snug text-fog">{part.name}</p>
        <p className="mt-2 font-display text-xl font-black text-accent">{formatInr(part.price)}</p>

        <div className="mt-3 space-y-2 rounded-lg border border-steel/60 bg-slate/80 px-3 py-2">
          <div className="flex items-center justify-between gap-2 font-sans text-[11px] font-semibold uppercase tracking-wide text-mist">
            <span className="text-hud">In stock</span>
            <span className={`tabular-nums text-fog ${left === 0 ? 'text-flare' : ''}`}>
              {left}/{part.totalStock}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-steel/80">
            <div
              className={`h-full rounded-full transition-[width] duration-300 ${left === 0 ? 'bg-mist/50' : 'bg-accent'}`}
              style={{ width: `${part.totalStock ? Math.min(100, (left / part.totalStock) * 100) : 0}%` }}
            />
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-mist">
          <span className="font-semibold text-hud">Fits: </span>
          {part.compatibleCars.join(', ')}
        </p>

        <div className="mt-4 flex items-stretch gap-2">
          <div className="min-w-0 flex-1">
            <CartQtyStepperOrAdd partId={part.id} maxStock={part.totalStock} canAdd={canAdd} />
          </div>
        </div>
      </div>
    </li>
  )
}
