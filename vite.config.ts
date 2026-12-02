import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toLocaleString('nl-NL', { timeZone: 'Europe/Amsterdam', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })),
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        skipWaiting: true, clientsClaim: true, cleanupOutdatedCaches: true,
        // KoersQuiz draait los van de app: niet cachen en niet doorsturen naar de app
        globIgnores: ['quiz/**'],
        navigateFallbackDenylist: [/^\/quiz/, /^\/api\//]
      },
      includeAssets: ['icon.svg', 'nieuws-handen.jpg'],
      manifest: {
        name: 'KoersConnect',
        short_name: 'KoersConnect',
        description: 'De personeelsapp van Koersvast',
        lang: 'nl',
        start_url: '/',
        display: 'standalone',
        background_color: '#F4F7FA',
        theme_color: '#003B8D',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      }
    })
  ]
});
