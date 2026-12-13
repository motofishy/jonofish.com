# Anti-AI voice sweep

Run this on every draft after it's written and before it's called ready. `scripts/check-content.mjs` (`npm run check:content`) catches the mechanical tells; the rest need a careful read. Fix what you find by rewriting the sentence or paragraph, not by swapping one buzzword for a synonym.

## 1. Choppy, short paragraphs

AI drafts love one-sentence paragraphs stacked down the page for fake drama. Blog posts on this site use developed paragraphs.

- A body paragraph should usually be 3 to 5 sentences (roughly 50 to 130 words).
- **At most one** single-sentence paragraph per post, and only when it is doing real work.
- **Never** two single-sentence paragraphs in a row.
- Watch the other extreme too: a paragraph over about 150 words should probably be split at a natural turn in the argument.
- Lists, headings, quotes and code blocks don't count as paragraphs, but don't use bullet lists to dodge writing connected prose. If the items have reasons and relationships between them, write a paragraph.

**Fix:** merge the fragments into one paragraph and add the reasoning that connects them.

## 2. Hollow declarative statements

Short, confident lines that sound profound and say nothing, or don't hold up when you think about them for five seconds.

Examples to cut or rewrite:

- "Data is the new oil." / "Content is king." / "Attention is the new currency."
- "That's the game." / "And that changes everything." / "Let that sink in."
- "SEO isn't dead. It's evolving."
- "The answer? Strategy."
- "Marketing is a mindset."
- "Here's the thing." / "Here's the truth." / "Here's the kicker."
- Staccato runs: "It's fast. It's cheap. It works."

**Test:** can the reader act on it, verify it or disagree with it in a specific way? If not, it's filler. Replace it with the concrete claim underneath ("Our cost per lead fell 30% when we moved budget from display to branded search") or delete it.

## 3. AI sentence structures

| Pattern | Example | Fix |
|---|---|---|
| "It's not X, it's Y" / "not just X, but Y" | "It's not about traffic, it's about intent." | State the actual claim: "Traffic that doesn't match intent rarely converts." |
| Rhetorical question then answer | "So what does this mean? It means..." | Just say what it means. |
| Reflexive groups of three | "faster, smarter and more efficient" | Keep only the items that are true and specific. Two is fine. One is fine. |
| Colon reveal | "The secret: consistency." | Write a full sentence with the reasoning. |
| "Whether you're a X or a Y..." opener | "Whether you're a seasoned marketer or just starting out..." | Name the actual reader, or cut it. |
| Empty transition openers | "Moreover," "Furthermore," "Additionally," "Ultimately," "In conclusion," | Use a real logical connector or none. |
| Hedge stacks | "This can potentially help in some cases" | Commit, or say exactly when it applies. |
| "Imagine..." openers | "Imagine a world where your ads..." | Open with a real situation or a direct answer. |
| Recap endings | "In summary, we've explored..." | End with a takeaway, next step or question for the reader. |

## 4. AI vocabulary

The script flags these. Treat each hit as a prompt to rewrite, not an automatic ban. Some (like "leverage" or "landscape") have literal uses that are fine.

**Always rewrite:** delve, tapestry, testament to, ever-evolving, ever-changing landscape, in today's fast-paced, in today's digital age, navigate the complexities, unlock the power/potential, unleash, game-changer, game-changing, paradigm shift, revolutionize, supercharge, elevate your, embark, realm, myriad, plethora, bustling, vibrant, seamless/seamlessly, cutting-edge, state-of-the-art, holistic, synergy, it's important to note, it's worth noting, let's dive in, dive deep, deep dive, buckle up, look no further, at the end of the day, in conclusion, let that sink in, without further ado, stands as, serves as a, a rich tapestry, treasure trove, harness the power, foster, nuanced, intricate, underscores, showcasing, pivotal, crucial role, plays a vital role, robust, empower, transformative, meticulous, commendable, spoiler alert.

**Watch (fine when literal or rare):** leverage, landscape, journey, unlock, navigate, crucial, vital, key (as an adjective), streamline, optimize, ecosystem, actionable, impactful.

## 5. Formatting tells

- **Bold-label bullets everywhere** ("**Speed:** Pages load faster..."). Fine once in a post for a true list of named items; not as the default way to present ideas.
- **Em dashes.** Avoid them entirely in posts.
- **Too many headings.** A 900-word post rarely needs more than four H2s. Headings shouldn't sit on top of a single short paragraph.
- **Emoji, exclamation points.** No emoji. At most one exclamation point per post.
- **Title Case Headings.** Use sentence case.
- **Summary boxes and "Key takeaways" lists** at the top or bottom. Skip them unless Jon asks.

## 6. Read-aloud test

Read the draft out loud (or imagine Jon reading it to a colleague). Flag any sentence he wouldn't actually say. Common hits: anything that sounds like a LinkedIn hook, a motivational poster, or a product launch email.

## 7. Specificity check

For each section, ask: is there at least one concrete detail here (a number, a tool, a named situation, an example, a step)? A section with none is probably generic and could have been written by anyone. Add a real detail from Jon's experience, mark a `[JON: ...]` placeholder, or cut the section.
