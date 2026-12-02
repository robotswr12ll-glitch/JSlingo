import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon-192.png', 'icon-512.png'],
      manifest: {
        name: 'DevLingo — From first line to first client',
        short_name: 'DevLingo',
        description: 'Full-stack development and client-work lessons with live coding.',
        theme_color: '#58CC02',
        background_color: '#F7F7F7',
        display: 'standalone',
        start_url: './',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      },
      workbox: { navigateFallback: undefined, globPatterns: ['**/*.{js,css,png,webmanifest}'], runtimeCaching: [] }
    })
  ],
  server: { port: 3000 }
});
