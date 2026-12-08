/**
 * Prefixes a root-relative path from `public/` with the deploy base path.
 * On the real domain the base is "/" and paths come back unchanged; on GitHub Pages
 * (served from /thelivinhotels/) "/images/x.jpg" becomes "/thelivinhotels/images/x.jpg".
 */
export function asset(path: string) {
  return path.startsWith("/") ? import.meta.env.BASE_URL + path.slice(1) : path;
}
