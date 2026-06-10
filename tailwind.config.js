/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0FB890',
          dark: '#0A9C79',
          light: '#E6F8F1',
        },
        ios: {
          bg: '#F2F2F7',
          card: '#FFFFFF',
          sep: '#E5E5EA',
          gray: '#8E8E93',
          gray2: '#AEAEB2',
          label: '#1C1C1E',
          blue: '#007AFF',
          red: '#FF3B30',
          orange: '#FF9500',
          green: '#34C759',
        },
      },
      fontFamily: {
        sf: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Text',
          'SF Pro Display',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05)',
      },
    },
  },
  plugins: [],
}
