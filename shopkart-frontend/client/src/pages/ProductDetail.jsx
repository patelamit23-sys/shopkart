import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import api from "../api.js"
import { useCart } from "../context/CartContext.jsx"
import { useAuth } from "../context/AuthContext.jsx"

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { isLoggedIn } = useAuth()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data)
      })
      .catch((err) => {
        console.error(err)
        setError("Product could not be loaded.")
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading product...
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="p-10 text-center text-red-500">
        {error || "Product not found"}
      </div>
    )
  }

  const handleBuyNow = () => {
    if (!isLoggedIn) {
      navigate("/login")
      return
    }

    navigate("/checkout", {
      state: {
        product: product,
      },
    })
  }

  const handleAddToCart = () => {
    addToCart(product)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      <Link
        to="/products"
        className="text-flipblue text-sm hover:underline"
      >
        ← Back to Products
      </Link>

      <div className="bg-white rounded-2xl shadow-card mt-5 p-6 grid md:grid-cols-2 gap-10">

        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[450px] max-w-full object-contain"
          />
        </div>

        <div>

          <p className="text-sm text-gray-500">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold text-flipdark mt-2">
            {product.name}
          </h1>

          {product.brand && (
            <p className="text-gray-500 mt-2">
              Brand: {product.brand}
            </p>
          )}

          <div className="mt-6">
            <span className="text-3xl font-bold text-flipdark">
              ₹{product.price}
            </span>

            {product.mrp && product.mrp > product.price && (
              <span className="ml-3 text-gray-400 line-through">
                ₹{product.mrp}
              </span>
            )}
          </div>

          <p className="mt-6 text-gray-600 leading-relaxed">
            {product.description ||
              "High-quality product available at Shopkart."}
          </p>

          <div className="flex gap-4 mt-8">

            <button
              onClick={handleAddToCart}
              className="flex-1 border-2 border-flipblue text-flipblue font-bold py-3 rounded-xl hover:bg-flipbg"
            >
              Add to Cart
            </button>

            <button
              onClick={handleBuyNow}
              className="flex-1 bg-flipblue text-white font-bold py-3 rounded-xl hover:opacity-90"
            >
              Buy Now
            </button>

          </div>

        </div>
      </div>
    </div>
  )
}