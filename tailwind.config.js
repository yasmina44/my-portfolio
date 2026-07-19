/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#070b10',
        surface: '#0e151d',
        elevate: '#151e28',
        fog: '#d7e2ea',
        mute: '#8b9eac',
        teal: {
          DEFAULT: '#5ec2b7',
          soft: '#3d9a90',
        },
        sand: '#d8b896',
        edge: '#1c2834',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        brand: '-0.04em',
      },
      boxShadow: {
        glow: '0 25px 50px -20px rgba(0, 0, 0, 0.65)',
        ring: '0 0 0 1px rgba(94, 194, 183, 0.25)',
      },
    },
  },
  plugins: [],
}
