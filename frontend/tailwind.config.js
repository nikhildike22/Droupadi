/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0F172A",     // Deep navy/slate for trust and header/footer
          slate: "#1E293B",    // Charcoal slate
          gold: "#D4AF37",     // Warm gold for lawn accents
          beige: "#C5A880",    // Beige for wedding venue text/borders
          rust: "#C2410C",     // Earthy orange-brown for brick supply
          terracotta: "#B45309", // Warm amber/orange
          accent: "#1F5C48",   // Forest green accent from original styles for hotels/success
          cream: "#FDFBF7",    // Soft warm background
          lightgray: "#F1F5F9",
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'], // Elegant serif for wedding venue
      }
    },
  },
  plugins: [],
}

