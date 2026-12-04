// Regenerates the Tailwind CSS that is inlined in public/index.html (between
// the TAILWIND:START / TAILWIND:END markers). Run it after using Tailwind
// classes that the page didn't use before:
//
//   npm run css
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PAGE = join(ROOT, "public", "index.html");
const START = "/* TAILWIND:START */";
const END = "/* TAILWIND:END */";

const dir = mkdtempSync(join(tmpdir(), "brewlab-css-"));
const out = join(dir, "tailwind.css");
try {
  const bin = join(ROOT, "node_modules", ".bin", process.platform === "win32" ? "tailwindcss.cmd" : "tailwindcss");
  execFileSync(bin, ["-c", join(ROOT, "tailwind.config.cjs"), "--minify", "-o", out], { stdio: "inherit", cwd: ROOT, shell: process.platform === "win32" });
  const css = readFileSync(out, "utf8").trim();
  const html = readFileSync(PAGE, "utf8");
  const a = html.indexOf(START);
  const b = html.indexOf(END);
  if (a === -1 || b === -1 || b < a) throw new Error("TAILWIND:START / TAILWIND:END markers not found in public/index.html");
  writeFileSync(PAGE, html.slice(0, a) + START + "\n" + css + "\n" + html.slice(b));
  console.log(`Inlined ${(css.length / 1024).toFixed(1)} KB of Tailwind CSS into public/index.html`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
