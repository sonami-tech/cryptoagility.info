import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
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
