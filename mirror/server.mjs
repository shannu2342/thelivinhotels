// Zero-dependency static server for the cloned site.
// Serves files from ./public and falls back to index.html for client-side routes
// (/about, /locations/..., /room-formats/..., etc.), mirroring Vercel's SPA rewrite.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "public");
const PORT = Number(process.env.PORT) || 4173;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/vnd.microsoft.icon",
  ".ttf": "font/ttf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

async function fileAt(path) {
  try {
    const s = await stat(path);
    return s.isFile() ? path : null;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");

  // The live site posts page-view beacons here; accept and discard them locally.
  if (url.pathname.startsWith("/api/")) {
    res.writeHead(204).end();
    return;
  }

  const safe = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  let file = await fileAt(join(ROOT, safe));
  let status = 200;
  if (!file) {
    // Missing static asset -> real 404; anything else is an app route.
    if (extname(safe)) status = 404;
    else file = join(ROOT, "index.html");
  }
  if (status === 404) {
    res.writeHead(404, { "content-type": "text/plain" }).end("Not found");
    return;
  }

  const body = await readFile(file);
  const ext = extname(file);
  res.writeHead(200, {
    "content-type": TYPES[ext] || "application/octet-stream",
    "cache-control": file.includes("/assets/") ? "public, max-age=31536000, immutable" : "no-cache",
  });
  res.end(body);
}).listen(PORT, () => {
  console.log(`The Livin Hotels clone running at http://localhost:${PORT}`);
});
