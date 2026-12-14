// Tells Bing (and other IndexNow engines) which URLs changed in this deploy.
// Runs after the GitHub Pages deploy. It submits:
//   - posts that went live today (scheduled posts, Las Vegas date)
//   - posts and pages changed by the push (BEFORE..AFTER), if they're live
// Usage: node scripts/indexnow.mjs [--dry-run]   env: BEFORE, AFTER (git shas, optional)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const KEY = "c9f0fe8bb4959046a47b6a6c1bddc6f6"; // public by design; the matching file is public/c9f0fe8bb4959046a47b6a6c1bddc6f6.txt
const SITE = "https://jonofish.com";
const POSTS = "content/posts";
const dryRun = process.argv.includes("--dry-run");

const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

function frontMatter(file) {
  const m = fs.readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---/);
  const fm = m ? m[1] : "";
  const date = (fm.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m) || [])[1];
  const draft = /^draft:\s*true\s*$/m.test(fm);
  return { date, draft };
}
const isLive = (file) => { const { date, draft } = frontMatter(file); return !draft && date && date <= today; };
const postUrl = (file) => `${SITE}/blog/${path.basename(file, ".md")}/`;

const urls = new Set();

// 1. Posts whose publish date is today.
for (const f of fs.readdirSync(POSTS).filter((f) => f.endsWith(".md"))) {
  const file = path.join(POSTS, f);
  if (isLive(file) && frontMatter(file).date === today) urls.add(postUrl(file));
}

// 2. Files changed by the push.
const { BEFORE, AFTER } = process.env;
if (BEFORE && AFTER && !/^0+$/.test(BEFORE)) {
  let changed = [];
  try { changed = execFileSync("git", ["diff", "--name-only", BEFORE, AFTER]).toString().split("\n").filter(Boolean); }
  catch { console.log("Could not diff the push; submitting only today's posts."); }
  for (const f of changed) {
    if (f.startsWith(POSTS + "/") && f.endsWith(".md") && fs.existsSync(f) && isLive(f)) urls.add(postUrl(f));
    const page = f.match(/^src\/app\/(.*?)\/?page\.(tsx|ts|jsx|js|mdx)$/);
    if (page && !page[1].includes("[")) {
      const route = page[1].split("/").filter((s) => s && !/^\(.*\)$/.test(s)).join("/");
      urls.add(`${SITE}/${route ? route + "/" : ""}`);
    }
  }
}

if ([...urls].some((u) => u.includes("/blog/"))) { urls.add(`${SITE}/`); urls.add(`${SITE}/blog/`); }

const urlList = [...urls].sort();
if (!urlList.length) { console.log("IndexNow: nothing new to submit."); process.exit(0); }
console.log("IndexNow URLs:\n" + urlList.join("\n"));
if (dryRun) process.exit(0);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "jonofish.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow responded ${res.status} ${res.statusText}`);
// 200 and 202 are success. Anything else is reported but doesn't fail the deploy.
if (![200, 202].includes(res.status)) process.exitCode = 1;
