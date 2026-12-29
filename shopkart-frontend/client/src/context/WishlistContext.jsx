import { createContext, useContext, useState } from "react"

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([])

  const isWishlisted = (id) => items.some((i) => i._id === id)

  const toggleWishlist = (product) => {
    setItems((prev) =>
      prev.some((i) => i._id === product._id)
        ? prev.filter((i) => i._id !== product._id)
        : [...prev, product]
    )
  }

  const removeFromWishlist = (id) =>
    setItems((prev) => prev.filter((i) => i._id !== id))

  const value = {
    items,
    isWishlisted,
    toggleWishlist,
    removeFromWishlist,
    wishlistCount: items.length,
  }

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider")
  return ctx
}
