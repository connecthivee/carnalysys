import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { Button } from '../ui/Button'

export function AuthModals() {
  const { modalOpen, closeAuth, signIn, signUp } = useAuth()
  const [siEmail, setSiEmail] = useState('')
  const [suName, setSuName] = useState('')
  const [suEmail, setSuEmail] = useState('')
  const [suPassword, setSuPassword] = useState('')
  const [suConfirm, setSuConfirm] = useState('')
  const [message, setMessage] = useState('')

  const resetSignUp = () => {
    setSuPassword('')
    setSuConfirm('')
  }

  const handleClose = () => {
    setMessage('')
    setSiEmail('')
    resetSignUp()
    closeAuth()
  }

  const onSignIn = (e) => {
    e.preventDefault()
    const r = signIn(siEmail.trim())
    if (!r.ok) setMessage(r.message)
    else {
      setSiEmail('')
      setMessage('')
    }
  }

  const onSignUp = (e) => {
    e.preventDefault()
    const r = signUp(suName, suEmail, suPassword, suConfirm)
    if (!r.ok) setMessage(r.message)
    else {
      setSuName('')
      setSuEmail('')
      resetSignUp()
      setMessage('')
    }
  }

  return (
    <AnimatePresence>
      {modalOpen && (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] bg-ink/75 backdrop-blur-sm"
            aria-label="Close"
            onClick={handleClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="fixed left-1/2 top-1/2 z-[95] max-h-[min(92vh,880px)] w-[min(100%,920px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-fog/15 bg-graphite p-6 shadow-2xl clip-chamfer sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 id="auth-title" className="font-display text-2xl font-bold uppercase tracking-wide text-fog">
                  Account
                </h2>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-mist">
                  Sign in or create an account — same window
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-fog/15 text-fog"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {message && (
              <p className="mb-6 rounded border border-flare/40 bg-flare-muted px-3 py-2 text-sm text-fog">{message}</p>
            )}

            <div className="grid gap-10 md:grid-cols-2 md:gap-12">
              <section className="border-t border-fog/10 pt-6 md:border-t-0 md:border-r md:border-fog/10 md:pr-8 md:pt-0">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-hud">Sign in</h3>
                <form onSubmit={onSignIn} className="mt-4 space-y-4">
                  <div>
                    <label htmlFor="si-email" className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-hud">
                      Email
                    </label>
                    <input
                      id="si-email"
                      type="email"
                      autoComplete="email"
                      value={siEmail}
                      onChange={(e) => setSiEmail(e.target.value)}
                      className="w-full border border-fog/15 bg-ink/50 px-3 py-2.5 font-sans text-fog outline-none focus:border-accent/50"
                      placeholder="you@example.com"
                    />
                  </div>
                  <Button variant="primary" size="md" className="w-full" type="submit">
                    Sign in
                  </Button>
                </form>
              </section>

              <section className="border-t border-fog/10 pt-6 md:border-t-0 md:pt-0">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-hud">Sign up</h3>
                <form onSubmit={onSignUp} className="mt-4 space-y-4">
                  <div>
                    <label htmlFor="su-name" className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-hud">
                      Full name
                    </label>
                    <input
                      id="su-name"
                      type="text"
                      autoComplete="name"
                      value={suName}
                      onChange={(e) => setSuName(e.target.value)}
                      className="w-full border border-fog/15 bg-ink/50 px-3 py-2.5 font-sans text-fog outline-none focus:border-accent/50"
                      placeholder="Rahul Verma"
                    />
                  </div>
                  <div>
                    <label htmlFor="su-email" className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-hud">
                      Email
                    </label>
                    <input
                      id="su-email"
                      type="email"
                      autoComplete="email"
                      value={suEmail}
                      onChange={(e) => setSuEmail(e.target.value)}
                      className="w-full border border-fog/15 bg-ink/50 px-3 py-2.5 font-sans text-fog outline-none focus:border-accent/50"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="su-pass" className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-hud">
                      Password (min 6)
                    </label>
                    <input
                      id="su-pass"
                      type="password"
                      autoComplete="new-password"
                      value={suPassword}
                      onChange={(e) => setSuPassword(e.target.value)}
                      className="w-full border border-fog/15 bg-ink/50 px-3 py-2.5 font-sans text-fog outline-none focus:border-accent/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="su-confirm" className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-hud">
                      Confirm password
                    </label>
                    <input
                      id="su-confirm"
                      type="password"
                      autoComplete="new-password"
                      value={suConfirm}
                      onChange={(e) => setSuConfirm(e.target.value)}
                      className="w-full border border-fog/15 bg-ink/50 px-3 py-2.5 font-sans text-fog outline-none focus:border-accent/50"
                    />
                  </div>
                  <Button variant="secondary" size="md" className="w-full" type="submit">
                    Create account
                  </Button>
                </form>
              </section>
            </div>

            <p className="mt-8 border-t border-fog/10 pt-6 text-center text-[11px] text-mist">
              Demo only — no server; data stored in this browser.
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
