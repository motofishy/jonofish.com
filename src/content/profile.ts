export type Hobby = { tag: string; label: string; blurb?: string; image: string | null; imageAlt?: string; href?: string };

export const profile = {
  initials: "JF",
  photo: "/images/jon.jpg" as string | null,
  eyebrow: "Digital marketing · 20+ years · Las Vegas",
  headline: "Director of Marketing at National Technical Institute, taking select freelance work in paid media, analytics and SEO",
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
  // Home page "Industries" section. Every line is sourced from the résumé / LinkedIn / Jon.
  industriesIntro:
    "Twenty-plus years in digital marketing, on both the client side and the agency side. These are the industries I've worked in-house or led campaigns for, and at Search Atlas (LinkGraph) and BTV Marketing Group I've run search and paid media for clients across many more.",
  industries: [
    {
      title: "National & regional QSR",
      detail:
        "Directed national digital campaigns for Papa John's across the U.S. and Canada, including the digital elements of its NFL partnership, after buying search and display media for brands like Firehouse Subs at the agency.",
    },
    {
      title: "Automotive & tires",
      detail: "Managed search and display buys for BF Goodrich and Uniroyal Tires as an early SEM and display specialist at Erwin-Penland.",
    },
    {
      title: "Resorts & casinos",
      detail:
        "Led SEO, SEM and paid media for hotel bookings across Station Casinos' regional properties, then built the largest new client lead pipeline in Somerpointe Resorts' history.",
    },
    {
      title: "Education",
      detail:
        "National Technical Institute's first full-time, in-house marketing hire, overseeing paid media, PR, social and SEO partnerships as part of the executive team.",
    },
    {
      title: "E-commerce",
      detail: "Doubled sales within three months at Ecommerce Innovations with paid media and direct response.",
    },
  ],
  // Home page "From Greenville to Las Vegas" section, oldest first. Written from Jon's own notes (2026-12-01).
  journey: [
    {
      city: "Greenville, South Carolina",
      years: "2006 – 2009",
      text: "After college at the University of Tennessee, Knoxville, I moved to Greenville for a position at Erwin-Penland, where I helped grow the agency's digital media business as an early search and display specialist. Greenville is also where I picked up rock climbing, and where weekend trips to Asheville, North Carolina became my hobby time.",
    },
    {
      city: "Louisville, Kentucky",
      years: "2009 – 2014",
      text: "An opportunity came up to join the marketing department at Papa John's corporate office, so I moved to Louisville. That's where I met my now-wife. Outside work, I was marketing and PR chair for The Coopers, a supporters group set on proving Louisville could support professional soccer.",
    },
    {
      city: "Las Vegas, Nevada",
      years: "2014 – present",
      text: "We got married in Las Vegas, and during the honeymoon I interviewed for a position at Station Casinos. The offer came through, and we moved across the country. Since then I've held several marketing roles here, and built a community of people who love the outdoors, whether that's tennis, hiking, climbing or scrambling.",
    },
  ],
  // Priority order is fixed by Jon: tennis, motorcycles, hiking, climbing.
  hobbies: [
    {
      tag: "tennis",
      label: "Tennis",
      image: "/images/hobbies/tennis.webp",
      imageAlt: "Jon Fish with a tennis racket and his 2026 USTA League Intermountain Section Champion medal",
    },
    {
      tag: "moto",
      label: "Motorcycles",
      image: "/images/hobbies/moto.webp",
      imageAlt: "Jon's yellow and gray Suzuki adventure motorcycle parked at an overlook in Red Rock Canyon",
    },
    {
      tag: "hiking",
      label: "Hiking",
      image: "/images/hobbies/hiking.webp",
      imageAlt: "A small black dog hopping down a red sandstone ledge beside a prickly pear cactus on a desert hike",
    },
    {
      tag: "climbing",
      label: "Climbing",
      blurb: "Past president, Southern Nevada Climbers Coalition",
      image: "/images/hobbies/climbing.webp",
      imageAlt: "Jon Fish sport climbing on red and white sandstone in Red Rock Canyon",
    },
  ] as Hobby[],
};
