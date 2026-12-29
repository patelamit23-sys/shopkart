import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext.jsx"
import { useAuth } from "../context/AuthContext.jsx"

const API_URL = "http://localhost:5000"

export default function CartCheckout() {
  const { items, cartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: user?.name || "",
    mobile: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (items.length === 0) {
      setError("Your cart is empty.")
      return
    }

    setLoading(true)

    try {
      const token = localStorage.getItem("shopkart_token")

      const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            product: item._id,
            name: item.name,
            price: item.price,
            qty: item.qty,
            image: item.image,
          })),
          totalAmount: cartTotal,
          shippingAddress: form,
          paymentMethod: "COD",
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order")
      }

      clearCart()

      alert("Order placed successfully!")

      navigate("/products")
    } catch (err) {
      console.error(err)
      setError(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-card p-10">
          <p className="text-5xl mb-4">🛒</p>

          <h2 className="text-xl font-bold text-flipdark">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2 mb-6">
            Add products to your cart before checkout.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="bg-flipblue text-white px-6 py-3 rounded-xl font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      <h1 className="text-2xl font-bold text-flipdark mb-6">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">

        <div className="bg-white rounded-2xl shadow-card p-6">

          <h2 className="text-lg font-bold mb-5">
            Delivery Details
          </h2>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Mobile Number
              </label>

              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                required
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Address
              </label>

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="House/Flat No., Street, Area"
                rows="3"
                required
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="City"
                required
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />

              <input
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="State"
                required
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />

              <input
                type="text"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="Pincode"
                pattern="[0-9]{6}"
                required
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />

            </div>

            <div className="border rounded-xl p-4 mt-6">

              <p className="font-semibold mb-2">
                Payment Method
              </p>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  checked
                  readOnly
                />

                <span>Cash on Delivery (COD)</span>
              </label>

              <p className="text-xs text-gray-500 mt-2">
                Pay when your order is delivered.
              </p>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-flipgreen text-white font-bold py-3 rounded-xl hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Placing Order..." : "PLACE ORDER"}
            </button>

          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-5 h-fit">

          <h2 className="font-bold text-lg mb-4">
            Order Summary
          </h2>

          <div className="space-y-3">

            {items.map((item) => (
              <div
                key={item._id}
                className="flex gap-3 border-b pb-3"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-contain rounded-lg"
                />

                <div className="flex-1">

                  <p className="text-sm font-medium line-clamp-2">
                    {item.name}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    Qty: {item.qty}
                  </p>

                  <p className="font-semibold mt-1">
                    ₹{item.price * item.qty}
                  </p>

                </div>

              </div>
            ))}

          </div>

          <div className="border-t mt-4 pt-4">

            <div className="flex justify-between text-sm mb-2">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>

            <div className="flex justify-between text-sm mb-2">
              <span>Delivery</span>
              <span className="text-flipgreen">FREE</span>
            </div>

            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}