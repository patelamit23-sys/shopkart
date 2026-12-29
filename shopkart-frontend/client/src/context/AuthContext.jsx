import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext(null)

const API_URL = "http://localhost:5000"

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem("shopkart_user")

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        localStorage.removeItem("shopkart_user")
        localStorage.removeItem("shopkart_token")
      }
    }

    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "Login failed")
    }

    localStorage.setItem("shopkart_token", data.token)
    localStorage.setItem("shopkart_user", JSON.stringify(data.user))

    setUser(data.user)

    return data.user
  }

  const register = async (name, email, password) => {
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "Registration failed")
    }

    localStorage.setItem("shopkart_token", data.token)
    localStorage.setItem("shopkart_user", JSON.stringify(data.user))

    setUser(data.user)

    return data.user
  }

  const logout = () => {
    localStorage.removeItem("shopkart_token")
    localStorage.removeItem("shopkart_user")
    setUser(null)
  }

  const value = {
    user,
    loading,
    isLoggedIn: !!user,
    isAdmin: user?.role === "admin",
    login,
    register,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

