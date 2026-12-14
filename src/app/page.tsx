import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Industries } from "@/components/Industries";
import { Journey } from "@/components/Journey";
import { WhatIDo } from "@/components/WhatIDo";
import { LatestWriting } from "@/components/LatestWriting";
import { OutsideWork } from "@/components/OutsideWork";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { site, ogBase } from "@/content/site";
import { personLd, websiteLd } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    ...ogBase,
    url: "/",
    title: site.title,
    description: site.description,
  },
};


export default function Home() {
  const posts = getAllPosts();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
      <Hero />
      <Industries />
      <Journey />
      <WhatIDo />
      <LatestWriting posts={posts} />
      <OutsideWork tagsWithPosts={new Set(getAllTags(posts))} />
    </>
  );
}
