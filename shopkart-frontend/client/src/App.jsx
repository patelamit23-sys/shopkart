import { Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"

import Landing from "./pages/Landing.jsx"
import Home from "./pages/Home.jsx"
import ProductDetail from "./pages/ProductDetail.jsx"
import Cart from "./pages/Cart.jsx"
import Wishlist from "./pages/Wishlist.jsx"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import Checkout from "./pages/Checkout.jsx"
import AdminPanel from "./pages/AdminPanel.jsx"

import ProtectedRoute from "./components/ProtectedRoute.jsx"

export default function App() {
  return (
    <div className="min-h-screen bg-flipbg flex flex-col">

      <Navbar />

      <main className="flex-1">
        <Routes>

          {/* Public Landing Page */}
          <Route
            path="/"
            element={<Landing />}
          />

          {/* Authentication */}
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* Protected Shopping Pages */}
          <Route
            path="/products"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/product/:id"
            element={
              <ProtectedRoute>
                <ProductDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            }
          />

          {/* Checkout */}
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          {/* Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminPanel />
              </ProtectedRoute>
            }
          />

        </Routes>
      </main>

      <Footer />

    </div>
  )
}