import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      manifest: {
    "name": "Diário de bordo app",
    "short_name": "Diário de bordo",
    "description": "Um app simples para manter um diário de bordo",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#ffffff",
    "theme_color": "#000000",
    "icons": [
    {
      "src": "icons/favicon.png",
      "sizes": "128x128",
      "type": "image/png"
    },
    {
      "src": "icons/icon.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
    "screenshots": [
        {
            "src": "icons/screenshot.png",
            "sizes": "773x575",
            "type": "image/png"
        }
    ]
},

      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,ico}"],
      },
    }),
  ],
});