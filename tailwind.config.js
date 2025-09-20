/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 89.8% 52.2%)',
        accent: 'hsl(204 92.2% 51.6%)',
        success: 'hsl(157 65.6% 44.1%)',
        warning: 'hsl(38 92.1% 55.1%)',
        danger: 'hsl(354 70.3% 58.2%)',
        muted: 'hsl(220 13.6% 46.7%)',
        border: 'hsl(220 13% 88%)',
        surface: 'hsl(0 0% 100%)',
        background: 'hsl(210 40% 96.1%)',
        foreground: 'hsl(220 85.7% 14.7%)',
        dark: {
          background: 'hsl(220 23% 8%)',
          surface: 'hsl(220 23% 12%)',
          foreground: 'hsl(220 13% 88%)',
          border: 'hsl(220 13% 20%)',
          muted: 'hsl(220 13% 46.7%)'
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '9999px'
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 13%, 13%, 0.12)',
        'lg': '0 10px 15px -3px hsla(0, 0%, 0%, 0.1), 0 4px 6px -4px hsla(0, 0%, 0%, 0.1)'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px'
      }
    },
  },
  plugins: [],
}