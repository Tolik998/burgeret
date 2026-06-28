import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0A0A',
          800: '#121212',
          700: '#1A1A1A',
          600: '#242424',
        },
        // Premium burger-brand orange — primary accent.
        orange: {
          DEFAULT: '#FF8A00',
          dark: '#E67A00',
          deep: '#CC6A00',
        },
        cream: '#FAFAFA',
      },
      fontFamily: {
        brand: ['Anton', 'Oswald', 'system-ui', 'sans-serif'],
        heading: ['Oswald', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 32px rgba(255, 138, 0, 0.5)',
        hard: '6px 6px 0 0 #0A0A0A',
        'hard-orange': '6px 6px 0 0 #FF8A00',
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 138, 0, 0.6)' },
          '50%': { boxShadow: '0 0 0 14px rgba(255, 138, 0, 0)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.9) translateY(20px)', opacity: '0' },
          '60%': { transform: 'scale(1.03) translateY(-4px)', opacity: '1' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        bounceIn: 'bounceIn 0.5s ease-out both',
        flicker: 'flicker 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
