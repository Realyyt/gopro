/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        proxion: {
          teal: "#00e5aa",
          "teal-mid": "#1fd1a8",
          "teal-dark": "#0fa87a",
          "teal-deep": "#0b8f67",
          bg: "#020606",
          surface1: "#0d1210",
          surface2: "#09100f",
          surface3: "#121816",
          surface4: "#1e2420",
          surface5: "#1c2220",
          forest: "#0b2c1e",
          "forest-mid": "#0a4535",
          "forest-dark": "#004d3d",
          "forest-deeper": "#005c4b",
          danger: "#e74c3c",
          muted: "#5B6A69"
        }
      },
      fontFamily: {
        display: ["Bebas Neue", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      maxWidth: {
        content: "1200px"
      }
    }
  },
  plugins: []
};
