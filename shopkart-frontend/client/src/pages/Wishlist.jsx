import { Link } from "react-router-dom"
import { useWishlist } from "../context/WishlistContext.jsx"
import { useCart } from "../context/CartContext.jsx"

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-6xl mb-4">💜</p>
        <h2 className="text-xl font-medium text-flipdark mb-2">Your wishlist is empty!</h2>
        <p className="text-gray-500 mb-6">Save items you love by tapping the heart icon.</p>
        <Link
          to="/"
          className="bg-flipblue text-white font-semibold px-8 py-3 rounded-xl hover:opacity-90"
        >
          Explore Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-lg font-medium text-flipdark mb-4">
        My Wishlist ({items.length} {items.length === 1 ? "item" : "items"})
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item._id} className="bg-white rounded-2xl shadow-card p-4 flex gap-4">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl bg-flipbg" />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-flipdark">{item.name}</h4>
              <p className="font-bold mt-1">₹{item.price}</p>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => addToCart(item)}
                  className="bg-flipyellow text-white text-xs font-semibold px-3 py-1.5 rounded-full hover:opacity-90"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => removeFromWishlist(item._id)}
                  className="text-red-500 text-xs hover:underline px-2"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
