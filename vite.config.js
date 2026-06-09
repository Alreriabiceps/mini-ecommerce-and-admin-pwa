import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      injectRegister: false,
      manifest: false,
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'manifest.json', 'icons/*.png', 'products/*.png'],
      workbox: {
        globPatterns: ['**/*.{html,js,css,png,svg,json,webmanifest}'],
        navigateFallback: '/index.html',
      },
    }),
  ],
})
