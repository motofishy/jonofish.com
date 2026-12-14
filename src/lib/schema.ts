import { site } from "@/content/site";
import { profile } from "@/content/profile";

/** Stable ids so every page's JSON-LD points at the same person and website. */
export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

/** Short reference to Jon, for author/publisher/provider fields. */
export const personRef = { "@type": "Person", "@id": PERSON_ID, name: site.name, url: site.url } as const;

/** Full Person entity (home page). Keep every fact in step with the site copy. */
export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.name,
  url: site.url,
  image: `${site.url}${profile.photo ?? "/og.png"}`,
  description: site.description,
  jobTitle: "Director of Marketing",
  worksFor: { "@type": "Organization", name: "National Technical Institute" },
  address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", addressCountry: "US" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Tennessee, Knoxville" },
  knowsAbout: site.knowsAbout,
  sameAs: [site.linkedin, site.youtube, site.github],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: site.shortName,
  url: site.url,
  inLanguage: "en-US",
  author: personRef,
  publisher: personRef,
};
