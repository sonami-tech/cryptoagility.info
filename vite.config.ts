import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const fromRepo = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  // index.html lives in src, so the repo-level folders are set explicitly.
  root: fromRepo('./src'),
  publicDir: fromRepo('./public'),
  build: { outDir: fromRepo('./dist'), emptyOutDir: true },
  plugins: [react(), tailwindcss()],
  server: {
    // Reachable from other computers on the LAN.
    host: true,
    port: 5173,
    strictPort: true,
    // This shared machine often runs out of inotify instances, so poll for changes.
    watch: { usePolling: true, interval: 300 },
  },
})
