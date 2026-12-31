import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { paradasLocales } from './scripts/vite-paradas.js'

export default defineConfig(({ command, isPreview }) => ({
  base: './',
  plugins: [react(), paradasLocales()],
  define: {
    __PARADAS_LOCALES__: JSON.stringify(command === 'serve' && !isPreview),
  },
  // Leaflet 1.9 es CommonJS; preoptimizar ambos evita regenerar su módulo
  // compartido cuando Vite descubre MarkerCluster al abrir Mapa.
  optimizeDeps: { include: ['leaflet', 'leaflet.markercluster'] },
  server: {
    host: '127.0.0.1',
    cors: false,
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**',
        '**/gtfs-local/**', '**/datos/gtfs/**', '**/*.{zip,ZIP}'],
    },
  },
}))
