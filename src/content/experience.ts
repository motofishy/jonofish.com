// Career history. Titles, dates and locations follow LinkedIn; stories are written
// from the résumé bullets (Search Atlas softened: no client name, no revenue %)
// and, for NTI, from Jon's own description. Do not add facts that aren't sourced.

export type Role = { title: string; start: string; end: string | null };
export type ChapterId = "las-vegas" | "louisville" | "greenville" | "knoxville";
export type Employer = {
  company: string;
  location?: string;
  chapter: ChapterId;
  roles: Role[]; // newest first
  story: string; // first-person narrative paragraph
};

/** City chapters for the Experience page, newest first. */
export const chapters: { id: ChapterId; city: string; years: string }[] = [
  { id: "las-vegas", city: "Las Vegas, Nevada", years: "2014 – present" },
  { id: "louisville", city: "Louisville, Kentucky", years: "2009 – 2014" },
  { id: "greenville", city: "Greenville, South Carolina", years: "2006 – 2009" },
  { id: "knoxville", city: "Knoxville, Tennessee", years: "2005" },
];

export const experience: Employer[] = [
  {
    company: "National Technical Institute",
    location: "Las Vegas, NV",
    chapter: "las-vegas",
    roles: [{ title: "Director of Marketing", start: "2026-08", end: null }],
    story:
      "I joined National Technical Institute as the company's first full-time, in-house marketing hire. I oversee our paid media, public relations, social media and SEO partnerships, and I'm a member of the executive team.",
  },
  {
    company: "Search Atlas (LinkGraph)",
    location: "Las Vegas, NV",
    chapter: "las-vegas",
    roles: [{ title: "Director of Search", start: "2024-06", end: "2026-07" }],
    story:
      "I led business development end to end, from discovery and proposals to strategy presentations and the close, and significantly grew the agency's recurring revenue in one year. I won the largest new national account in company history and managed it from pilot to full national rollout. Along the way I developed AEO and LLM visibility strategies for clients across multiple industries, used AI-assisted (vibe coding) workflows to speed up data analysis and reporting, mentored and trained new team members, and helped sell the Search Atlas SaaS platform with data-driven insights for prospects.",
  },
  {
    company: "BTV Marketing Group",
    location: "Las Vegas, NV",
    chapter: "las-vegas",
    roles: [{ title: "Client Services", start: "2023-01", end: "2024-05" }],
    story:
      "I owned client relationships and campaign oversight across SEO, paid media and web development. I built Looker Studio performance dashboards for SEO and PPC that made reporting transparent and actionable and helped keep clients, implemented GA4 and analytics infrastructure across the client portfolio, and developed SOWs and MSAs while supporting founder-led business development.",
  },
  {
    company: "Somerpointe Resorts",
    location: "Las Vegas, NV",
    chapter: "las-vegas",
    roles: [{ title: "Digital Campaign Manager", start: "2021-04", end: "2022-10" }],
    story:
      "Back at Somerpointe, I managed Meta Ads, Salesforce Marketing Cloud and our SEO vendor relationships to generate the largest new client lead pipeline in company history. I also led UX-driven site optimization experiments and website redesigns to improve conversion rates, and built and maintained performance dashboards in Datorama and Google Analytics.",
  },
  {
    company: "LinkGraph",
    location: "Las Vegas, NV",
    chapter: "las-vegas",
    roles: [{ title: "Digital Marketing Manager", start: "2020-03", end: "2021-04" }],
    story:
      "At a high-growth digital agency, I directed B2B SEO strategy, supported SaaS sales and generated inbound leads through paid media. I provided technical SEO consultation, led client acquisition calls, built link-building programs for client accounts, and oversaw analytics implementation with Google Tag Manager and Google Analytics.",
  },
  {
    company: "Somerpointe Resorts",
    location: "Las Vegas, NV",
    chapter: "las-vegas",
    roles: [{ title: "Digital Marketing Manager", start: "2016-09", end: "2020-03" }],
    story:
      "I built an internal lead generation pipeline through Facebook campaigns and iterative digital experiments, managed our SEO agency relationships, and ran performance-based site testing to improve organic acquisition.",
  },
  {
    company: "Ecommerce Innovations",
    location: "Las Vegas, NV",
    chapter: "las-vegas",
    roles: [{ title: "Director of Marketing", start: "2015-09", end: "2016-09" }],
    story:
      "I doubled sales within three months by deploying paid media and direct response strategies, oversaw our SEM and product listing ads agency, and developed content calendars with the brand teams.",
  },
  {
    company: "Station Casinos",
    location: "Las Vegas, NV",
    chapter: "las-vegas",
    roles: [{ title: "Director of Interactive Marketing", start: "2014-06", end: "2015-08" }],
    story:
      "I led SEO, SEM and paid media strategy for hotel bookings across Station Casinos' regional casino properties, and managed the social media and web design teams to keep the brand consistent at scale.",
  },
  {
    company: "Papa Johns",
    location: "Louisville, KY",
    chapter: "louisville",
    roles: [
      { title: "Digital Marketing Manager", start: "2013-06", end: "2014-05" },
      { title: "Digital Marketing Analyst", start: "2009-08", end: "2013-06" },
    ],
    story:
      "I started at Papa John's corporate as a digital marketing analyst and moved up to digital marketing manager. I directed national digital campaigns across the U.S. and Canada, managing a multi-million dollar budget and overseeing the digital elements of the NFL partnership. I managed the paid search agency relationship and Google Business Profiles for North American franchise locations, implemented DoubleClick, improved Google Analytics tracking across the ordering platforms, and supported franchisees' local marketing.",
  },
  {
    company: "Erwin-Penland Advertising",
    location: "Greenville, SC",
    chapter: "greenville",
    roles: [{ title: "Interactive Media Buyer", start: "2006-01", end: "2009-08" }],
    story:
      "Where my career started. As an early SEM and display specialist, I helped grow the agency's digital media billings from the ground up, managing search and display buys for national and regional brands including Verizon Wireless, Firehouse Subs, BF Goodrich and Uniroyal Tires.",
  },
  {
    company: "The Tombras Group",
    chapter: "knoxville",
    roles: [{ title: "Intern", start: "2005-08", end: "2005-12" }],
    story: "An agency internship where we built a new-business pitch for a recently opened Knoxville restaurant.",
  },
];

export const leadership = [
  { org: "Southern Nevada Climbers Coalition", role: "President (2023–2024) · Events Chair (2020–2023)", years: "2020–2024" },
  { org: "The Coopers (Louisville soccer supporters group)", role: "Marketing/PR Chair", years: "2013–2014" },
  { org: "Advertising Club, University of Tennessee", role: "Co-President", years: "2005" },
];

export const education = {
  school: "University of Tennessee–Knoxville",
  degree: "BA, Communications",
  years: "2001–2005",
};
