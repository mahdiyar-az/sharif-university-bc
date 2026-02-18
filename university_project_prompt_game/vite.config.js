import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({

    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {

        extend: {},
    },

  plugins: [
      react(),
    tailwindcss(),
  ],
})

