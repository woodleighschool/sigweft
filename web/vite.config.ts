import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const listen = (process.env.SIGWEFT_LISTEN || ":8080").replace(/^:/, "127.0.0.1:");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { license: { fileName: "THIRD_PARTY_NOTICES.md" } },
  resolve: {
    alias: {
      "@features": path.resolve(import.meta.dirname, "./src/features"),
      "@components": path.resolve(import.meta.dirname, "./src/components"),
      "@lib": path.resolve(import.meta.dirname, "./src/lib"),
      "@hooks": path.resolve(import.meta.dirname, "./src/hooks"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: Number(process.env.VITE_PORT || 5173),
    strictPort: true,
    proxy: { "/api": `http://${listen}` },
  },
});
