import { readFile, writeFile } from "node:fs/promises";

// Vite emits an ES-module script tag. Most browsers block module loading from
// file:// URLs, even though this build has one fully bundled, classic-safe JS
// file. Use a standard script tag so dist/index.html can be opened directly.
const file = new URL("../dist/index.html", import.meta.url);
const html = await readFile(file, "utf8");
const portableHtml = html.replace(
  '<script type="module" crossorigin src="./assets/',
  '<script src="./assets/',
);

if (portableHtml === html) {
  throw new Error("The expected Vite script tag was not found in dist/index.html.");
}

await writeFile(file, portableHtml);
