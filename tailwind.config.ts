import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        malibu: {
          cream: '#F9F8F6',
          charcoal: '#373737',
          blush: '#E59EA7',    // Your Option 1 Pink
          blushDark: '#CE7E89',
          biscuit: '#E6DCCF',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)'],
        
        // --- UPDATED THIS LINE ---
        sans: ['var(--font-mulish)'], 
        // -------------------------
        
        handwriting: ['var(--font-caveat)'],
      },
      boxShadow: {
        'paper': '2px 4px 12px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
};
export default config;