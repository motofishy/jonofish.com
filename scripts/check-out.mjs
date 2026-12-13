// Post-build gate: expected pages exist and no private details leak into the site.
// Generic patterns live here; exact private strings come from the PRIVATE_PATTERNS env var
// (one per line) or a git-ignored .private-patterns file at the repo root.
import fs from "node:fs";
import path from "node:path";

const OUT = "out";
const required = ["index.html", "404.html", "experience/index.html", "blog/index.html", "contact/index.html", "contact/thanks/index.html", "privacy/index.html", "terms/index.html", "sitemap.xml", "robots.txt", "og.png"];
const generic = [
  { name: "a Gmail address", re: /[A-Z0-9._%+-]+@gmail\.com/i },
  { name: "a US phone number", re: /\(\d{3}\)\s?\d{3}[-.\s]\d{4}|\b\d{3}[-.]\d{3}[-.]\d{4}\b/ },
  { name: "the placeholder Web3Forms key", re: /REPLACE_WITH_WEB3FORMS_ACCESS_KEY/ },
];

function loadPrivate() {
  let raw = process.env.PRIVATE_PATTERNS;
  if (!raw && fs.existsSync(".private-patterns")) raw = fs.readFileSync(".private-patterns", "utf8");
  if (!raw) return null;
  return raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => l.toLowerCase());
}

let failed = false;
const priv = loadPrivate();
if (priv === null) {
  if (process.env.CI) {
    console.error("PRIVATE_PATTERNS secret is not configured");
    failed = true;
  } else {
    console.warn("Warning: no PRIVATE_PATTERNS env var or .private-patterns file; running generic checks only.");
  }
}

for (const f of required) {
  if (!fs.existsSync(path.join(OUT, f))) { console.error(`Missing: out/${f}`); failed = true; }
}

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(html|js|txt|xml|json|css)$/.test(e.name)) yield p;
  }
}
if (fs.existsSync(OUT)) {
  for (const file of walk(OUT)) {
    const text = fs.readFileSync(file, "utf8");
    for (const g of generic) {
      if (g.re.test(text)) { console.error(`${file}: contains ${g.name}`); failed = true; }
    }
    const lower = text.toLowerCase();
    (priv ?? []).forEach((p, i) => {
      if (lower.includes(p)) { console.error(`${file}: matched a private pattern (#${i + 1})`); failed = true; }
    });
  }
}

if (failed) process.exit(1);
console.log("check-out: OK");
