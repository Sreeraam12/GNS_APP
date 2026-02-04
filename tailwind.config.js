/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primaryBlack: "#121212",
        primaryGreen: "#00C853",
        secondary: {
          white: "#FFFFFF",
          lightGray: "#BDBDBD",
          darkGreen: "#007B33",
          accentYellow: "#FFD700"
        }
      }
    },
  },
  plugins: [],
}