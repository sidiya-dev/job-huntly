/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4640DE",
        neutrals: {
          0: "#FFFFFF",
          10: "#F8F8FD",
          20: "#D6DDEB",
          60: "#7C8493",
          80: "#515B6F",
          100: "#202430",
        },
        accents: {
          blue: "#26A4FF",
          green: "#56CDAD",
          primary: "#4640DE",
          yellow: "#FFB836",
          red: "#FF6550",
        },
        lightGray: "#F8F8FD",
        borderLight: "#D6DDEB",
      },
      fontFamily: {
        epilogue: ["Epilogue", "sans-serif"],
      },

      keyframes: {
        "scroll-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "scroll-x-rtl": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(50%)" },
        },
      },
      animation: {
        "scroll-x": "scroll-x 20s linear infinite",
        "scroll-x-rtl": "scroll-x-rtl 20s linear infinite",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        ".pause-animation": {
          "animation-play-state": "paused",
        },
        ".scrollbar-hide": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
        },
        ".scrollbar-hide::-webkit-scrollbar": {
          display: "none",
        },
      };
      addUtilities(newUtilities, ["responsive", "hover"]);
    },
  ],
};
