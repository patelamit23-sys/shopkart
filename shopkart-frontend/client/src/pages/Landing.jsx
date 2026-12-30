import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext.jsx"

export default function Landing() {
  const { isLoggedIn } = useAuth()

  return (
    <div className="min-h-screen bg-flipbg">

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-flipdark via-flipblue to-[#6D28D9] rounded-3xl p-10 md:p-16 text-white shadow-lg">

          <div className="max-w-2xl">

            <span className="inline-block bg-flipyellow text-flipdark px-4 py-1 rounded-full text-sm font-bold mb-5">
              ✨ WELCOME TO SHOPKART
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold">
              Discover More,
              <br />
              <span className="text-flipyellow">
                Spend Less.
              </span>
            </h1>

            <p className="mt-5 text-white/80 text-lg">
              Shop smartphones, electronics, fashion, home essentials,
              books and more at great prices.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">

              <Link
                to={isLoggedIn ? "/products" : "/login"}
                className="bg-flipyellow text-flipdark font-bold px-7 py-3 rounded-full hover:scale-105 transition"
              >
                {isLoggedIn ? "Start Shopping" : "Login & Start Shopping"}
              </Link>

              {!isLoggedIn && (
                <Link
                  to="/register"
                  className="border border-white text-white font-semibold px-7 py-3 rounded-full hover:bg-white hover:text-flipdark transition"
                >
                  Create Account
                </Link>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-7xl mx-auto px-4 py-10">

        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-3xl font-bold text-flipdark">
            Why Shopkart?
          </h2>

          <p className="mt-4 text-gray-600">
            Shopkart is a modern MERN-stack e-commerce platform designed
            to provide a simple, secure and convenient online shopping
            experience.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

          {[
            ["🛍️", "Wide Selection", "Products across multiple categories"],
            ["💰", "Great Prices", "Affordable products and offers"],
            ["🔒", "Secure Shopping", "Protected user authentication"],
            ["🚚", "Easy Delivery", "Convenient Cash on Delivery"],
          ].map(([icon, title, text]) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 shadow-card text-center"
            >
              <div className="text-4xl">{icon}</div>
              <h3 className="font-bold mt-4 text-flipdark">
                {title}
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                {text}
              </p>
            </div>
          ))}

        </div>
      </section>

    </div>
  )
}