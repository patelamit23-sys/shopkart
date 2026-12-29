const categoryIcons = {
  All: "🛍️",
  Smartphones: "📱",
  Electronics: "💻",
  Fashion: "👗",
  "Home & Kitchen": "🏠",
  Books: "📚",
  Toys: "🧸",
  Sports: "🏋️",
}

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow-card p-4 h-fit border border-flipyellow/20">
      <h3 className="font-semibold text-flipdark mb-3 border-b border-flipbg pb-2 font-display">
        Categories
      </h3>
      <ul className="space-y-1.5">
        {categories.map((cat) => (
          <li key={cat}>
            <button
              onClick={() => onSelect(cat)}
              className={`text-sm w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 transition ${
                selected === cat
                  ? "bg-gradient-to-r from-flipblue to-[#6D28D9] text-white font-medium shadow-md"
                  : "text-gray-700 hover:bg-flipbg"
              }`}
            >
              <span>{categoryIcons[cat] || "•"}</span>
              <span>{cat}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
