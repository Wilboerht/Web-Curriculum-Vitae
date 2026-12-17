import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const errors = [];

if (!fs.existsSync(dist)) {
  console.error("dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const htmlFiles = walk(dist);
for (const file of htmlFiles) {
  const rel = path.relative(dist, file);
  const html = fs.readFileSync(file, "utf8");

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const raw = match[1];
    if (!raw.startsWith("/") || raw.startsWith("//")) continue;
    const clean = decodeURIComponent(raw.split("#")[0].split("?")[0]);
    if (!clean) continue;
    const target = clean.endsWith("/")
      ? path.join(dist, clean, "index.html")
      : path.join(dist, clean);
    if (!fs.existsSync(target)) errors.push(`${rel}: missing internal reference ${raw}`);
  }

  for (const match of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(match[1]);
    } catch (error) {
      errors.push(`${rel}: invalid JSON-LD (${error.message})`);
    }
  }

  if (rel !== "index.html") {
    const h1Count = [...html.matchAll(/<h1[\s>]/g)].length;
    if (h1Count !== 1) errors.push(`${rel}: expected 1 <h1>, found ${h1Count}`);
  }

  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  const ogUrl = html.match(/property="og:url" content="([^"]+)"/)?.[1];
  if (canonical && ogUrl && canonical !== ogUrl) {
    errors.push(`${rel}: canonical (${canonical}) != og:url (${ogUrl})`);
  }
}

const projectDir = path.join(root, "src", "data", "projects");
const localeFiles = ["zh-CN.ts", "zh-TW.ts", "zh-HK.ts", "en.ts", "de.ts", "ko.ts", "ja.ts"];
const signatures = new Map();
for (const name of localeFiles) {
  const source = fs.readFileSync(path.join(projectDir, name), "utf8");
  const slugs = [...source.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
  const detailBlocks = (source.match(/details:\s*\[/g) ?? []).length;
  signatures.set(name, `${slugs.join(",")}|${detailBlocks}`);
}
const expected = signatures.get("zh-CN.ts");
for (const [name, signature] of signatures) {
  if (signature !== expected) {
    errors.push(`${name}: project slug/order/detail structure differs from zh-CN.ts`);
  }
}

if (errors.length > 0) {
  console.error(`Found ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `OK: ${htmlFiles.length} HTML pages checked; 0 broken internal references; JSON-LD valid; ${localeFiles.length} locales aligned.`
);
