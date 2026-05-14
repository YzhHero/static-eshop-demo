// smoke.js — sanity-check the static site against the data file:
//   1. every product in products.json has a matching products/<slug>.html
//   2. every category has a matching category/<id>.html
//   3. every i18n key resolved by source code exists in i18n.json
//   4. JS modules parse as valid ES (syntax check)
// Run: node scripts/smoke.js (after gen-products.js and gen-pages.js).

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const errors = [];
const note = (m) => console.log(m);
const fail = (m) => { errors.push(m); console.error("FAIL  " + m); };

const products = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/data/products.json"), "utf8"));

// 1 + 2: page existence
for (const p of products.products) {
  const f = path.join(ROOT, "products", `${p.slug}.html`);
  if (!fs.existsSync(f)) fail(`missing product page: ${f}`);
}
for (const c of products.categories) {
  const f = path.join(ROOT, "category", `${c.id}.html`);
  if (!fs.existsSync(f)) fail(`missing category page: ${f}`);
}
note(`ok: ${products.products.length} product pages, ${products.categories.length} category pages`);

// 3: i18n key coverage
const dict = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/data/i18n.json"), "utf8"));
const keysInDict = new Set(Object.keys(dict));

function collectKeysFromFile(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const out = new Set();
  // data-i18n="key"
  for (const m of src.matchAll(/data-i18n\s*=\s*"([^"]+)"/g)) out.add(m[1]);
  // data-i18n-attr="attr:key,attr:key"
  for (const m of src.matchAll(/data-i18n-attr\s*=\s*"([^"]+)"/g)) {
    for (const pair of m[1].split(",")) {
      const idx = pair.indexOf(":");
      if (idx > 0) out.add(pair.slice(idx + 1).trim());
    }
  }
  // SE.i18n.t("key") / NS.i18n.t("key")
  for (const m of src.matchAll(/i18n\.t\(\s*"([^"]+)"/g)) out.add(m[1]);
  return out;
}

function walk(dir, files = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === "node_modules" || ent.name.startsWith(".")) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, files);
    else if (/\.(html|js)$/.test(ent.name)) files.push(full);
  }
  return files;
}

const wanted = new Set();
for (const f of walk(ROOT)) {
  for (const k of collectKeysFromFile(f)) wanted.add(k);
}
let missing = 0;
let checked = 0;
for (const k of wanted) {
  // Skip template-literal interpolations and meta-references; real keys
  // always look like "section.subsection" with at least one dot.
  if (k.includes("${") || !k.includes(".")) continue;
  checked++;
  if (!keysInDict.has(k)) {
    fail(`i18n key not in dictionary: ${k}`);
    missing++;
  }
}
note(`ok: ${checked - missing} of ${checked} i18n keys covered`);

// 4: JS syntax (just compile, do not execute)
for (const js of walk(path.join(ROOT, "assets/js"))) {
  try {
    new vm.Script(fs.readFileSync(js, "utf8"), { filename: js });
  } catch (e) {
    fail(`${js}: ${e.message}`);
  }
}
note("ok: assets/js/*.js all parse");

if (errors.length) {
  console.error(`\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log("\nall green");
