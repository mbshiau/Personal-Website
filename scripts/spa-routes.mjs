// After `vite build`: copies dist/index.html to each album route
// (dist/album/<id>/index.html) so GitHub Pages serves those links with a 200
// status that search engines index, plus 404.html for every other deep link.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
const index = new URL("index.html", dist);
const src = readFileSync(new URL("../src/content/discography.ts", import.meta.url), "utf8");
const albumIds = [...src.matchAll(/^ {4}id: "([\w-]+)"/gm)].map((m) => m[1]);

for (const id of albumIds) {
  const dir = new URL(`album/${id}/`, dist);
  mkdirSync(dir, { recursive: true });
  copyFileSync(index, new URL("index.html", dir));
}
copyFileSync(index, new URL("404.html", dist));
console.log(`spa-routes: wrote ${albumIds.length} album pages (${albumIds.join(", ")}) + 404.html`);
