import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

type HNode = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: HNode[]; value?: string };

/**
 * Images: lazy-load every one, and turn a paragraph holding only an image with a title,
 * `![alt](/images/x.webp "Caption")`, into <figure> with a <figcaption>.
 */
export function rehypeFigures() {
  return (tree: HNode) => {
    const walk = (node: HNode) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type === "element" && child.tagName === "img") {
          child.properties = { ...child.properties, loading: "lazy", decoding: "async" };
        }
        if (child.type === "element" && child.tagName === "p" && child.children) {
          const els = child.children.filter((c) => !(c.type === "text" && !c.value?.trim()));
          const img = els[0];
          if (els.length === 1 && img.type === "element" && img.tagName === "img" && img.properties?.title) {
            const caption = String(img.properties.title);
            const { title: _title, ...props } = img.properties; // eslint-disable-line @typescript-eslint/no-unused-vars
            return {
              type: "element",
              tagName: "figure",
              properties: {},
              children: [
                { ...img, properties: { ...props, loading: "lazy", decoding: "async" } },
                { type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: caption }] },
              ],
            };
          }
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}

export async function renderMarkdown(md: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeFigures)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: "wrap" })
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(md);
  return String(file);
}
