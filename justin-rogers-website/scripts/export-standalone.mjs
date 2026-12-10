// Optional: rebuild the portable, single-file copy using Node.js.
// Run from the project folder: node scripts/export-standalone.mjs
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const project = new URL("../", import.meta.url);
const read = (name) => readFile(new URL(name, project), "utf8");
const [html, css, javascript, favicon] = await Promise.all([
  read("index.html"),
  read("styles/main.css"),
  read("scripts/main.js"),
  read("assets/favicon.svg"),
]);

// Indent embedded code so the exported copy stays easy to read too.
const indent = (text) =>
  text
    .trimEnd()
    .split("\n")
    .map((line) => `      ${line}`)
    .join("\n");
const standalone = html
  .replace(
    /<link\s+rel="stylesheet"\s+href="styles\/main.css"\s*\/?>/,
    `<style>\n${indent(css)}\n    </style>`,
  )
  .replace(/<script\s+src="scripts\/main.js"\s+defer><\/script>/, "")
  .replace(
    "assets/favicon.svg",
    `data:image/svg+xml,${encodeURIComponent(favicon.trim())}`,
  )
  .replace(
    "</body>",
    `  <script>\n${indent(javascript)}\n    </script>\n  </body>`,
  );

if (
  standalone.includes('href="styles/main.css"') ||
  standalone.includes('src="scripts/main.js"')
) {
  throw new Error("Could not embed the stylesheet or animation script.");
}

const output = new URL("../justin-rogers-website.html", project);
await writeFile(output, standalone);
console.log(`Saved ${fileURLToPath(output)}`);
