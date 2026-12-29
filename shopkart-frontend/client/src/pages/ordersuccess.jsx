import { useLocation, useNavigate } from "react-router-dom"

export default function OrderSuccess() {
  const { state } = useLocation()
  const navigate = useNavigate()

  const order = state?.order

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">

      <div className="bg-white rounded-2xl shadow-card p-8 text-center">

        <div className="text-6xl mb-4">
          ✅
        </div>

        <h1 className="text-2xl font-bold text-green-600">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-500 mt-2">
          Thank you for shopping with ShopKart.
        </p>

        {order && (
          <div className="bg-gray-50 rounded-xl p-5 mt-6 text-left">

            <p>
              <strong>Product:</strong>{" "}
              {order.productName}
            </p>

            <p className="mt-2">
              <strong>Total:</strong>{" "}
              ₹{order.totalAmount}
            </p>

            <p className="mt-2">
              <strong>Payment:</strong>{" "}
              Cash on Delivery
            </p>

            <p className="mt-2">
              <strong>Status:</strong>{" "}
              {order.status}
            </p>

          </div>
        )}

        <button
          onClick={() => navigate("/products")}
          className="mt-6 bg-flipblue text-white px-6 py-3 rounded-xl font-semibold"
        >
          Continue Shopping
        </button>

      </div>

    </div>
  )
}