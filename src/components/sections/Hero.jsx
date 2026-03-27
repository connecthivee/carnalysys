import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { CAR_MODEL_OPTIONS } from '../../data/partsCatalog'
import { staggerContainer, staggerItem } from '../../lib/motion'
import { markHeroUserLeftHome, readHeroResumeAtEndOnMount } from '../../lib/heroSession'

function HeroBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -left-[8%] top-[8%] h-[min(55vw,280px)] w-[min(55vw,280px)] rounded-full bg-white/18 blur-2xl" />
      <div className="absolute -left-[4%] top-[18%] h-[min(45vw,220px)] w-[min(45vw,220px)] rounded-full bg-white/10 blur-xl" />
    </div>
  )
}

function SelectField({ label, value, onChange, children, id }) {
  return (
    <label htmlFor={id} className="block">
      <span className="sr-only">{label}</span>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full cursor-pointer appearance-none rounded-lg border border-[#d8dce3] bg-white py-3 pl-3 pr-10 font-sans text-sm outline-none transition-[border-color,box-shadow] focus:border-[#f15a24] focus:ring-2 focus:ring-[#f15a24]/25 ${value ? 'text-[#1a1d24]' : 'text-[#9aa0a8]'}`}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9aa0a8]"
          strokeWidth={2}
          aria-hidden
        />
      </div>
    </label>
  )
}

const YEAR_OPTS = ['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018']
const VARIANT_OPTS = ['Base', 'Mid', 'Top', 'Sport', 'Diesel', 'Petrol']
const HERO_SEQUENCE_TOTAL_FRAMES = 281
const HERO_REVEAL_START_FRAME = 266
/** Normalized scrub (0–1) where the search UI begins to fade in */
const REVEAL_START_SCRUB =
  (HERO_REVEAL_START_FRAME - 1) / (HERO_SEQUENCE_TOTAL_FRAMES - 1)
/**
 * When `scrollYProgress` crosses this, the image sequence is complete (last frame).
 * Remaining hero scroll keeps the final frame + full search card until the section un-sticks.
 */
const HERO_SEQUENCE_END_SCROLL_PROGRESS = 0.52

function framePath(frame) {
  return `/seq_img/img/ezgif-frame-${String(frame).padStart(3, '0')}.jpg`
}

/** Decoded frame indices — survives Hero unmount/remount until full page reload */
const heroDecodedFrames = new Set([1])
/** Starter + idle drain runs at most once per document load */
let heroSequencePrimeScheduled = false

function primeHeroFrame(frame) {
  if (heroDecodedFrames.has(frame)) return
  const img = new Image()
  img.decoding = 'async'
  img.src = framePath(frame)
  img
    .decode()
    .then(() => heroDecodedFrames.add(frame))
    .catch(() => {
      img.onload = () => heroDecodedFrames.add(frame)
      img.onerror = () => {}
    })
}

function getInitialHeroVisualState() {
  const resumeAtEnd = readHeroResumeAtEndOnMount()
  const last = HERO_SEQUENCE_TOTAL_FRAMES
  const lastPath = framePath(last)
  return {
    resumeAtEnd,
    heroFrame: resumeAtEnd ? last : 1,
    frameA: resumeAtEnd ? lastPath : framePath(1),
    frameB: resumeAtEnd ? lastPath : framePath(1),
    visibleFrame: resumeAtEnd ? last : 1,
  }
}

export function Hero() {
  const sectionRef = useRef(null)
  const navigate = useNavigate()
  const [boot] = useState(() => getInitialHeroVisualState())
  const resumeAtEnd = boot.resumeAtEnd

  const [plate, setPlate] = useState('')
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState('')
  const [variant, setVariant] = useState('')
  const [heroFrame, setHeroFrame] = useState(boot.heroFrame)
  const [frameA, setFrameA] = useState(boot.frameA)
  const [frameB, setFrameB] = useState(boot.frameB)
  const [showA, setShowA] = useState(true)
  const visibleFrameRef = useRef(boot.visibleFrame)
  const showARef = useRef(true)

  const brands = useMemo(() => {
    const set = new Set(
      CAR_MODEL_OPTIONS.filter((c) => c !== 'All vehicles').map((c) => c.split(/\s+/)[0]),
    )
    return [...set].sort()
  }, [])

  const models = useMemo(
    () => CAR_MODEL_OPTIONS.filter((c) => c !== 'All vehicles').sort(),
    [],
  )

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  // Sequence finishes at HERO_SEQUENCE_END_SCROLL_PROGRESS; after that, scrub stays at 1 (hold last frame + search).
  const scrub01 = useTransform(
    scrollYProgress,
    [0, HERO_SEQUENCE_END_SCROLL_PROGRESS],
    [0, 1],
    { clamp: true },
  )
  const frameProgress = useTransform(scrub01, (v) => {
    const frame = Math.round(v * (HERO_SEQUENCE_TOTAL_FRAMES - 1)) + 1
    return Math.max(1, Math.min(HERO_SEQUENCE_TOTAL_FRAMES, frame))
  })
  const contentOpacity = useTransform(scrub01, [REVEAL_START_SCRUB, 1], [0, 1], { clamp: true })
  const contentY = useTransform(scrub01, [REVEAL_START_SCRUB, 1], ['10%', '0%'], { clamp: true })

  useMotionValueEvent(frameProgress, 'change', (latest) => {
    if (resumeAtEnd) return
    const rounded = Math.round(latest)
    setHeroFrame((prev) => (prev === rounded ? prev : rounded))
  })

  useEffect(() => {
    if (resumeAtEnd) return
    let cancelled = false
    const target = heroFrame
    if (target === visibleFrameRef.current) return

    const loadDecoded = async (frame) => {
      if (heroDecodedFrames.has(frame)) return
      const img = new Image()
      img.decoding = 'async'
      img.src = framePath(frame)
      try {
        await img.decode()
      } catch {
        await new Promise((resolve) => {
          img.onload = resolve
          img.onerror = resolve
        })
      }
      heroDecodedFrames.add(frame)
    }

    ;(async () => {
      await loadDecoded(target)
      if (cancelled) return

      const nextSrc = framePath(target)
      const aVisible = showARef.current
      if (aVisible) setFrameB(nextSrc)
      else setFrameA(nextSrc)

      requestAnimationFrame(() => {
        if (cancelled) return
        showARef.current = !aVisible
        setShowA(!aVisible)
        visibleFrameRef.current = target
      })
    })()

    return () => {
      cancelled = true
    }
  }, [heroFrame, resumeAtEnd])

  useEffect(() => {
    if (heroSequencePrimeScheduled) return
    heroSequencePrimeScheduled = true

    ;[1, 2, 3, 4, 5, 8, 12].forEach(primeHeroFrame)

    const drain = () => {
      const BATCH = 28
      let n = 0
      for (let f = 1; f <= HERO_SEQUENCE_TOTAL_FRAMES && n < BATCH; f++) {
        if (heroDecodedFrames.has(f)) continue
        primeHeroFrame(f)
        n++
      }
      if (heroDecodedFrames.size < HERO_SEQUENCE_TOTAL_FRAMES) {
        const idle = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 55))
        idle(drain)
      }
    }
    const kick = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 80))
    kick(drain)
  }, [])

  useEffect(() => {
    if (resumeAtEnd) return
    const nearby = [heroFrame - 2, heroFrame - 1, heroFrame + 1, heroFrame + 2].filter(
      (f) => f >= 1 && f <= HERO_SEQUENCE_TOTAL_FRAMES,
    )
    const run = () => {
      nearby.forEach((frame) => {
        if (heroDecodedFrames.has(frame)) return
        const img = new Image()
        img.decoding = 'async'
        img.src = framePath(frame)
        img
          .decode()
          .then(() => heroDecodedFrames.add(frame))
          .catch(() => {
            img.onload = () => heroDecodedFrames.add(frame)
            img.onerror = () => {}
          })
      })
    }
    const useIdle = typeof window.requestIdleCallback === 'function'
    const id = useIdle ? window.requestIdleCallback(run) : window.setTimeout(run, 48)
    return () => {
      if (useIdle) window.cancelIdleCallback(id)
      else window.clearTimeout(id)
    }
  }, [heroFrame, resumeAtEnd])

  useLayoutEffect(() => {
    if (!resumeAtEnd) return
    window.scrollTo(0, 0)
  }, [resumeAtEnd])

  const vehicleSearch = (e) => {
    e.preventDefault()
    markHeroUserLeftHome()
    navigate('/catalog')
  }

  const plateSearch = (e) => {
    e.preventDefault()
    markHeroUserLeftHome()
    navigate('/catalog')
  }

  const gridMotionStyle = resumeAtEnd ? { opacity: 1, y: '0%' } : { y: contentY, opacity: contentOpacity }

  return (
    <section ref={sectionRef} className={resumeAtEnd ? 'relative' : 'relative h-[260vh]'}>
      <div className="sticky top-[var(--nav-h)] z-0 min-h-0 h-[72dvh] md:h-[76dvh] lg:h-[80dvh]">
        <div className="relative h-full min-h-0 overflow-hidden">
          <div className="absolute inset-0 -z-20 bg-[#0b1220]" aria-hidden />
          <img
            src={frameA}
            alt=""
            className={`absolute inset-0 -z-10 h-full w-full object-cover object-center will-change-[opacity] ${showA ? 'opacity-100' : 'opacity-0'}`}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            aria-hidden
          />
          <img
            src={frameB}
            alt=""
            className={`absolute inset-0 -z-10 h-full w-full object-cover object-center will-change-[opacity] ${showA ? 'opacity-0' : 'opacity-100'}`}
            loading="eager"
            decoding="async"
            aria-hidden
          />
          <div
            className="absolute inset-0 -z-[9] bg-[linear-gradient(95deg,rgba(8,13,24,0.46)_0%,rgba(8,13,24,0.34)_45%,rgba(8,13,24,0.22)_100%)]"
            aria-hidden
          />
          <HeroBlobs />

          <motion.div
            className="relative z-[1] mx-auto grid max-w-6xl gap-10 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-start lg:gap-14 lg:px-10"
            style={gridMotionStyle}
          >
        {/* Search card */}
        <motion.div
          initial={resumeAtEnd ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: resumeAtEnd ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 w-full max-w-[440px] lg:order-1"
        >
          <div className="rounded-2xl bg-white p-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.22)] sm:p-8">
            {/* Search by vehicle */}
            <h2 className="text-center font-display text-lg font-extrabold uppercase tracking-wide sm:text-xl">
              <span className="text-[#f15a24]">Search</span>
              <span className="text-[#1a1d24]"> by vehicle</span>
            </h2>

            <form onSubmit={vehicleSearch} className="mt-6">
              <div className="grid grid-cols-2 gap-3">
                <SelectField label="Car brand" id="hero-brand" value={brand} onChange={setBrand}>
                  <option value="" disabled hidden>
                    Select Car Brand
                  </option>
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </SelectField>
                <SelectField label="Car model" id="hero-model" value={model} onChange={setModel}>
                  <option value="" disabled hidden>
                    Select Car Model
                  </option>
                  {models.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </SelectField>
                <SelectField label="Year" id="hero-year" value={year} onChange={setYear}>
                  <option value="" disabled hidden>
                    Select Year
                  </option>
                  {YEAR_OPTS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </SelectField>
                <SelectField label="Variant" id="hero-variant" value={variant} onChange={setVariant}>
                  <option value="" disabled hidden>
                    Select Variant
                  </option>
                  {VARIANT_OPTS.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </SelectField>
              </div>
              <button
                type="submit"
                className="mt-5 w-full rounded-lg bg-[#f15a24] py-3.5 text-center font-sans text-sm font-bold uppercase tracking-wide text-white shadow-md transition-[filter,transform] hover:brightness-95 active:scale-[0.99]"
              >
                Search
              </button>
            </form>

            {/* Search by number plate */}
            <div className="mt-8 border-t border-[#e8eaef] pt-8">
              <h3 className="text-center font-display text-sm font-extrabold uppercase tracking-wide text-[#1a1d24] sm:text-base">
                Search by number plate
              </h3>
              <form onSubmit={plateSearch} className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                <div className="flex min-w-0 flex-1 overflow-hidden rounded-lg border border-[#d8dce3] bg-white shadow-sm">
                  <div
                    className="flex shrink-0 flex-col items-center justify-center gap-0.5 bg-[#003366] px-2.5 py-2 text-center"
                    aria-hidden
                  >
                    <svg viewBox="0 0 24 16" className="h-2.5 w-4 text-white/90" fill="currentColor">
                      <circle cx="6" cy="8" r="2" />
                      <circle cx="12" cy="8" r="2" />
                      <circle cx="18" cy="8" r="2" />
                    </svg>
                    <span className="font-sans text-[10px] font-bold leading-none tracking-wide text-white">IND</span>
                  </div>
                  <input
                    value={plate}
                    onChange={(e) => setPlate(e.target.value.toUpperCase())}
                    placeholder="MH01XY0001"
                    className="min-w-0 flex-1 border-0 bg-transparent px-3 py-3 font-sans text-sm uppercase tracking-wider text-[#1a1d24] outline-none placeholder:text-[#9aa0a8] placeholder:normal-case"
                    autoComplete="off"
                    aria-label="Vehicle registration number"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-[#f15a24] px-8 py-3 font-sans text-sm font-bold uppercase tracking-wide text-white shadow-md transition-[filter,transform] hover:brightness-95 active:scale-[0.99] sm:self-auto"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </motion.div>

        {/* Right promo */}
        <div className="order-1 flex flex-col lg:order-2 lg:pt-4">
          <motion.div
            variants={staggerContainer}
            initial={resumeAtEnd ? 'visible' : 'hidden'}
            animate="visible"
            className="w-full"
          >
            <motion.div variants={staggerItem} className="flex items-start gap-3 sm:gap-4">
              <span
                className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#22c55e] shadow-lg sm:h-14 sm:w-14"
                aria-hidden
              >
                <svg viewBox="0 0 24 24" className="h-7 w-7 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="font-display text-[clamp(1.75rem,5vw,2.75rem)] font-black uppercase leading-[1.08] tracking-tight text-white drop-shadow-sm">
                  Assured delivery
                </p>
                <p className="mt-2 font-sans text-lg font-bold text-white sm:text-xl">
                  Guaranteed on-time delivery
                </p>
                <p className="mt-3 max-w-md font-sans text-sm font-medium leading-relaxed text-white/95 sm:text-base">
                  Delivered late? Get <span className="font-bold">DOUBLE</span> your shipping cost
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="relative mt-8 max-w-lg overflow-hidden rounded-l-2xl bg-gradient-to-r from-[#003366] via-[#044a8f] to-[#0a5fb8] py-4 pl-4 pr-10 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.35)] sm:pl-5 sm:pr-14"
            >
              <div
                className="absolute -right-0 top-0 h-full w-10 skew-x-[12deg] bg-[#0a5fb8]/90"
                aria-hidden
              />
              <ul className="relative space-y-3 font-sans text-sm font-semibold leading-snug text-white sm:text-[0.95rem]">
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-white/95 text-[#22c55e] shadow-sm">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>2X Cashback Guaranteed</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-white/95 text-[#22c55e] shadow-sm">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>
                    Shop confidently with CARNALYSYS. Your time and trust are our top priority.
                  </span>
                </li>
              </ul>
            </motion.div>

            <motion.p
              variants={staggerItem}
              className="mt-6 max-w-lg font-sans text-xs leading-relaxed text-white/80"
            >
              *Terms and conditions apply. Valid for eligible orders only.
            </motion.p>
          </motion.div>

          <motion.div
            className="mt-8 lg:mt-10"
            initial={{ opacity: resumeAtEnd ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={resumeAtEnd ? { duration: 0 } : { delay: 0.75 }}
          >
            <Link
              to="/#parts"
              className="font-sans text-sm font-semibold text-white/95 underline-offset-4 transition-colors hover:text-white"
            >
              Browse featured parts →
            </Link>
          </motion.div>
        </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
