export const site = {
  url: "https://jonofish.com",
  name: "Jon Fish",
  shortName: "jonofish.com",
  description:
    "Jon Fish is a Las Vegas digital marketing leader with 20+ years on the agency and client side: search, paid media, analytics and martech.",
  title: "Jon Fish | Digital Marketing Leader in Las Vegas",
  linkedin: "https://www.linkedin.com/in/jonathanfish/",
  // Public Web3Forms access key (designed to be public). Jon creates it in Task 5.
  web3formsKey: "c54f70b7-01b0-43e2-9967-02753158988b",
} as const;

/** Social-card title for an inner page: "Blog" -> "Blog | Jon Fish". */
export const socialTitle = (title: string) => `${title} | ${site.name}`;

// Next.js replaces (does not merge) a parent's openGraph, so every page spreads this into its own.
export const ogBase = {
  siteName: site.shortName,
  images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
};
