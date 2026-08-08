/** @type {import('tailwindcss').Config} */
export default {
  content: [],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff1f6',
          100: '#ffe4ee',
          500: '#ed0054',
          600: '#d8004c',
          700: '#b60040'
        },
        ink: {
          500: '#627b98',
          700: '#334e68',
          900: '#102a43'
        },
        canvas: '#e9edf5',
        soft: '#f8f9fc'
      },
      boxShadow: {
        card: '0 8px 28px rgba(16, 42, 67, 0.08)',
        float: '0 16px 48px rgba(16, 42, 67, 0.16)'
      },
      borderRadius: {
        '4xl': '2rem'
      }
    }
  },
  plugins: []
}
