export const site = {
  url: "https://jonofish.com",
  name: "Jon Fish",
  shortName: "jonofish.com",
  description:
    "Jon Fish is a Las Vegas digital marketing leader with 20+ years on the agency and client side, offering freelance paid media, analytics and SEO.",
  title: "Digital Marketing Leader in Las Vegas | Jon Fish",
  linkedin: "https://www.linkedin.com/in/jonathanfish/",
  youtube: "https://www.youtube.com/@MotoFishy",
  github: "https://github.com/motofishy",
  // Person schema "knowsAbout": specific skills Jon has done for a living (see /experience/ and /services/).
  knowsAbout: [
    "Google Ads management",
    "Paid media management",
    "Meta Ads",
    "Conversion tracking",
    "Web analytics",
    "Google Analytics 4",
    "Google Tag Manager",
    "Looker Studio dashboards",
    "Search engine optimization",
    "Answer engine optimization",
  ],
  // Public Web3Forms access key (designed to be public). Jon creates it in Task 5.
  web3formsKey: "c54f70b7-01b0-43e2-9967-02753158988b",
} as const;

// Next.js replaces (does not merge) a parent's openGraph, so every page spreads this into its own.
export const ogBase = {
  siteName: site.shortName,
  images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
};
