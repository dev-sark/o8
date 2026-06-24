import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// During dev, proxy /api to the Express server so there's no CORS friction.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});
