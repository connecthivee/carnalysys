import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context.js'
import { PARTS_CATALOG } from '../data/partsCatalog.js'

const STORAGE_KEY = 'autox-cart-v1'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed
  } catch {
    /* ignore */
  }
  return {}
}

export function CartProvider({ children }) {
  const [quantities, setQuantities] = useState(loadCart)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities))
  }, [quantities])

  const getQty = useCallback((partId) => quantities[partId] ?? 0, [quantities])

  const addToCart = useCallback((partId, amount = 1) => {
    const part = PARTS_CATALOG.find((p) => p.id === partId)
    if (!part) return
    setQuantities((prev) => {
      const cur = prev[partId] ?? 0
      const next = Math.min(cur + amount, part.totalStock)
      if (next <= 0) return prev
      return { ...prev, [partId]: next }
    })
  }, [])

  const setPartQty = useCallback((partId, qty) => {
    const part = PARTS_CATALOG.find((p) => p.id === partId)
    if (!part) return
    setQuantities((prev) => {
      if (qty <= 0) {
        const { [partId]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [partId]: Math.min(qty, part.totalStock) }
    })
  }, [])

  const removeFromCart = useCallback((partId) => {
    setQuantities((prev) => {
      const { [partId]: _, ...rest } = prev
      return rest
    })
  }, [])

  const clearCart = useCallback(() => setQuantities({}), [])

  const lineItems = useMemo(() => {
    return PARTS_CATALOG.filter((p) => (quantities[p.id] ?? 0) > 0).map((p) => ({
      part: p,
      qty: quantities[p.id],
      lineTotal: p.price * quantities[p.id],
    }))
  }, [quantities])

  const itemCount = useMemo(
    () => Object.values(quantities).reduce((a, b) => a + b, 0),
    [quantities],
  )

  const subtotal = useMemo(() => lineItems.reduce((s, l) => s + l.lineTotal, 0), [lineItems])

  const openCart = useCallback(() => setDrawerOpen(true), [])
  const closeCart = useCallback(() => setDrawerOpen(false), [])

  const value = useMemo(
    () => ({
      quantities,
      getQty,
      addToCart,
      setPartQty,
      removeFromCart,
      clearCart,
      lineItems,
      itemCount,
      subtotal,
      drawerOpen,
      openCart,
      closeCart,
    }),
    [
      quantities,
      getQty,
      addToCart,
      setPartQty,
      removeFromCart,
      clearCart,
      lineItems,
      itemCount,
      subtotal,
      drawerOpen,
      openCart,
      closeCart,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
