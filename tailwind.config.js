/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#1E1B18",
        charcoal2: "#26221E",
        stone: "#EFE7D8",
        stoneDim: "#D8CDB6",
        copper: "#C1813C",
        copperDim: "#9C6A32",
        clay: "#A6402B",
        pine: "#39493B",
        slate: "#4B5560",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-work-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle, rgba(239,231,216,0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
