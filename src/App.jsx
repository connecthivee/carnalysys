import { useEffect, useLayoutEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { markHeroUserLeftHome } from './lib/heroSession'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Noise } from './components/ui/Noise'
import { CartDrawer } from './components/cart/CartDrawer'
import { AuthModals } from './components/auth/AuthModals'
import { HomePage } from './pages/HomePage'
import { CarsListPage } from './pages/CarsListPage'
import { PartsCatalogPage } from './pages/PartsCatalogPage'

function AppShell({ children }) {
  return (
    <div className="relative min-h-svh bg-ink text-fog antialiased [--nav-h:4.25rem] md:[--nav-h:4.75rem]">
      <Noise />
      <Navbar />
      <main className="relative z-[1]">{children}</main>
      <Footer />
      <CartDrawer />
      <AuthModals />
    </div>
  )
}

function SyncHeroReturnSession() {
  const location = useLocation()
  const prevPath = useRef(location.pathname)
  useLayoutEffect(() => {
    if (prevPath.current === '/' && location.pathname !== '/') {
      markHeroUserLeftHome()
    }
    prevPath.current = location.pathname
  }, [location.pathname])

  // Full navigation away from Home (e.g. form using location.assign) never hits the router effect.
  useEffect(() => {
    const onBeforeUnload = () => {
      const p = window.location.pathname
      if (p === '/' || p === '') {
        markHeroUserLeftHome()
      }
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [])

  return null
}

export default function App() {
  return (
    <>
      <SyncHeroReturnSession />
    <Routes>
      <Route path="/catalog" element={<AppShell><PartsCatalogPage /></AppShell>} />
      <Route path="/cars" element={<AppShell><CarsListPage /></AppShell>} />
      <Route path="/" element={<AppShell><HomePage /></AppShell>} />
    </Routes>
    </>
  )
}
