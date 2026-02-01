import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{md,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f5f6fb',
          100: '#e3e6ef',
          200: '#c7cad8',
          300: '#a9adc2',
          400: '#8387a5',
          500: '#626682',
          600: '#4a4e64',
          700: '#353849',
          800: '#212230',
          900: '#13131c',
          950: '#09090f'
        }
      },
      boxShadow: {
        glow: '0 25px 70px -35px rgba(147, 197, 253, 0.65)'
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
