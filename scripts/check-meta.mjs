#!/usr/bin/env node
/**
 * Post-build SEO check: every indexable page needs a meta description of 70-155 characters.
 * Google truncates longer descriptions and treats very short ones as a weak snippet.
 *
 *   npm run check:meta                 # fails (exit 1) on any violation
 *   SEO_CHECK=warn npm run check:meta  # prints the same list but exits 0
 *   DIST_DIR=some/dir                  # check a different build output (used by tests)
 *
 * Skipped: redirect stubs, pages marked noindex, and 404.html.
 */
import fs from "node:fs";
import path from "node:path";

const MIN = 70;
const MAX = 155;
const dist = process.env.DIST_DIR || "dist";
const warnOnly = process.env.SEO_CHECK === "warn";

if (!fs.existsSync(dist)) {
  console.error(`check:meta  ${dist}/ not found. Run it after "astro build".`);
  process.exit(warnOnly ? 0 : 1);
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

const entities = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&#x27;": "'", "&apos;": "'" };
const decode = (s) => s.replace(/&(?:#x?[0-9a-f]+|[a-z]+);/gi, (m) => {
  if (entities[m.toLowerCase()]) return entities[m.toLowerCase()];
  const n = m.startsWith("&#x") ? parseInt(m.slice(3, -1), 16) : m.startsWith("&#") ? parseInt(m.slice(2, -1), 10) : NaN;
  return Number.isNaN(n) ? m : String.fromCodePoint(n);
});

/**
 * Returns the content of <meta name="description">, or null. Reads each attribute with its own opening quote, so an
 * apostrophe inside a double-quoted description (for example "Vyfoo's") never ends the value early.
 */
function metaDescription(html) {
  const tag = /<meta\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
  for (const [t] of html.matchAll(tag)) {
    const name = t.match(/\bname\s*=\s*(["'])([\s\S]*?)\1/i);
    if (!name || name[2].toLowerCase() !== "description") continue;
    const c = t.match(/\bcontent\s*=\s*(["'])([\s\S]*?)\1/i);
    return c ? c[2] : null;
  }
  return null;
}

let checked = 0;
const problems = [];
for (const file of walk(dist).sort()) {
  const rel = path.relative(dist, file);
  if (rel === "404.html") continue;
  const html = fs.readFileSync(file, "utf8");
  if (/http-equiv=["']refresh["']/i.test(html)) continue;
  if (/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html)) continue;
  const route = "/" + rel.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
  const content = metaDescription(html);
  checked++;
  if (content === null) { problems.push({ route, len: 0, why: "has no meta description" }); continue; }
  const len = [...decode(content).trim()].length;
  if (len > MAX) problems.push({ route, len, why: `is ${len - MAX} over the ${MAX}-character limit` });
  else if (len < MIN) problems.push({ route, len, why: `is ${MIN - len} under the ${MIN}-character minimum` });
}

if (problems.length === 0) {
  console.log(`check:meta  ok: ${checked} indexable pages, every meta description is ${MIN}-${MAX} characters.`);
  process.exit(0);
}
const label = warnOnly ? "warning" : "error";
console.error(`check:meta  ${problems.length} meta description ${label}${problems.length === 1 ? "" : "s"} (allowed: ${MIN}-${MAX} characters):`);
for (const p of problems) console.error(`  ${p.route}  ${p.why}${p.len ? ` (${p.len})` : ""}`);
console.error(warnOnly ? "check:meta  SEO_CHECK=warn is set, so the build continues." : "check:meta  Fix the description, or run with SEO_CHECK=warn to continue anyway.");
process.exit(warnOnly ? 0 : 1);
