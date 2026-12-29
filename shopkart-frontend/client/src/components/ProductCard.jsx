import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext.jsx"
import { useWishlist } from "../context/WishlistContext.jsx"

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)
  const wishlisted = isWishlisted(product._id)

  return (
    <div className="group bg-white rounded-3xl shadow-card hover:shadow-soft hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col border border-flipyellow/0 hover:border-flipyellow/40">
      <div className="relative">
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-gradient-to-r from-flipyellow to-[#F4D160] text-flipdark text-[10px] font-bold px-3 py-1 rounded-full shadow-gold tracking-wide">
            {product.badge.toUpperCase()}
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault()
            toggleWishlist(product)
          }}
          className="absolute top-3 right-3 z-10 w-9 h-9 bg-white/95 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition text-lg"
          aria-label="Toggle wishlist"
        >
          <span className={wishlisted ? "text-flipyellow" : "text-gray-300"}>
            {wishlisted ? "♥" : "♡"}
          </span>
        </button>

        <Link to={`/product/${product._id}`}>
          <div className="h-48 overflow-hidden bg-flipbg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          {product.stock > 0 && product.stock <= 12 && (
            <span className="absolute bottom-2 left-2 bg-flipdark text-white text-[10px] font-semibold px-2.5 py-1 rounded-full shadow">
              Only {product.stock} left!
            </span>
          )}
        </Link>
      </div>

      <Link to={`/product/${product._id}`} className="flex-1 p-4 pt-3">
        {product.brand && (
          <span className="text-[11px] font-bold text-flipblue uppercase tracking-wider">
            {product.brand}
          </span>
        )}
        <h3 className="text-sm text-flipdark line-clamp-2 mb-1.5 font-semibold font-display leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-2">
          <span className="bg-flipgreen text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-0.5 font-medium">
            {product.rating} ★
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-flipdark text-lg">₹{product.price}</span>
          <span className="text-gray-400 text-sm line-through">₹{product.mrp}</span>
          <span className="text-flipgreen text-xs font-semibold">{discount}% off</span>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-gradient-to-r from-flipblue to-[#6D28D9] text-white font-semibold text-sm py-2.5 rounded-xl hover:shadow-soft hover:scale-[1.02] transition-all duration-200 border border-flipyellow/30"
        >
          ADD TO CART
        </button>
      </div>
    </div>
  )
}
