export type Hobby = { tag: string; label: string; blurb?: string; image: string | null; href?: string };

export const profile = {
  initials: "JF",
  photo: null as string | null, // set to "/images/jon.jpg" once Jon supplies a headshot
  eyebrow: "Digital marketing · 20+ years · Las Vegas",
  headline: "Director of Marketing at National Technical Institute",
  pitch:
    "Working to help grow businesses I believe in, with experience on both the agency side and the client side.",
  summary:
    "Analytics, SEM, SEO, ROI analysis, social media advertising and website optimization. Basically a jack of all trades in the digital space (except for graphic design).",
  competencies: [
    { title: "Search & AI visibility", detail: "SEO · AEO · LLM visibility · SEM" },
    { title: "Paid media", detail: "Strategy and management across search, social, display and video" },
    { title: "Analytics & martech", detail: "GA4 · Tag Manager · dashboards · ROI analysis" },
  ],
  tools: [
    "GA4", "Google Tag Manager", "Google Ads", "Meta Ads", "Looker Studio", "Search Atlas", "Ahrefs",
    "SEMrush", "BrightEdge", "Salesforce", "Salesforce Marketing Cloud", "HubSpot", "Datorama", "WordPress", "Shopify",
  ],
  // Priority order is fixed by Jon: tennis, motorcycles, hiking, climbing.
  hobbies: [
    { tag: "tennis", label: "Tennis", image: null },
    { tag: "moto", label: "Motorcycles", image: null },
    { tag: "hiking", label: "Hiking", image: null },
    { tag: "climbing", label: "Climbing", blurb: "Past president, Southern Nevada Climbers Coalition", image: null },
  ] as Hobby[],
};
