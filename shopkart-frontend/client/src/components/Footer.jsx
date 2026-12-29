import { useState } from "react"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer className="bg-flipdark text-white/80 mt-10 border-t-2 border-flipyellow/30">
      {/* Newsletter */}
      <div className="max-w-7xl mx-auto px-4 py-8 border-b border-white/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white font-semibold font-display text-lg">
              Join the <span className="text-flipyellow">ShopKart</span> Insider list
            </h3>
            <p className="text-white/50 text-xs mt-1">
              Get early access to premium deals and new arrivals.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="px-4 py-2.5 rounded-full text-sm text-flipdark outline-none flex-1 sm:w-64"
            />
            <button
              type="submit"
              className="bg-flipyellow text-flipdark font-semibold px-6 py-2.5 rounded-full hover:shadow-gold transition whitespace-nowrap"
            >
              {subscribed ? "Subscribed ✓" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
        <div>
          <h4 className="text-white font-semibold mb-2 font-display">
            Shop<span className="text-flipyellow">Kart</span>
          </h4>
          <p className="text-white/50 text-xs leading-relaxed">
            A premium demo e-commerce catalog built with the MERN stack.
          </p>
          <div className="flex gap-3 mt-3 text-lg">
            <span>📘</span>
            <span>📷</span>
            <span>🐦</span>
          </div>
        </div>
        <div>
          <h4 className="text-flipyellow font-semibold mb-2 text-xs uppercase tracking-wide">Shop</h4>
          <ul className="space-y-1.5 text-white/50 text-xs">
            <li>Smartphones</li>
            <li>Electronics</li>
            <li>Fashion</li>
            <li>Home & Kitchen</li>
          </ul>
        </div>
        <div>
          <h4 className="text-flipyellow font-semibold mb-2 text-xs uppercase tracking-wide">Account</h4>
          <ul className="space-y-1.5 text-white/50 text-xs">
            <li>My Cart</li>
            <li>My Wishlist</li>
            <li>Admin Panel</li>
          </ul>
        </div>
        <div>
          <h4 className="text-flipyellow font-semibold mb-2 text-xs uppercase tracking-wide">About</h4>
          <ul className="space-y-1.5 text-white/50 text-xs">
            <li>Built with React + Tailwind</li>
            <li>Backend: Node, Express, MongoDB</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 text-center text-xs text-white/40 py-3">
        © 2026 ShopKart — demo project
      </div>
    </footer>
  )
}
