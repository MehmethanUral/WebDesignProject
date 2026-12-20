import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'ayrac-cart'

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

/**
 * Sepet tarayıcıda (localStorage) tutulur; sayfa yenilense de kaybolmaz.
 * Sipariş verilince backend'e gönderilir ve sepet boşaltılır.
 * Her kalem: { id, title, author, genre, price, stock, imageUrl, quantity }
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // depolama kapalıysa sepet sadece bu oturumda kalır
    }
  }, [items])

  const addItem = (book, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === book.id)
      if (existing) {
        return prev.map((i) =>
          i.id === book.id ? { ...i, quantity: Math.min(i.quantity + quantity, book.stock) } : i)
      }
      return [...prev, { ...book, quantity: Math.min(quantity, book.stock) }]
    })
  }

  const updateQuantity = (id, quantity) => {
    setItems((prev) => prev.map((i) =>
      i.id === id ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) } : i))
  }

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const clear = () => setItems([])

  const value = useMemo(() => ({
    items,
    count: items.reduce((sum, i) => sum + i.quantity, 0),
    total: items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0),
    addItem,
    updateQuantity,
    removeItem,
    clear,
  }), [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
