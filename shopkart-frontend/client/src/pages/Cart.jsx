import { Link, useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext.jsx"
import CartItem from "../components/CartItem.jsx"

export default function Cart() {
  const { items, cartTotal } = useCart()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">

        <p className="text-6xl mb-4">
          🛒
        </p>

        <h2 className="text-xl font-medium text-flipdark mb-2">
          Your cart is empty!
        </h2>

        <p className="text-gray-500 mb-6">
          Add items to it now.
        </p>

        <Link
          to="/products"
          className="bg-flipblue text-white font-semibold px-8 py-3 rounded-xl hover:opacity-90"
        >
          Shop Now
        </Link>

      </div>
    )
  }

  const handleCheckout = () => {
    navigate("/checkout")
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">

      <h1 className="text-lg font-medium text-flipdark mb-4">
        My Cart ({items.length}{" "}
        {items.length === 1 ? "item" : "items"})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">

        <div className="space-y-3">

          {items.map((item) => (
            <CartItem
              key={item._id}
              item={item}
            />
          ))}

        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 h-fit">

          <h3 className="font-medium text-gray-500 text-sm border-b pb-2 mb-3">
            PRICE DETAILS
          </h3>

          <div className="flex justify-between text-sm mb-2">
            <span>
              Price ({items.length} items)
            </span>

            <span>
              ₹{cartTotal}
            </span>
          </div>

          <div className="flex justify-between text-sm mb-2">
            <span>
              Delivery Charges
            </span>

            <span className="text-flipgreen">
              FREE
            </span>
          </div>

          <div className="border-t pt-2 flex justify-between font-semibold">
            <span>
              Total Amount
            </span>

            <span>
              ₹{cartTotal}
            </span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full mt-4 bg-flipgreen text-white font-semibold py-3 rounded-xl hover:opacity-90"
          >
            PLACE ORDER
          </button>

        </div>

      </div>

    </div>
  )
}