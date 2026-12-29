import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { useCart } from "../context/CartContext.jsx"
import { useWishlist } from "../context/WishlistContext.jsx"
import { useAuth } from "../context/AuthContext.jsx"

export default function Navbar() {
  const { cartCount } = useCart()
  const { wishlistCount } = useWishlist()
  const { user, isAdmin, logout } = useAuth()
  const [query, setQuery] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(query.trim() ? `/?search=${encodeURIComponent(query.trim())}` : "/")
  }

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-flipblue via-[#8B7CF6] to-flippink backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center gap-6">
        <Link to="/" className="flex flex-col leading-tight shrink-0 font-display">
          <span className="text-white font-extrabold text-2xl tracking-tight">
            Shop<span className="text-flipyellow">Kart</span>
          </span>
          <span className="text-[10px] text-white/80 -mt-1">
            ✨ Discover more, spend less
          </span>
        </Link>

        <form onSubmit={handleSearch} className="flex-1 relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for smartphones, brands and more"
            className="w-full rounded-full px-5 py-2.5 text-sm text-flipdark outline-none shadow-md focus:ring-2 focus:ring-flipyellow/70 transition"
          />
          <button
            type="submit"
            className="absolute right-1 top-1 h-[calc(100%-8px)] px-4 bg-flipdark text-white rounded-full hover:bg-black transition"
            aria-label="Search"
          >
            🔍
          </button>
        </form>

        <div className="flex items-center gap-5 shrink-0 text-white text-sm font-medium">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="bg-white text-flipblue px-5 py-1.5 rounded-full font-semibold shadow-sm hover:shadow-md transition"
              >
                {user.name} {isAdmin && <span className="text-xs">(Admin)</span>}
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white text-flipdark rounded-xl shadow-xl overflow-hidden">
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2.5 hover:bg-flipbg text-sm"
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setMenuOpen(false)
                      logout()
                    }}
                    className="w-full text-left px-4 py-2.5 hover:bg-flipbg text-sm"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-white text-flipblue px-8 py-1.5 rounded-full font-semibold shadow-sm hover:shadow-md transition"
            >
              Login
            </Link>
          )}

          <Link to="/wishlist" className="flex items-center gap-1.5 relative hover:scale-105 transition">
            <span className="text-xl">♡</span>
            <span className="hidden sm:inline">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-3 sm:right-auto sm:left-4 bg-flipyellow text-flipdark text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link to="/cart" className="flex items-center gap-1.5 relative hover:scale-105 transition">
            <span className="text-xl">🛒</span>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-flipyellow text-flipdark text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}