/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury purple/gold/silver theme. Keys kept the same as before so
        // no component classNames needed to change — only the hex values.
        flipblue: "#4C1D95",   // deep royal purple — primary brand color
        flipdark: "#1A0B2E",   // near-black purple — text & dark sections
        flipyellow: "#D4AF37", // gold — CTAs, badges, premium accents
        flipgreen: "#10B981",  // emerald — ratings/success (kept for legibility)
        flipbg: "#F8F6FC",     // soft lavender-white background
        flippink: "#B8B4C4",   // silver-lavender — secondary/muted accents
      },
      boxShadow: {
        soft: "0 8px 30px -6px rgba(76, 29, 149, 0.35)",
        card: "0 2px 12px -2px rgba(26, 11, 46, 0.10)",
        gold: "0 4px 20px -4px rgba(212, 175, 55, 0.45)",
      },
    },
  },
  plugins: [],
}
