export type Role = { title: string; start: string; end: string | null; location?: string; bullets?: string[] };
export type Employer = { company: string; location?: string; bullets?: string[]; roles: Role[] };

/** Employers shown before the "Show earlier roles" toggle. */
export const FEATURED_EMPLOYERS = 4;

export const experience: Employer[] = [
  {
    company: "National Technical Institute",
    location: "Las Vegas, NV",
    roles: [{
      title: "Director of Marketing", start: "2026-08", end: null,
      bullets: [
        "First full-time, in-house marketing hire at the company",
        "Oversee paid media, public relations, social media and SEO partnerships",
        "Member of the executive team",
      ],
    }],
  },
  {
    company: "Search Atlas (LinkGraph)",
    location: "Las Vegas, NV",
    roles: [{
      title: "Director of Search", start: "2024-06", end: "2026-07",
      bullets: [
        "Led end-to-end business development (discovery, proposals, strategy presentations and close), significantly growing agency recurring revenue in one year",
        "Won the largest new national account in company history and managed it from pilot to full national rollout",
        "Developed and executed AEO/LLM visibility strategies for clients across multiple industries, positioning the agency as a leader in next-generation search",
        "Leveraged AI-assisted (vibe coding) workflows to dramatically accelerate data analysis and reporting cycles",
        "Mentored and trained new team members on SEO strategy and agency processes; partnered with account management on upsell development and closing",
        "Collaborated on SaaS platform sales and leveraged Search Atlas to surface data-driven insights for prospective clients",
      ],
    }],
  },
  {
    company: "BTV Marketing Group",
    location: "Las Vegas, NV",
    roles: [{
      title: "Client Services", start: "2023-01", end: "2024-05",
      bullets: [
        "Owned client relationships and campaign oversight across SEO, paid media and web development service lines",
        "Built Looker Studio performance dashboards for SEO and PPC, improving client retention through transparent, actionable reporting",
        "Implemented GA4 and analytics infrastructure across the client portfolio; developed SOWs and MSAs, and supported founder-led business development",
      ],
    }],
  },
  {
    company: "Somerpointe Resorts",
    location: "Las Vegas, NV",
    roles: [{
      title: "Digital Campaign Manager", start: "2021-04", end: "2022-10",
      bullets: [
        "Managed Meta Ads, Salesforce Marketing Cloud and SEO vendor relationships to generate the largest new client lead pipeline in company history",
        "Led UX-driven site optimization experiments and website redesigns to improve conversion rates",
        "Built and maintained marketing performance dashboards in Datorama and Google Analytics",
      ],
    }],
  },
  {
    company: "LinkGraph",
    location: "Las Vegas, NV",
    roles: [{
      title: "Digital Marketing Manager", start: "2020-03", end: "2021-04",
      bullets: [
        "Directed B2B SEO strategy, SaaS sales support and inbound lead generation through paid media for a high-growth digital agency",
        "Provided technical SEO consultation, led client acquisition calls and built link-building programs for client accounts",
        "Oversaw analytics implementation via Google Tag Manager and Google Analytics",
      ],
    }],
  },
  {
    company: "Somerpointe Resorts",
    location: "Las Vegas, NV",
    roles: [{
      title: "Digital Marketing Manager", start: "2016-09", end: "2020-03",
      bullets: [
        "Built an internal lead generation pipeline through Facebook campaigns and iterative digital experiments",
        "Managed SEO agency relationships and ran performance-based site testing to improve organic acquisition",
      ],
    }],
  },
  {
    company: "Ecommerce Innovations",
    location: "Las Vegas, NV",
    roles: [{
      title: "Director of Marketing", start: "2015-09", end: "2016-09",
      bullets: [
        "Doubled sales within 3 months by deploying paid media and direct response strategies",
        "Oversaw the SEM/PLA agency and developed content calendars with brand teams",
      ],
    }],
  },
  {
    company: "Station Casinos",
    location: "Las Vegas, NV",
    roles: [{
      title: "Director of Interactive Marketing", start: "2014-06", end: "2015-08",
      bullets: [
        "Led SEO, SEM and paid media strategy for hotel bookings across regional casino properties",
        "Managed social media and web design teams to ensure consistent brand execution at scale",
      ],
    }],
  },
  {
    company: "Papa Johns",
    location: "Louisville, KY",
    bullets: [
      "Directed national digital campaigns across the U.S. and Canada, managing a multi-million dollar budget and overseeing the digital elements of the NFL partnership",
      "Managed the paid search agency relationship and Google Business Profiles for North American franchise locations",
      "Implemented DoubleClick and improved GA tracking across ordering platforms; supported franchisee local marketing efforts",
    ],
    roles: [
      { title: "Digital Marketing Manager", start: "2013-06", end: "2014-05" },
      { title: "Digital Marketing Analyst", start: "2009-08", end: "2013-06" },
    ],
  },
  {
    company: "Erwin-Penland Advertising",
    location: "Greenville, SC",
    roles: [{
      title: "Interactive Media Buyer", start: "2006-01", end: "2009-08",
      bullets: [
        "Grew agency digital media billings from the ground up as an early SEM and display specialist",
        "Managed SEM and display buys for national and regional brands including Verizon Wireless, Firehouse Subs, BF Goodrich and Uniroyal Tires",
      ],
    }],
  },
  {
    company: "The Tombras Group",
    roles: [{
      title: "Intern", start: "2005-08", end: "2005-12",
      bullets: ["Agency internship that built a new-business pitch for a recently opened Knoxville restaurant"],
    }],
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
