import { useCart } from "../context/CartContext.jsx"

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart()

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
      <img src={item.image} alt={item.name} className="w-20 h-20 object-contain" />
      <div className="flex-1">
        <h4 className="text-sm font-medium text-flipdark">{item.name}</h4>
        <p className="text-xs text-gray-500">{item.category}</p>
        <p className="font-semibold mt-1">₹{item.price}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQty(item._id, item.qty - 1)}
          className="w-7 h-7 border rounded flex items-center justify-center hover:bg-flipbg"
        >
          −
        </button>
        <span className="w-6 text-center">{item.qty}</span>
        <button
          onClick={() => updateQty(item._id, item.qty + 1)}
          className="w-7 h-7 border rounded flex items-center justify-center hover:bg-flipbg"
        >
          +
        </button>
      </div>
      <div className="w-20 text-right font-semibold">₹{item.qty * item.price}</div>
      <button
        onClick={() => removeFromCart(item._id)}
        className="text-red-500 text-sm hover:underline ml-2"
      >
        Remove
      </button>
    </div>
  )
}
