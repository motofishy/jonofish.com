// /services/ page copy. Every claim here comes from Jon's résumé, the experience page or his own notes
// (see the digital-marketing-freelancer post). Don't add prices, turnaround times or results he hasn't given.

/** `reading`: slugs of related posts. The page shows only the ones already published, so scheduled posts can be listed ahead of time. */
export type Service = { id: string; name: string; summary: string; body: string[]; reading?: string[] };
export type Faq = { q: string; a: string };

export const servicesIntro =
  "I'm Jon Fish, a Las Vegas digital marketer with more than 20 years on both the agency side and the client side. Alongside my role as Director of Marketing at National Technical Institute, I take on freelance work in four areas: ad account and tracking audits, ongoing paid media management, marketing consulting and SEO. I've done this work for national brands like Verizon Wireless, BF Goodrich, Papa John's and Station Casinos, and for growing companies running lead generation and e-commerce.";

export const services: Service[] = [
  {
    id: "audits",
    reading: ["google-ads-audit-checklist", "own-your-google-ads-account", "marketing-account-ownership-checklist"],
    name: "Google Ads and tracking audits",
    summary: "A full review of your ad accounts and the conversion tracking behind them, with a clear list of what to fix first.",
    body: [
      "An audit starts with the tracking, because every bidding decision a platform makes depends on it. I check whether your conversions measure real leads or sales, whether anything is counted twice or missed, and whether GA4, Google Tag Manager and your ad platforms agree with each other. Then I look at account structure, budgets and search terms to see where spend goes and whether it reaches the searches that produce customers.",
      "On a recent account takeover, I audited every ad account and all of the tracking, then fixed each conversion tracking issue so the platforms were optimizing toward real leads. I also traced ad conversions through to actual customers in the CRM, so spend could be judged on the customers it produced. I follow the same process whenever I look at a new account. If your project sounds like a good fit, I'm happy to review your account for free and tell you what I find, with no commitment to ongoing management. I can't promise to take on every request.",
    ],
  },
  {
    id: "paid-media",
    reading: ["hire-freelance-ppc-manager", "high-intent-keywords"],
    name: "Ongoing paid media management",
    summary: "Day-to-day management of Google Ads, Meta Ads and other paid channels, measured against leads and sales.",
    body: [
      "I've planned and managed paid media across search, social, display and video since 2006, from national budgets at Papa John's to lead generation for resorts and e-commerce sales. At Ecommerce Innovations, paid media and direct response campaigns doubled sales within three months. At Somerpointe Resorts, Meta Ads campaigns built the largest new client lead pipeline in the company's history.",
      "Ongoing management means the account gets steady attention instead of a monthly glance. I set up reporting that checks budget and conversion goals every day, including month-to-date progress toward each goal, so problems show up early. You'll always know what was spent, what it produced and what I'm changing next.",
    ],
  },
  {
    id: "consulting",
    reading: ["freelance-marketer-vs-agency", "own-your-google-ads-account"],
    name: "Marketing consulting",
    summary: "A second opinion from someone who has hired agencies and worked inside them.",
    body: [
      "I've managed agency relationships from the client side at Papa John's, Somerpointe Resorts and National Technical Institute, and I've run accounts from the agency side at Erwin-Penland, BTV Marketing Group and Search Atlas. That gives me a practical view of how agencies report on their work and where reporting can hide problems. Consulting is a good fit if you want an outside review of your agency's work, help planning a channel mix or a sounding board for a marketing team.",
    ],
  },
  {
    id: "seo",
    reading: ["seo-fundamentals-ai-search-visibility", "aeo-geo-what-actually-works", "high-intent-keywords"],
    name: "SEO and AI search visibility",
    summary: "Technical SEO, content strategy and visibility in AI answers from tools like ChatGPT and Google's AI Overviews.",
    body: [
      "SEO has run alongside paid search for most of my career. At Station Casinos I led SEO with SEM and paid media for hotel bookings, at LinkGraph I directed B2B SEO strategy and technical SEO consulting, and at Search Atlas I developed AEO and LLM visibility strategies for clients across several industries. The fundamentals haven't changed much: AI search tools lean on pages that are crawlable, fast, clearly structured and written by someone with real experience.",
    ],
  },
];

export const ownershipNote =
  "One rule applies to every engagement: you own your accounts and your data. Your Google Ads account, analytics properties, tag manager container and website stay in your name, and I work in them as a user you can remove at any time. If we stop working together, nothing has to be handed back, because it was never mine.";

export const faqs: Faq[] = [
  {
    q: "Do you work as a full-time agency?",
    a: "No. I'm Director of Marketing at National Technical Institute, and I take on freelance projects that interest me alongside that role. That keeps my client list small and means you work with me directly, not with a junior account manager.",
  },
  {
    q: "Do you do one-time audits?",
    a: "I'm open to talking about one. If your project interests me, I'm happy to look at your Google Ads or analytics setup for free and tell you what I'd fix first. There are no guarantees I'll take every account on, and you're free to run any fixes yourself or with your current agency.",
  },
  {
    q: "Which platforms do you work in?",
    a: "Mostly Google Ads, Meta Ads, GA4, Google Tag Manager and Looker Studio, along with CRMs like Salesforce and HubSpot for tracking leads through to customers. I've also worked with Datorama, Ahrefs, SEMrush, BrightEdge, WordPress and Shopify.",
  },
  {
    q: "Who owns the ad accounts and data?",
    a: "You do, always. Accounts are created in your name or stay in your name, and I'm added as a user. You keep full access to everything during and after our work together.",
  },
  {
    q: "How do we get started?",
    a: "Send a note through the contact form. Tell me a little about your business, what you're running now and what isn't going the way you want, and I'll tell you honestly whether I'm the right fit.",
  },
];
