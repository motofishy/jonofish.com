import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { WhatIDo } from "@/components/WhatIDo";
import { LatestWriting } from "@/components/LatestWriting";
import { OutsideWork } from "@/components/OutsideWork";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { site, ogBase } from "@/content/site";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    ...ogBase,
    url: "/",
    title: `${site.name} | Digital Marketing Leader`,
    description: site.description,
  },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Director of Marketing",
  worksFor: { "@type": "Organization", name: "National Technical Institute" },
  address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", addressCountry: "US" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Tennessee, Knoxville" },
  knowsAbout: profile.competencies.map((c) => c.title),
  sameAs: [site.linkedin],
};

export default function Home() {
  const posts = getAllPosts();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <Hero />
      <Experience />
      <WhatIDo />
      <LatestWriting posts={posts} />
      <OutsideWork tagsWithPosts={new Set(getAllTags(posts))} />
    </>
  );
}
