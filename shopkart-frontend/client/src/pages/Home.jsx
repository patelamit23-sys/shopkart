import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import api from "../api.js"
import ProductCard from "../components/ProductCard.jsx"
import CategoryFilter from "../components/CategoryFilter.jsx"
import BrandFilter from "../components/BrandFilter.jsx"

export default function Home() {
  const [searchParams] = useSearchParams()
  const searchTerm = searchParams.get("search") || ""
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedBrand, setSelectedBrand] = useState("All")
  const [sortBy, setSortBy] = useState("relevance")
  const [localSearch, setLocalSearch] = useState(searchTerm)

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLocalSearch(searchTerm)
  }, [searchTerm])

  useEffect(() => {
    setLoading(true)
    api
      .get("/products")
      .then((res) => {
        setProducts(res.data)
        setError(null)
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err)
        setError("Could not load products. Is the backend server running on port 5000?")
      })
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  )

  const smartphoneBrands = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(
          products.filter((p) => p.category === "Smartphones").map((p) => p.brand)
        )
      ),
    ],
    [products]
  )

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat)
    setSelectedBrand("All")
  }

  const filteredProducts = useMemo(() => {
    const result = products.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory
      const matchesBrand =
        selectedCategory !== "Smartphones" ||
        selectedBrand === "All" ||
        p.brand === selectedBrand
      const matchesSearch = p.name
        .toLowerCase()
        .includes(localSearch.toLowerCase())
      return matchesCategory && matchesBrand && matchesSearch
    })

    switch (sortBy) {
      case "price_low":
        return [...result].sort((a, b) => a.price - b.price)
      case "price_high":
        return [...result].sort((a, b) => b.price - a.price)
      case "rating":
        return [...result].sort((a, b) => b.rating - a.rating)
      default:
        return result
    }
  }, [products, selectedCategory, selectedBrand, localSearch, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="bg-gradient-to-br from-flipdark via-flipblue to-[#6D28D9] rounded-3xl mb-6 py-14 px-8 sm:px-12 text-white shadow-soft relative overflow-hidden border border-flipyellow/20">
        <div className="relative z-10 max-w-xl">
          <span className="inline-block bg-flipyellow text-flipdark text-xs font-bold px-3 py-1 rounded-full mb-3 tracking-wide">
            ✨ PREMIUM COLLECTION
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display">
            Big Savings Days
          </h1>
          <p className="text-sm sm:text-base text-white/80 mt-3">
            Up to 70% off on Smartphones, Electronics, Fashion & more
          </p>
          <button
            onClick={() => document.getElementById("product-grid")?.scrollIntoView({ behavior: "smooth" })}
            className="mt-6 bg-flipyellow text-flipdark font-semibold px-7 py-2.5 rounded-full hover:shadow-gold hover:scale-105 transition"
          >
            Shop Now
          </button>
        </div>
        <div className="absolute -right-10 -bottom-16 w-64 h-64 bg-flipyellow/10 rounded-full"></div>
        <div className="absolute right-24 -top-14 w-40 h-40 bg-white/5 rounded-full"></div>
        <div className="absolute right-52 bottom-4 w-20 h-20 bg-flipyellow/10 rounded-full"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { icon: "🚚", label: "Free Shipping", sub: "On orders above ₹499" },
          { icon: "🔒", label: "Secure Payment", sub: "100% protected" },
          { icon: "↩️", label: "Easy Returns", sub: "7-day return policy" },
          { icon: "🎧", label: "24/7 Support", sub: "Always here to help" },
        ].map((f) => (
          <div key={f.label} className="bg-white rounded-2xl shadow-card p-4 flex items-center gap-3">
            <span className="text-2xl">{f.icon}</span>
            <div>
              <p className="text-xs font-semibold text-flipdark">{f.label}</p>
              <p className="text-[11px] text-gray-500">{f.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="bg-white p-10 text-center rounded-xl shadow-card text-gray-500">
          Loading products...
        </div>
      ) : error ? (
        <div className="bg-white p-10 text-center rounded-xl shadow-card text-red-500">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={handleCategorySelect}
          />

          <div>
            {selectedCategory === "Smartphones" && (
              <BrandFilter
                brands={smartphoneBrands}
                selected={selectedBrand}
                onSelect={setSelectedBrand}
              />
            )}

            {localSearch && (
              <p className="text-sm text-gray-600 mb-3">
                Showing results for <span className="font-medium">"{localSearch}"</span>
              </p>
            )}

            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-gray-500">{filteredProducts.length} products</p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border rounded-full px-3 py-1.5 outline-none focus:border-flipblue bg-white"
              >
                <option value="relevance">Sort: Relevance</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Rating: High to Low</option>
              </select>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white p-10 text-center rounded-xl shadow-card text-gray-500">
                No products found. Try a different search or category.
              </div>
            ) : (
              <div id="product-grid" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
