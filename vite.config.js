import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Answers the virtual module a previously installed PWA plugin injected into cached HTML.
function stalePwaEntry() {
  return {
    name: 'stale-pwa-entry',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0]
        if (url === '/@vite-plugin-pwa/pwa-entry-point-loaded') {
          res.statusCode = 200
          res.setHeader('Content-Type', 'text/javascript')
          res.end('/* previous service worker entry is no longer used */\n')
          return
        }
        next()
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [stalePwaEntry(), react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
