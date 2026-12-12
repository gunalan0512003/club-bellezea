/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Club Bellezea V2 palette
        midnight: '#0B211C',                                            // Midnight Green
        emerald: { DEFAULT: '#102D26', soft: '#16392F', line: '#24493E' }, // Deep Emerald
        gold: { DEFAULT: '#C4A46C', light: '#D8C193', dark: '#7A5F33' },  // Champagne Gold (dark = AA text on ivory/pearl)
        ivory: { DEFAULT: '#F5F0E6', deep: '#EBE3D3' },                  // Warm Ivory
        pearl: '#FAF9F5',                                               // Pearl White
        charcoal: '#292A27',                                            // Charcoal
      },
      fontFamily: {
        serif: ['"Playfair Display Variable"', 'Georgia', 'serif'],
        sans: ['"DM Sans Variable"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Display scale (Playfair) — fluid, set tight
        'display-xl': ['clamp(3rem, 8.2vw, 8.5rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        // Hero headline: scales with the viewport's width AND height so it always fits
        // between the fixed navbar and the hero copy (laptops are often only ~760px tall).
        'display-hero': ['clamp(2.6rem, min(6.4vw, 9.6vh), 6.75rem)', { lineHeight: '1.04', letterSpacing: '-0.022em' }],
        'display-lg': ['clamp(2.5rem, 5.6vw, 5.4rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2.1rem, 3.9vw, 3.75rem)', { lineHeight: '1.06', letterSpacing: '-0.015em' }],
        'display-sm': ['clamp(1.6rem, 2.4vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      maxWidth: { site: '1360px', prose: '36rem' },
      transitionTimingFunction: { luxe: 'cubic-bezier(0.22, 1, 0.36, 1)', silk: 'cubic-bezier(0.65, 0, 0.35, 1)' },
      keyframes: {
        kenburns: { '0%': { transform: 'scale(1.14)' }, '100%': { transform: 'scale(1.0)' } },
        breathe: { '0%,100%': { transform: 'scale(1.0)' }, '50%': { transform: 'scale(1.06)' } },
        drip: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(220%)' } },
      },
      animation: {
        kenburns: 'kenburns 22s cubic-bezier(0.22, 1, 0.36, 1) both',
        breathe: 'breathe 28s ease-in-out infinite',
        drip: 'drip 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite',
      },
    },
  },
  plugins: [],
};
