import { promises as fs } from "node:fs";
import path from "node:path";
import { transform } from "esbuild";

const roots = ["client/src", "server", "shared", "drizzle", "scripts"];
const ignored = new Set(["node_modules", "dist", ".git"]);

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (ignored.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolute));
    else if (/\.jsx?$/.test(entry.name)) files.push(absolute);
  }
  return files;
}

const files = (await Promise.all(roots.map((root) => walk(root)))).flat();
for (const file of files) {
  const source = await fs.readFile(file, "utf8");
  await transform(source, { loader: file.endsWith(".jsx") ? "jsx" : "js", format: "esm", target: "es2022" });
}
console.log(`Checked ${files.length} JavaScript files.`);
