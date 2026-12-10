import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const skipDirs = new Set([".git", "node_modules", "scripts", "content"]);
const broken = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!skipDirs.has(entry.name)) walk(full);
      continue;
    }
    if (!entry.name.endsWith(".html")) continue;

    const text = fs.readFileSync(full, "utf8");
    const links = text.matchAll(/(?:href|src)="([^"]+)"/g);
    for (const match of links) {
      const link = match[1].trim();
      if (
        !link ||
        link.startsWith("#") ||
        /^(https?:|mailto:|data:|javascript:|\/\/)/i.test(link)
      ) {
        continue;
      }

      const clean = link.split("#")[0].split("?")[0];
      if (!clean) continue;

      let target = path.resolve(path.dirname(full), clean);
      if (clean.endsWith("/")) {
        target = path.join(target, "index.html");
      } else if (!fs.existsSync(target) && !path.extname(target)) {
        if (fs.existsSync(`${target}.html`)) target = `${target}.html`;
        else if (fs.existsSync(path.join(target, "index.html")))
          target = path.join(target, "index.html");
      }

      if (!fs.existsSync(target)) {
        broken.push(
          `${path.relative(root, full)} -> ${link} (missing ${path.relative(root, target)})`,
        );
      }
    }
  }
}

walk(root);

if (broken.length > 0) {
  console.error("[check-links] broken links:");
  for (const item of broken) console.error(`  ${item}`);
  process.exit(1);
}

console.log("[check-links] all relative links resolve");
