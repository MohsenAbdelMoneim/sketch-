import { promises as fs } from "node:fs";
import path from "node:path";

const roots = ["server", "shared", "drizzle"];
const ignored = new Set(["node_modules", "dist"]);

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (ignored.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolute));
    else if (entry.name.endsWith(".js")) files.push(absolute);
  }
  return files;
}

const importPattern = /(from\s+|import\s*\(\s*)(["'])(\.{1,2}\/[^"']+)(["'])/g;
const files = (await Promise.all(roots.map((root) => walk(root)))).flat();
for (const file of files) {
  const source = await fs.readFile(file, "utf8");
  const updated = source.replace(importPattern, (match, prefix, quote, specifier, endQuote) => {
    if (/\.(?:js|json|css|wasm)$/.test(specifier)) return match;
    return `${prefix}${quote}${specifier}.js${endQuote}`;
  });
  if (updated !== source) await fs.writeFile(file, updated, "utf8");
}
console.log(`Updated local imports in ${files.length} JavaScript files.`);
