import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { CarDetailOverlay } from '../components/cars/CarDetailOverlay'
import { CarListingCard } from '../components/cars/CarListingCard'
import { CARS_CATALOG } from '../data/carsCatalog'

const FILTERS = [
  { value: 'all', label: 'All cars' },
  { value: 'first-hand', label: 'First hand' },
  { value: 'second-hand', label: '2nd hand' },
]

export function CarsListPage() {
  const [condition, setCondition] = useState('all')
  const [detailId, setDetailId] = useState(null)

  const filtered = useMemo(() => {
    if (condition === 'all') return CARS_CATALOG
    return CARS_CATALOG.filter((c) => c.condition === condition)
  }, [condition])

  return (
    <div className="relative min-h-svh min-w-0 overflow-x-clip bg-slate pt-[calc(var(--nav-h)+1rem)] pb-16">
      <img
        src="/images/mirror.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        loading="lazy"
        decoding="async"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-slate/75" aria-hidden />

      <div className="relative z-[1] mx-auto max-w-[1680px] px-4 lg:px-6 xl:px-10">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-hud transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          Back to home
        </Link>

        <header className="mb-10 rounded-2xl border border-steel/70 bg-ink/85 p-6 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.22)] backdrop-blur-sm sm:p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-hud">Vehicles for sale</p>
          <h1 className="mt-2 font-display text-3xl font-black uppercase tracking-wide text-fog sm:text-4xl">
            Buy cars
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-mist sm:text-base">
            Browse first-hand and pre-owned inventory. Open any card for full details and photos; use Enquiry to reach
            our team by email (demo).
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setCondition(f.value)}
                className={`rounded-xl border px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wide transition-[border-color,background-color,color] ${
                  condition === f.value
                    ? 'border-accent/50 bg-accent-muted text-accent'
                    : 'border-steel/70 bg-ink/90 text-fog hover:border-accent/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </header>

        {filtered.length === 0 ? (
          <p className="py-16 text-center font-sans text-mist">No cars match this filter.</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((car) => (
              <li key={car.id}>
                <CarListingCard car={car} onViewDetails={setDetailId} />
              </li>
            ))}
          </ul>
        )}

        <p className="mt-10 text-center font-mono text-[10px] uppercase tracking-wider text-mist">
          {filtered.length} listing{filtered.length === 1 ? '' : 's'} · Prices indicative (demo)
        </p>
      </div>

      <CarDetailOverlay carId={detailId} onClose={() => setDetailId(null)} />
    </div>
  )
}
