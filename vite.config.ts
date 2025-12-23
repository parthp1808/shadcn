import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  base: '/static/',
  build: {
    // Django frontend folder structure - outputs to ../pkg/dist
    // Django collectstatic will handle copying to final static folder
    outDir: '../pkg/dist',
    assetsDir: 'assets',
    manifest: true,
    rollupOptions: {
      input: {
        dashboard: path.resolve(__dirname, 'src/entries/dashboard.tsx'),
        'trades-report': path.resolve(__dirname, 'src/entries/trades-report.tsx'),
        'trades-report-v2': path.resolve(__dirname, 'src/entries/trades-report-v2.tsx'),
      },
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
  },
})
