/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A1A1A', // Very dark, almost black
        secondary: '#2C3E50', // Deep Blue-Gray for cards/elements
        accent: '#FF7F00', // Vibrant, Energetic Orange
        complementary: '#008080', // Deep Teal for subtle secondary accents
        textLight: '#E0E0E0', // Off-white for general text
        textDark: '#FFFFFF', // Pure white for headings, important text
        borderSubtle: '#4A6572', // Muted blue-gray for subtle borders
      },
      boxShadow: {
        // More intense and slightly reddish glow for a fiery effect
        'glow-accent': '0 0 15px var(--tw-colors-accent), 0 0 30px var(--tw-colors-accent), 0 0 60px rgba(255, 127, 0, 0.6)',
        'card-dark': '0 10px 20px rgba(0, 0, 0, 0.6), 0 5px 10px rgba(0, 0, 0, 0.3)',
      },
      dropShadow: {
        'text-glow': '0 0 5px var(--tw-colors-accent), 0 0 10px rgba(255, 127, 0, 0.5)',
      }
    },
  },
  plugins: [],
}