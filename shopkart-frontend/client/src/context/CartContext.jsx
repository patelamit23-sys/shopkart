import { createContext, useContext, useReducer, useMemo } from "react"

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload

      const existing = state.items.find(
        (item) => item._id === product._id
      )

      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item._id === product._id
              ? { ...item, qty: item.qty + 1 }
              : item
          ),
        }
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            ...product,
            qty: 1,
          },
        ],
      }
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        items: state.items.filter(
          (item) => item._id !== action.payload
        ),
      }

    case "UPDATE_QTY": {
      const { id, qty } = action.payload

      if (qty < 1) {
        return {
          ...state,
          items: state.items.filter(
            (item) => item._id !== id
          ),
        }
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item._id === id
            ? { ...item, qty }
            : item
        ),
      }
    }

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
      }

    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(
    cartReducer,
    {
      items: [],
    }
  )

  const addToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    })
  }

  const removeFromCart = (id) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: id,
    })
  }

  const updateQty = (id, qty) => {
    dispatch({
      type: "UPDATE_QTY",
      payload: {
        id,
        qty,
      },
    })
  }

  const clearCart = () => {
    dispatch({
      type: "CLEAR_CART",
    })
  }

  const cartCount = useMemo(
    () =>
      state.items.reduce(
        (total, item) => total + item.qty,
        0
      ),
    [state.items]
  )

  const cartTotal = useMemo(
    () =>
      state.items.reduce(
        (total, item) =>
          total + item.qty * Number(item.price || 0),
        0
      ),
    [state.items]
  )

  const value = {
    items: state.items,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    cartCount,
    cartTotal,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    )
  }

  return context
}