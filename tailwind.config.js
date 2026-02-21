/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 浅色模式
        light: {
          bg: '#ffffff',
          text: '#374151',
          border: '#e5e7eb',
          accent: '#2563eb',
          hover: '#f3f4f6',
        },
        // 深色模式
        dark: {
          bg: '#1e293b',
          text: '#e2e8f0',
          border: '#334155',
          accent: '#3b82f6',
          editor: '#0f172a',
          hover: '#374151',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
