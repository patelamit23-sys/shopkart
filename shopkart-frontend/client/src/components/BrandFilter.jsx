export default function BrandFilter({ brands, selected, onSelect }) {
  return (
    <div className="bg-white rounded-xl shadow-card p-4 mb-4">
      <h3 className="font-semibold text-flipdark mb-3 text-sm">Explore by Brand</h3>
      <div className="flex flex-wrap gap-2">
        {brands.map((brand) => (
          <button
            key={brand}
            onClick={() => onSelect(brand)}
            className={`text-sm px-4 py-1.5 rounded-full border transition-colors ${
              selected === brand
                ? "bg-flipblue text-white border-flipblue"
                : "text-flipdark border-gray-200 hover:border-flipblue hover:text-flipblue"
            }`}
          >
            {brand}
          </button>
        ))}
      </div>
    </div>
  )
}
