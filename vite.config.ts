import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Same vendor split as the live build.
        manualChunks(id) {
          if (id.includes("node_modules/react-dom") || id.includes("node_modules/scheduler")) return "react-dom";
          if (id.includes("node_modules/react-router")) return "router";
          if (id.includes("node_modules/remotion") || id.includes("node_modules/@remotion")) return "remotion";
          if (id.includes("node_modules/react/")) return "react";
        },
      },
    },
  },
});
