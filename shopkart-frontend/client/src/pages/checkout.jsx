import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext.jsx"
import { useAuth } from "../context/AuthContext.jsx"
import api from "../api.js"

export default function Checkout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { items, cartTotal, clearCart } = useCart()
  const { user, isLoggedIn } = useAuth()

  const params = new URLSearchParams(location.search)
  const productId = params.get("product")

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

  const selectedProduct = productId
    ? items.find((item) => item._id === productId)
    : null

  const checkoutItems = selectedProduct
    ? [{ ...selectedProduct, qty: 1 }]
    : items

  const total = selectedProduct
    ? selectedProduct.price
    : cartTotal

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!isLoggedIn) {
      navigate("/login")
      return
    }

    if (checkoutItems.length === 0) {
      setError("Your cart is empty.")
      return
    }

    setLoading(true)
    setError("")

    try {
      const orderData = {
        items: checkoutItems.map((item) => ({
          product: item._id,
          name: item.name,
          price: item.price,
          quantity: item.qty,
          image: item.image,
        })),
        totalAmount: total,
        customer: form,
        paymentMethod: "Cash on Delivery",
      }

      const response = await api.post("/orders", orderData)

      if (!response.data) {
        throw new Error("Order could not be placed")
      }

      if (!productId) {
        clearCart()
      }

      alert("Order placed successfully!")

      navigate("/products")
    } catch (err) {
      console.error("Order error:", err)

      setError(
        err.response?.data?.message ||
          "Unable to place order. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-flipdark mb-6">
        Complete Your Order
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-card p-6"
        >
          <h2 className="text-lg font-semibold mb-5">
            Delivery Details
          </h2>

          {error && (
            <div className="bg-red-50 text-red-600 rounded-xl p-3 mb-5 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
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
                required
                pattern="[0-9]{10}"
                placeholder="10-digit mobile number"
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
                required
                rows={3}
                placeholder="House/Flat No., Street, Area"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
                placeholder="City"
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />

              <input
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                required
                placeholder="State"
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />

              <input
                type="text"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                required
                pattern="[0-9]{6}"
                placeholder="Pincode"
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-flipblue"
              />
            </div>
          </div>

          <div className="mt-6 border-t pt-5">
            <h2 className="font-semibold mb-3">
              Payment Method
            </h2>

            <div className="border-2 border-flipblue bg-flipbg rounded-xl p-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  checked
                  readOnly
                />

                <div>
                  <p className="font-semibold">
                    Cash on Delivery
                  </p>

                  <p className="text-xs text-gray-500">
                    Pay when your order is delivered
                  </p>
                </div>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-flipgreen text-white font-bold py-3 rounded-xl hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Placing Order..." : `PLACE ORDER • ₹${total}`}
          </button>
        </form>

        <div className="bg-white rounded-2xl shadow-card p-5 h-fit">
          <h2 className="font-semibold text-lg border-b pb-3 mb-4">
            Order Summary
          </h2>

          <div className="space-y-4">
            {checkoutItems.map((item) => (
              <div
                key={item._id}
                className="flex gap-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-contain rounded-lg border"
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

          <div className="border-t mt-5 pt-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>

            <div className="flex justify-between text-sm mb-2">
              <span>Delivery</span>
              <span className="text-flipgreen">
                FREE
              </span>
            </div>

            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}