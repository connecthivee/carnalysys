import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  build: {
    // Smaller deploys; enable temporarily if debugging prod builds
    sourcemap: false,
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('@lottiefiles')) return 'lottie'
          if (id.includes('framer-motion')) return 'motion'
          if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
            return 'react-vendor'
          }
        },
      },
    },
  },
  server: {
    // Avoid clashing with other Vite apps on 5173 / 5180
    port: 5199,
    strictPort: false,
    // Listen on IPv4; Node on some macOS setups only binds [::1], which breaks
    // "localhost" when the browser uses 127.0.0.1 (ERR_CONNECTION_REFUSED).
    host: true,
  },
})
