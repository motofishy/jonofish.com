#!/usr/bin/env node
// SEO + anti-AI checks for jonofish.com posts. Rules: docs/content/ (voice.md, anti-ai.md, seo.md).
// Usage: npm run check:content                 (every post in content/posts/)
//        npm run check:content -- path/to.md   (specific posts)
// Exit code 1 if a published post has errors. Errors in draft: true posts are reported but don't
// fail the build, so a work-in-progress draft never blocks a deploy. Warnings never fail.
// No dependencies, so it also runs outside the repo (the local Claude skill uses it that way).
import fs from "node:fs";
import path from "node:path";

const FALLBACK_TAGS = ["marketing", "seo", "aeo", "ppc", "analytics", "tennis", "moto", "hiking", "climbing", "personal"];
// Known tags come from src/lib/tags.ts so adding a label there is all it takes to add a tag.
function loadKnownTags() {
  const f = path.join(process.cwd(), "src", "lib", "tags.ts");
  if (!fs.existsSync(f)) return FALLBACK_TAGS;
  const block = fs.readFileSync(f, "utf8").match(/LABELS[^{]*\{([\s\S]*?)\}/);
  const keys = block ? [...block[1].matchAll(/^\s*["']?([a-z0-9-]+)["']?\s*:/gm)].map((m) => m[1]) : [];
  return keys.length ? keys : FALLBACK_TAGS;
}
const KNOWN_TAGS = loadKnownTags();
const MARKETING_TAGS = ["marketing", "seo", "aeo", "ppc", "analytics"];

// Phrases to always rewrite (see docs/content/anti-ai.md section 4).
const BANNED = [
  "delve", "delves", "delving", "tapestry", "testament to", "ever-evolving", "ever-changing landscape",
  "in today's fast-paced", "in today’s fast-paced", "in today's digital age", "in today’s digital age",
  "navigate the complexities", "unlock the power", "unlock the potential", "unleash", "game-changer",
  "game changer", "game-changing", "paradigm shift", "revolutionize", "revolutionizes", "supercharge",
  "elevate your", "embark", "realm", "myriad", "plethora", "bustling", "vibrant", "seamless", "seamlessly",
  "cutting-edge", "state-of-the-art", "holistic", "synergy", "synergies", "it's important to note",
  "it’s important to note", "it's worth noting", "it’s worth noting", "let's dive in", "let’s dive in",
  "dive deep", "deep dive", "dive into", "buckle up", "look no further", "at the end of the day",
  "in conclusion", "let that sink in", "without further ado", "stands as", "serves as a", "treasure trove",
  "harness the power", "foster", "fosters", "fostering", "nuanced", "intricate", "underscore", "underscores",
  "showcasing", "pivotal", "crucial role", "vital role", "robust", "empower", "empowers", "empowering",
  "transformative", "meticulous", "meticulously", "commendable", "spoiler alert", "here's the thing",
  "here’s the thing", "here's the kicker", "here’s the kicker", "here's the truth", "here’s the truth",
  "the truth is", "content is king", "is the new oil", "is the new currency", "and that changes everything",
  "that's the game", "that’s the game", "whether you're a", "whether you’re a", "imagine a world",
  "in summary", "to sum up", "key takeaways", "isn't dead", "isn’t dead", "the answer?",
];
// Fine when literal or rare; flag so a human decides.
const WATCH = [
  "leverage", "leveraging", "landscape", "journey", "unlock", "navigate", "navigating", "crucial", "vital",
  "streamline", "ecosystem", "actionable", "impactful", "utilize", "utilizing",
];
const EMPTY_OPENERS = ["Moreover", "Furthermore", "Additionally", "Ultimately", "Notably", "Importantly", "Interestingly"];
const BAD_LINK_TEXT = ["click here", "here", "this link", "read more", "link", "this"];

function parseFrontMatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: null, body: raw, bodyStartLine: 1 };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith("[") && v.endsWith("]")) {
      v = v.slice(1, -1).split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
    } else {
      v = v.replace(/^["'](.*)["']$/, "$1");
      if (v === "true") v = true;
      else if (v === "false") v = false;
    }
    data[kv[1]] = v;
  }
  return { data, body: m[2], bodyStartLine: m[1].split(/\r?\n/).length + 3 };
}

// Split the body into blocks, tracking type and line numbers. Code fences are skipped.
function blocks(body, startLine) {
  const out = [];
  const lines = body.split(/\r?\n/);
  let cur = null;
  let inFence = false;
  const flush = () => { if (cur) out.push(cur); cur = null; };
  lines.forEach((line, i) => {
    const ln = startLine + i;
    if (/^\s*(```|~~~)/.test(line)) { flush(); inFence = !inFence; return; }
    if (inFence) return;
    if (!line.trim()) { flush(); return; }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) { flush(); out.push({ type: "heading", level: h[1].length, text: h[2].trim(), line: ln }); return; }
    let type = "para";
    if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) type = "list";
    else if (/^\s*>/.test(line)) type = "quote";
    else if (/^\s*\|/.test(line)) type = "table";
    else if (/^\s*!\[[^\]]*\]\([^)]*\)\s*$/.test(line)) type = "image";
    else if (/^\s*<[^>]+>/.test(line)) type = "html";
    if (cur && (cur.type === type || (cur.type === "list" && /^\s+/.test(line)))) { cur.text += " " + line.trim(); return; }
    flush();
    cur = { type, text: line.trim(), line: ln };
  });
  flush();
  return out;
}

const stripMd = (s) =>
  s.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`[^`]*`/g, "code")
    .replace(/[*_~]+/g, "")
    .replace(/<[^>]+>/g, "");

function sentences(text) {
  const t = stripMd(text)
    .replace(/\b(e\.g|i\.e|etc|vs|Mr|Mrs|Ms|Dr|St|U\.S|a\.m|p\.m)\./gi, (m) => m.replace(/\./g, "§"))
    .replace(/(\d)\.(\d)/g, "$1§$2");
  return t.split(/(?<=[.!?]["”’)]?)\s+(?=["“‘(]?[A-Z0-9])/).map((s) => s.trim()).filter(Boolean);
}
const words = (s) => stripMd(s).split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function checkPost(file) {
  const raw = fs.readFileSync(file, "utf8");
  const slug = path.basename(file).replace(/\.md$/, "");
  const errors = [];
  const warns = [];
  const E = (msg, line) => errors.push(line ? `L${line}: ${msg}` : msg);
  const W = (msg, line) => warns.push(line ? `L${line}: ${msg}` : msg);

  const { data, body, bodyStartLine } = parseFrontMatter(raw);
  if (!data) { E("No front matter block (--- ... ---) at the top"); return { slug, errors, warns, stats: {} }; }

  // ---------- Front matter ----------
  const title = typeof data.title === "string" ? data.title : "";
  const summary = typeof data.summary === "string" ? data.summary : "";
  const tags = Array.isArray(data.tags) ? data.tags.map((t) => t.toLowerCase()) : [];
  const keyword = typeof data.keyword === "string" ? data.keyword.trim().toLowerCase() : "";
  if (!title) E("Missing title");
  if (!summary) E("Missing summary");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(data.date ?? ""))) E(`date must be YYYY-MM-DD (got "${data.date ?? ""}")`);
  if (tags.length === 0) E("Needs at least one tag: tags: [marketing, seo]");
  for (const t of tags) if (!KNOWN_TAGS.includes(t)) W(`New tag "${t}" (known: ${KNOWN_TAGS.join(", ")}). Add a label in src/lib/tags.ts if it's intended.`);
  if (!keyword) W("No keyword: in front matter, so keyword placement checks were skipped");
  if (data.draft === true) W("draft: true is set, so this post won't be published");

  if (title) {
    if (title.length > 70) E(`Title is ${title.length} characters; keep it to 60 or fewer (search results cut it off)`);
    else if (title.length > 60 || title.length < 30) W(`Title is ${title.length} characters; aim for 30 to 60`);
    if (/[A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+/.test(title.replace(/^\S+\s/, "")) && !/[a-z]{4,} [a-z]{4,}/.test(title))
      W("Title looks like Title Case; use sentence case");
  }
  for (const [field, val] of [["title", title], ["summary", summary]]) {
    const lower = val.toLowerCase();
    for (const b of BANNED) if (new RegExp(`(^|[^a-z])${esc(b)}([^a-z]|$)`).test(lower)) E(`AI phrase "${b}" in ${field}; rewrite it`);
    if (/—/.test(val)) W(`Em dash in ${field}`);
  }
  if (summary) {
    if (summary.length < 70 || summary.length > 200) E(`Summary (meta description) is ${summary.length} characters; aim for 120 to 160`);
    else if (summary.length < 120 || summary.length > 160) W(`Summary (meta description) is ${summary.length} characters; aim for 120 to 160`);
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) E(`Slug "${slug}" must be lowercase letters, numbers and single hyphens`);
  if (slug.length > 60) W(`Slug is ${slug.length} characters; keep it under 60`);
  if (slug.split("-").length > 7) W(`Slug has ${slug.split("-").length} words; shorter slugs (3 to 6 words) are easier to share`);
  if (/(^|-)(19|20)\d{2}(-|$)/.test(slug)) W("Slug contains a year; leave dates out so the URL doesn't age");

  // ---------- Body structure ----------
  const bl = blocks(body, bodyStartLine);
  const paras = bl.filter((b) => b.type === "para");
  const headings = bl.filter((b) => b.type === "heading");
  const prose = bl.filter((b) => ["para", "list", "quote", "table"].includes(b.type)).map((b) => b.text).join(" ");
  const wordCount = words(prose).length;
  const isMarketing = tags.some((t) => MARKETING_TAGS.includes(t));

  if (isMarketing && wordCount < 800) W(`${wordCount} words; marketing posts should usually run 800+ to cover the topic well`);
  if (!isMarketing && wordCount < 400) W(`${wordCount} words; personal and hobby posts should usually run 400+`);

  for (const h of headings) if (h.level === 1) E("Body has an H1 (#). The page already uses the title as H1; start body headings at ##", h.line);
  let prev = 1;
  for (const h of headings) {
    if (h.level > prev + 1) W(`Heading level jumps from H${prev} to H${h.level}`, h.line);
    prev = h.level;
    if (h.level >= 2 && /^([A-Z][a-z']*\s+){2,}[A-Z]/.test(h.text) && h.text.split(" ").filter((w) => /^[A-Z]/.test(w)).length >= 3)
      W(`Heading looks like Title Case; use sentence case: "${h.text}"`, h.line);
  }
  const h2s = headings.filter((h) => h.level === 2);
  const FAQ_H2 = /^(frequently asked questions|faqs?|common questions)\b/i;
  const contentH2s = h2s.filter((h) => !FAQ_H2.test(h.text));
  if (wordCount > 600 && contentH2s.length < 2) W(`Only ${contentH2s.length} H2 heading(s) in a ${wordCount}-word post; add section headings`);
  if (contentH2s.length > Math.max(4, Math.ceil(wordCount / 250))) W(`${contentH2s.length} H2s for ${wordCount} words; that many headings chops the post up`);

  // ---------- FAQ section (seo.md, "FAQ section") ----------
  // Every post needs "## Frequently asked questions" with 3 to 6 "### Question?" entries; the site turns it into FAQPage schema.
  const faqH2 = h2s.find((h) => FAQ_H2.test(h.text));
  if (!faqH2) E('No FAQ section. Add "## Frequently asked questions" with 3 to 6 "### Question?" entries (it becomes FAQPage schema)');
  else {
    if (faqH2.text !== "Frequently asked questions") W(`FAQ heading is "${faqH2.text}"; use "Frequently asked questions" so posts stay consistent`, faqH2.line);
    const start = bl.indexOf(faqH2);
    const end = bl.findIndex((b, i) => i > start && b.type === "heading" && b.level <= 2);
    const section = bl.slice(start + 1, end === -1 ? bl.length : end);
    const qs = [];
    for (const b of section) {
      if (b.type === "heading" && b.level === 3) qs.push({ q: b.text, line: b.line, answer: [] });
      else if (qs.length) qs[qs.length - 1].answer.push(b);
      else E("Text between the FAQ heading and the first ### question; start the section with a question", b.line);
    }
    if (qs.length < 3) E(`FAQ has ${qs.length} question(s); use 3 to 6`, faqH2.line);
    if (qs.length > 6) W(`FAQ has ${qs.length} questions; keep it to 6 or fewer`, faqH2.line);
    for (const q of qs) {
      if (!q.q.trim().endsWith("?")) E(`FAQ entry "${q.q}" should be phrased as a question ending in "?"`, q.line);
      const aw = words(q.answer.map((b) => b.text).join(" ")).length;
      if (aw === 0) E(`FAQ question "${q.q}" has no answer`, q.line);
      else if (aw < 25) W(`FAQ answer to "${q.q}" is ${aw} words; give a complete answer (about 40 to 90 words)`, q.line);
      else if (aw > 120) W(`FAQ answer to "${q.q}" is ${aw} words; AI answers quote short, direct answers (about 40 to 90 words)`, q.line);
      if (q.answer.some((b) => b.type === "heading")) E(`FAQ answer to "${q.q}" contains a heading`, q.line);
    }
  }

  // ---------- Tables (seo.md, "Tables") ----------
  const rawLines = body.split(/\r?\n/);
  const cellsOf = (row) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map((c) => c.trim());
  for (const t of bl.filter((b) => b.type === "table")) {
    const rows = [];
    for (let i = t.line - bodyStartLine; i < rawLines.length && /^\s*\|/.test(rawLines[i]); i++) rows.push(rawLines[i]);
    const [head, sep, ...bodyRows] = rows;
    if (!sep || !/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(sep)) { E("Table needs a header row followed by a |---|---| separator row", t.line); continue; }
    const headers = cellsOf(head);
    const cols = headers.length;
    if (cols < 2) W("One-column table; use a list instead", t.line);
    if (cols > 4) W(`Table has ${cols} columns; keep it to 4 or fewer so it reads on a phone (split it, or move detail into prose)`, t.line);
    if (bodyRows.length < 2) W("Table has fewer than 2 rows; say it in a sentence instead", t.line);
    for (const h of headers) {
      if (!h) E("Table has an empty header cell; label every column", t.line);
      else if (words(h).length > 5) W(`Table header "${h}" is ${words(h).length} words; keep headers to 5 or fewer`, t.line);
      if (/[*_`]/.test(h)) W(`Table header "${h}" has bold, italic or code formatting; the site styles headers already`, t.line);
    }
    bodyRows.forEach((r, k) => {
      const ln = t.line + 2 + k;
      const cells = cellsOf(r);
      if (cells.length !== cols) E(`Table row has ${cells.length} cells but the header has ${cols}`, ln);
      if (cells.some((c) => !c)) E("Empty table cell; fill it (use \"None\" or \"n/a\" if that's the answer)", ln);
      for (const c of cells) if (words(c).length > 25) W(`Table cell is ${words(c).length} words; keep cells to about 25 words and move the rest into prose`, ln);
      if (/<br\s*\/?>/i.test(r)) W("Line break inside a table cell; split the row or move the detail into prose", ln);
    });
    const prevBlock = bl[bl.indexOf(t) - 1];
    if (!prevBlock || prevBlock.type !== "para") W("Table has no lead-in paragraph; add a sentence above it saying what the table shows", t.line);
  }

  // ---------- Paragraph shape (anti-AI section 1) ----------
  const sentCounts = paras.map((p) => sentences(p.text).length);
  const singles = paras.filter((_, i) => sentCounts[i] <= 1);
  if (singles.length > 1) E(`${singles.length} one-sentence paragraphs (lines ${singles.map((p) => p.line).join(", ")}); allow at most one per post`);
  for (let i = 1; i < paras.length; i++) {
    const adjacent = bl.indexOf(paras[i]) === bl.indexOf(paras[i - 1]) + 1;
    if (adjacent && sentCounts[i] <= 1 && sentCounts[i - 1] <= 1) E("Back-to-back one-sentence paragraphs; merge them and add the connecting reasoning", paras[i].line);
  }
  for (const [i, p] of paras.entries()) {
    const wc = words(p.text).length;
    if (wc > 150) W(`Paragraph is ${wc} words; split it at a natural turn`, p.line);
    else if (sentCounts[i] === 2 && wc < 30) W(`Thin paragraph (${wc} words); develop it or merge it with a neighbor`, p.line);
  }

  // ---------- Sentences ----------
  const allSents = paras.flatMap((p) => sentences(p.text).map((s) => ({ s, line: p.line })));
  for (const { s, line } of allSents) {
    const n = words(s).length;
    if (n > 35) W(`Long sentence (${n} words): "${s.slice(0, 70)}..."`, line);
  }
  for (const p of paras) {
    const ss = sentences(p.text);
    let run = 0;
    for (const s of ss) {
      run = words(s).length <= 6 ? run + 1 : 0;
      if (run === 3) { E(`Staccato run of 3+ very short sentences ("${s}"); that rhythm reads as AI`, p.line); break; }
    }
    for (const s of ss) {
      const first = s.split(/[\s,]/)[0];
      if (EMPTY_OPENERS.includes(first)) W(`Empty transition opener "${first},"`, p.line);
      if (/^(so|but|and)?\s*(what|why|how)\b[^?]*\?$/i.test(s) && words(s).length <= 8) W(`Rhetorical question setup: "${s}"`, p.line);
    }
  }
  const avg = allSents.length ? allSents.reduce((a, x) => a + words(x.s).length, 0) / allSents.length : 0;

  // ---------- Language tells (anti-AI sections 3-5) ----------
  const bodyLines = body.split(/\r?\n/);
  let inFence = false;
  bodyLines.forEach((line, i) => {
    const ln = bodyStartLine + i;
    if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; return; }
    if (inFence) return;
    const lower = stripMd(line).toLowerCase();
    for (const b of BANNED) if (new RegExp(`(^|[^a-z])${esc(b)}([^a-z]|$)`).test(lower)) E(`AI phrase "${b}"; rewrite the sentence`, ln);
    for (const w of WATCH) if (new RegExp(`\\b${esc(w)}\\b`).test(lower)) W(`Watch word "${w}"; keep only if literal and necessary`, ln);
    if (/\b(it'?s|it’s|this is|that'?s|that’s) not (just |only |about )?[^.,;]{1,50}[,;—-]\s*(it'?s|it’s|but)\b/i.test(stripMd(line)))
      E('"It\'s not X, it\'s Y" construction; state the real claim directly', ln);
    if (/\bnot (just|only|merely) [^.]{1,50}, but\b/i.test(stripMd(line))) W('"Not just X, but Y" construction', ln);
    if (/—|\s--\s/.test(line)) W("Em dash; use a comma, colon, parentheses or a new sentence", ln);
    if (/\p{Extended_Pictographic}/u.test(line)) E("Emoji in post body", ln);
    if (/\[JON:|\bTODO\b|\bTKTK\b|\bTK\b|lorem ipsum/i.test(line)) E("Unresolved placeholder", ln);
  });
  const bolds = (body.match(/^\s*([-*+]|\d+[.)])\s+\*\*[^*]+:?\*\*:?/gm) || []).length;
  if (bolds > 5) W(`${bolds} bold-label bullets; that format reads as AI when it's the default. Use prose for ideas that connect`);
  const bangs = (stripMd(prose).match(/!/g) || []).length;
  if (bangs > 1) W(`${bangs} exclamation points; keep it to one at most`);

  // ---------- Links and images ----------
  const links = [...body.matchAll(/(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)];
  const internal = links.filter(([, , href]) => href.startsWith("/") || /^https?:\/\/(www\.)?jonofish\.com/.test(href));
  if (internal.length === 0) W("No internal links; link to at least one related post or page (e.g. /blog/..., /contact/)");
  for (const [, , href] of internal) {
    const p = href.replace(/^https?:\/\/(www\.)?jonofish\.com/, "").split(/[?#]/)[0];
    if (p && !p.endsWith("/") && !/\.[a-z0-9]+$/i.test(p)) W(`Internal link "${href}" should end with a trailing slash`);
    if (href.startsWith("http")) W(`Use a relative path for internal link "${href}"`);
    // Links to other posts must point at a post that exists and is live by this post's date.
    const m = p.match(/^\/blog\/([^/]+)\/?$/);
    if (m && m[1] !== "tag") {
      const target = path.join(path.dirname(file), `${m[1]}.md`);
      if (!fs.existsSync(target)) E(`Link to /blog/${m[1]}/, but content/posts/${m[1]}.md doesn't exist`);
      else {
        const t = parseFrontMatter(fs.readFileSync(target, "utf8")).data ?? {};
        if (t.draft === true) W(`Link to /blog/${m[1]}/, which is a draft`);
        // A later-dated target is fine once it's live (the README asks for forward links after posts go live).
        const todayLV = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
        if (String(t.date ?? "") > String(data.date ?? "") && String(t.date ?? "") > todayLV) E(`Link to /blog/${m[1]}/, which is dated ${t.date}, after this post (${data.date}); it isn't live yet, so it would be a broken link when this goes live`);
      }
    }
  }
  for (const [, text] of links) if (BAD_LINK_TEXT.includes(stripMd(text).trim().toLowerCase())) W(`Vague link text "${text}"; describe where the link goes`);
  for (const m of body.matchAll(/!\[([^\]]*)\]\(([^)]*)\)/g)) if (!m[1].trim()) E(`Image ${m[2]} has no alt text`);

  // ---------- Keyword placement ----------
  if (keyword) {
    const has = (s) => s.toLowerCase().includes(keyword);
    const first100 = words(paras.map((p) => p.text).join(" ")).slice(0, 100).join(" ");
    if (!has(title)) W(`Keyword "${keyword}" not in title`);
    if (!has(summary)) W(`Keyword "${keyword}" not in summary`);
    if (!has(first100)) W(`Keyword "${keyword}" not in the first 100 words`);
    if (!h2s.some((h) => has(h.text))) W(`Keyword "${keyword}" not in any H2 (a close variant is fine)`);
    const kwSlug = keyword.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const STOP = ["and", "the", "for", "how", "you", "your", "with", "are", "what", "why"];
    const slugHits = kwSlug.split("-").filter((w) => w.length >= 3 && !STOP.includes(w) && slug.split("-").includes(w));
    if (slugHits.length === 0) W(`Slug doesn't include the main words of the keyword "${keyword}"`);
    const occurrences = (stripMd(prose).toLowerCase().match(new RegExp(esc(keyword), "g")) || []).length;
    const density = wordCount ? (occurrences * keyword.split(/\s+/).length) / wordCount : 0;
    if (density > 0.025) W(`Keyword density ${(density * 100).toFixed(1)}%; over about 2.5% reads as stuffing`);
  }

  return {
    slug, errors, warns, draft: data.draft === true, date: String(data.date ?? ""),
    stats: { words: wordCount, readingMinutes: Math.max(1, Math.ceil(wordCount / 225)), paragraphs: paras.length, oneSentenceParas: singles.length, avgSentenceWords: Number(avg.toFixed(1)), h2: h2s.length, internalLinks: internal.length, externalLinks: links.length - internal.length },
  };
}

let files = process.argv.slice(2);
if (files.length === 0) {
  const dir = path.join(process.cwd(), "content", "posts");
  if (!fs.existsSync(dir)) { console.error("Usage: node check-content.mjs <post.md> [more.md ...]"); process.exit(2); }
  files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort().map((f) => path.join(dir, f));
}
let failed = false;
for (const f of files) {
  const r = checkPost(f);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());
  console.log(`\n=== ${r.slug}${r.draft ? " (draft)" : r.date > today ? ` (scheduled for ${r.date})` : ""}`);
  if (r.stats.words !== undefined) {
    const s = r.stats;
    console.log(`${s.words} words · ${s.readingMinutes} min · ${s.paragraphs} paragraphs (${s.oneSentenceParas} one-sentence) · avg sentence ${s.avgSentenceWords} words · ${s.h2} H2 · ${s.internalLinks} internal / ${s.externalLinks} external links`);
  }
  for (const e of r.errors) console.log(`  ERROR  ${e}`);
  for (const w of r.warns) console.log(`  warn   ${w}`);
  if (!r.errors.length && !r.warns.length) console.log("  clean");
  console.log(r.errors.length ? `  → ${r.errors.length} error(s): not ready to publish${r.draft ? " (draft, so not blocking the build)" : ""}` : `  → no errors${r.warns.length ? `; review ${r.warns.length} warning(s)` : ""}`);
  if (r.errors.length && !r.draft) failed = true;
}
process.exit(failed ? 1 : 0);
