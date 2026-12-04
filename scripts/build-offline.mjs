// Builds public/download/brewlab-offline.html: a single self-contained copy of
// BrewLab that opens straight from a file with no website or server. Fonts and
// the favicon are embedded so nothing is loaded from the network. Features that
// need the website (accounts, sync, install prompt, service worker) switch off
// automatically when the page is opened as a file.
//
// Run with: npm run build
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PUBLIC = join(ROOT, "public");
const OUT_DIR = join(PUBLIC, "download");
const OUT_FILE = join(OUT_DIR, "brewlab-offline.html");

const dataUri = (rel, type) => `data:${type};base64,${readFileSync(join(PUBLIC, rel)).toString("base64")}`;

let html = readFileSync(join(PUBLIC, "index.html"), "utf8");
let fonts = 0;

html = html.replace(/url\(fonts\/([a-z0-9-]+\.woff2)\)/g, (_, file) => {
  fonts++;
  return `url(${dataUri(`fonts/${file}`, "font/woff2")})`;
});
const favicon = dataUri("icons/favicon.svg", "image/svg+xml");
html = html.replace('href="icons/favicon.svg"', `href="${favicon}"`);
// The install dialog's app icon (that dialog is hidden in the file copy anyway)
html = html.replaceAll('src="icons/apple-touch-icon.png"', `src="${favicon}"`);
// Site-only links that would point at missing files when opened from disk
html = html.replace(/\s*<link rel="apple-touch-icon"[^>]*>/, "");
html = html.replace(/\s*<link rel="manifest"[^>]*>/, "");

const leftover = html.match(/(?:src|href)="\/?(?:fonts|icons)\/[^"]*"|url\(\/?fonts\/[^)]*\)/g);
if (!fonts || leftover) {
  throw new Error(`Offline build: expected embedded fonts and no site paths (fonts=${fonts}, leftover=${leftover})`);
}

html = html.replace(
  "<head>",
  "<head>\n<!-- BrewLab standalone offline copy. Open this file in any browser; no internet or server needed. -->"
);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, html);
console.log(`Wrote ${OUT_FILE} (${(html.length / 1024).toFixed(0)} KB, ${fonts} fonts embedded)`);
