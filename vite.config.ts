import { defineConfig, type Connect, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Local stand-in for api/site-analytics/collect.ts so `dev` and `preview` answer like production. */
function analyticsEndpoint(): Plugin {
  const handler: Connect.NextHandleFunction = (req, res, next) => {
    if (req.url?.split("?")[0] !== "/api/site-analytics/collect") return next();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "POST" || req.method === "OPTIONS") {
      req.resume();
      res.statusCode = 204;
      res.end();
      return;
    }
    res.statusCode = 405;
    res.setHeader("Allow", "POST, OPTIONS");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "Method not allowed" }));
  };
  return {
    name: "analytics-endpoint",
    configureServer: (server) => void server.middlewares.use(handler),
    configurePreviewServer: (server) => void server.middlewares.use(handler),
  };
}

export default defineConfig({
  // "/" for the real domain; GitHub Pages builds set BASE_PATH=/thelivinhotels/.
  base: process.env.BASE_PATH || "/",
  plugins: [react(), tailwindcss(), analyticsEndpoint()],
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
