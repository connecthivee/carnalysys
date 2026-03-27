import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/motion'
import { DotLottieWc } from '../ui/DotLottieWc'

const APP_LOTTIE_SRC =
  'https://lottie.host/0502c609-5764-4f66-8520-ac646d62b668/yVJsTgEETA.lottie'

export function CTABanner() {
  return (
    <div className="border-t border-steel/60 bg-slate">
      {/* App download */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-10">
        <img
          src="/images/engine.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
          decoding="async"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/20 via-ink to-ink"
          aria-hidden
        />
        <motion.div
          className="relative z-[1] mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <div className="flex justify-center lg:justify-start">
            <motion.div
              className="relative flex items-center justify-center p-4 sm:p-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden
            >
              <DotLottieWc src={APP_LOTTIE_SRC} width={300} height={300} className="max-w-[min(100vw-2rem,300px)]" />
            </motion.div>
          </div>
          <div>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-accent">Mobile first</p>
            <h2 className="mt-3 font-display text-3xl font-black uppercase leading-tight tracking-wide text-fog sm:text-4xl">
              Download CARNALYSYS app
            </h2>
            <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-mist">
              Track orders, book services, and get push alerts when your parts leave the warehouse.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex cursor-default items-center rounded-xl border border-steel/80 bg-ink px-5 py-3 font-sans text-sm font-semibold text-fog shadow-sm transition-[transform] hover:-translate-y-0.5">
                Get it on Google Play
              </span>
              <span className="inline-flex cursor-default items-center rounded-xl border border-steel/80 bg-ink px-5 py-3 font-sans text-sm font-semibold text-fog shadow-sm transition-[transform] hover:-translate-y-0.5">
                Download on App Store
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Seller CTA */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-10">
        <img
          src="/images/mirror.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
          decoding="async"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-hud via-[#0a2d52] to-[#061a33]"
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl" aria-hidden />

        <motion.div
          className="relative z-[1] mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <div>
            <h2 className="font-display text-3xl font-black uppercase leading-tight tracking-wide text-white sm:text-4xl">
              Become a seller at CARNALYSYS
            </h2>
            <ul className="mt-6 space-y-3 font-sans text-sm leading-relaxed text-white/85 sm:text-base">
              <li className="flex gap-2">
                <span className="text-accent">✓</span>
                Reach verified buyers across India with fitment-aware listings.
              </li>
              <li className="flex gap-2">
                <span className="text-accent">✓</span>
                Payouts on schedule with dispute tooling built in.
              </li>
              <li className="flex gap-2">
                <span className="text-accent">✓</span>
                Logistics integrations for predictable dispatch SLAs.
              </li>
            </ul>
            <button
              type="button"
              className="mt-8 rounded-xl bg-white px-8 py-3.5 font-sans text-sm font-bold uppercase tracking-wide text-hud shadow-lg transition-[transform,filter] hover:brightness-95 active:scale-[0.99]"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Register now
            </button>
          </div>
          <motion.div
            className="relative mx-auto flex h-56 w-full max-w-sm items-end justify-center rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md lg:h-64"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          >
            <div className="flex gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-24 w-20 rounded-lg border border-white/20 bg-gradient-to-t from-accent/40 to-white/10 shadow-lg"
                  style={{ transform: `translateY(${i * -6}px)` }}
                />
              ))}
            </div>
            <div className="absolute bottom-4 left-6 right-6 rounded-lg bg-hud/80 px-3 py-2 text-center font-sans text-xs font-semibold text-white/95">
              Seller dashboard · live
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
