import { site } from "@/content/site";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

/**
 * llms.txt (https://llmstxt.org): a plain-Markdown summary of the site for AI tools.
 * Built at export time, so published posts are listed automatically. Keep the facts here
 * in step with the site copy: nothing in this file should claim more than the pages do.
 */
export function GET() {
  const posts = getAllPosts();
  const body = `# Jon Fish

> Jon Fish is a Las Vegas digital marketing leader with 20+ years on the agency and client side, covering paid media, Google Ads management, web analytics and SEO. He is Director of Marketing at National Technical Institute and takes on select freelance work: account audits, ongoing paid media management, marketing consulting and SEO.

Brands he has worked on include Verizon Wireless, BF Goodrich, Papa John's and Station Casinos. He writes about marketing as a field of work (SEO, AI search visibility, paid media, analytics, account ownership) and about his hobbies: tennis, motorcycles, hiking and climbing.

## Pages

- [Home](${site.url}/): who Jon is and what he does
- [Services](${site.url}/services/): freelance audits, paid media management, consulting and SEO, with common questions
- [Experience](${site.url}/experience/): career history and results
- [Blog](${site.url}/blog/): all posts, newest first
- [Contact](${site.url}/contact/): contact form for freelance and consulting inquiries

## Blog posts

${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}/): ${p.summary}`).join("\n")}

## Optional

- [RSS feed](${site.url}/feed.xml)
- [Sitemap](${site.url}/sitemap.xml)
- [LinkedIn](${site.linkedin})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
