import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, LogOut, Menu, Moon, Search, ShoppingCart, Sun, User, X } from 'lucide-react'
import { useTheme } from '../../context/useTheme'
import { useCart } from '../../context/useCart'
import { useAuth } from '../../context/useAuth'

export function Navbar() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const { theme, toggleTheme } = useTheme()
  const { itemCount, openCart } = useCart()
  const { user, signOut, openAuth } = useAuth()

  const onSearch = (e) => {
    e.preventDefault()
    setOpen(false)
    navigate(q.trim() ? `/catalog?q=${encodeURIComponent(q.trim())}` : '/catalog')
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="nav-chrome fixed inset-x-0 top-0 z-50 border-b border-steel/60 bg-ink/95 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.08)] backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 lg:gap-6 lg:px-10">
        <Link to="/" className="group flex shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
          <img
            src="/logo-carnalysys.png"
            alt="CARNALYSYS"
            className="h-9 w-9 rounded-full border border-steel/70 object-cover sm:h-10 sm:w-10"
            loading="eager"
            decoding="async"
          />
          <span className="font-display text-xl font-black uppercase leading-none tracking-tight text-fog sm:text-2xl">
            CARNALYSYS
          </span>
        </Link>

        <form
          onSubmit={onSearch}
          className="relative mx-auto hidden min-w-0 max-w-xl flex-1 md:flex"
        >
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search parts, SKU, brand…"
            className="w-full rounded-full border border-steel/80 bg-slate py-2.5 pl-4 pr-14 font-sans text-sm text-fog outline-none transition-[border-color,box-shadow] placeholder:text-mist focus:border-accent focus:ring-2 focus:ring-accent/20"
            aria-label="Search catalog"
          />
          <button
            type="submit"
            className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-on-accent transition-[filter,transform] hover:brightness-95 active:scale-95"
            aria-label="Search"
          >
            <Search className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </form>

        <Link
          to="/cars"
          className="hidden shrink-0 font-sans text-xs font-semibold uppercase tracking-wide text-hud transition-colors hover:text-accent md:inline"
          onClick={() => setOpen(false)}
        >
          Buy cars
        </Link>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {user ? (
            <div className="hidden items-center gap-2 lg:flex">
              <span className="max-w-[120px] truncate font-sans text-xs font-medium text-mist">{user.name}</span>
              <button
                type="button"
                onClick={signOut}
                className="flex h-10 items-center gap-1 rounded-xl border border-steel/80 px-3 font-sans text-xs font-semibold text-mist transition-colors hover:border-accent/40 hover:text-accent"
              >
                <LogOut size={16} />
                Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => openAuth()}
              className="hidden h-10 items-center gap-1.5 rounded-xl border border-steel/80 px-3 font-sans text-xs font-semibold text-fog transition-colors hover:border-accent/40 md:flex"
              aria-label="Account"
            >
              <User size={18} strokeWidth={1.75} />
              <span className="hidden lg:inline">Account</span>
            </button>
          )}

          <button
            type="button"
            className="hidden h-10 w-10 items-center justify-center rounded-xl border border-steel/80 text-mist transition-colors hover:border-accent/40 hover:text-accent md:flex"
            aria-label="Wishlist"
          >
            <Heart size={20} strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={openCart}
            className="relative flex h-10 items-center gap-2 rounded-xl bg-accent px-3 font-sans text-xs font-bold uppercase tracking-wide text-on-accent shadow-md transition-[filter,transform] hover:brightness-95 active:scale-[0.98] sm:px-4"
            aria-label={`Cart${itemCount ? `, ${itemCount} items` : ''}`}
          >
            <ShoppingCart size={18} strokeWidth={1.75} />
            <span className="hidden sm:inline">Cart</span>
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-hud px-1 font-sans text-[10px] font-bold text-white">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-steel/80 text-mist transition-colors hover:border-accent/40 hover:text-accent"
            aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-steel/80 text-fog md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-steel/60 bg-ink md:hidden"
          >
            <form onSubmit={onSearch} className="flex gap-2 p-4">
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search parts…"
                className="min-w-0 flex-1 rounded-xl border border-steel/80 bg-slate px-3 py-2 font-sans text-sm text-fog outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="rounded-xl bg-accent px-4 font-sans text-sm font-bold text-on-accent"
              >
                Go
              </button>
            </form>
            <ul className="flex flex-col gap-1 border-t border-steel/50 px-4 pb-4">
              {!user && (
                <li>
                  <button
                    type="button"
                    className="w-full rounded-xl border border-steel/80 py-2.5 font-sans text-sm font-semibold text-fog"
                    onClick={() => {
                      openAuth()
                      setOpen(false)
                    }}
                  >
                    Sign in / Register
                  </button>
                </li>
              )}
              {user && (
                <li className="flex items-center justify-between py-2 font-sans text-sm text-mist">
                  <span>{user.name}</span>
                  <button type="button" className="text-accent" onClick={() => { signOut(); setOpen(false) }}>
                    Sign out
                  </button>
                </li>
              )}
              <li>
                <Link to="/cars" className="block py-2 font-sans text-sm font-semibold text-hud" onClick={() => setOpen(false)}>
                  Buy cars →
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="block py-2 font-sans text-sm font-semibold text-hud" onClick={() => setOpen(false)}>
                  Parts catalog →
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
