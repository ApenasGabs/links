/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-canvas)",
        brand: {
          DEFAULT: "var(--color-brand)",
          hover: "var(--color-brand-hover)",
        },
        pill: "var(--color-pill)",
        ink: "var(--color-ink)",
        avatar: {
          outer: "var(--color-avatar-outer)",
          inner: "var(--color-avatar-inner)",
        },
        social: {
          github: "var(--color-social-github)",
          linkedin: "var(--color-social-linkedin)",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Public Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(13, 59, 102, 0.08), 0 2px 6px -1px rgba(13, 59, 102, 0.04)",
        "card-hover":
          "0 10px 25px -4px rgba(13, 59, 102, 0.14), 0 4px 10px -2px rgba(13, 59, 102, 0.08)",
      },
    },
  },
  plugins: [],
};
