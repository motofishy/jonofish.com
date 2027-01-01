import type { Metadata } from "next";
import Link from "next/link";
import { faqs, ownershipNote, services, servicesIntro } from "@/content/services";
import { site, ogBase } from "@/content/site";
import { personRef } from "@/lib/schema";
import { getAllPosts } from "@/lib/posts";

const TITLE = "Freelance Google Ads, Paid Media and SEO Services";
const DESCRIPTION =
  "Freelance Google Ads audits, paid media management, marketing consulting and SEO from Jon Fish, a Las Vegas marketer with 20+ years of experience.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services/" },
  openGraph: { type: "website", ...ogBase, url: "/services/", title: TITLE, description: DESCRIPTION },
};

const URL = `${site.url}/services/`;

const servicesLd = {
  "@context": "https://schema.org",
  "@graph": services.map((s) => ({
    "@type": "Service",
    "@id": `${URL}#${s.id}`,
    name: s.name,
    description: s.summary,
    provider: personRef,
    areaServed: "US",
    url: `${URL}#${s.id}`,
  })),
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function ServicesPage() {
  const live = getAllPosts();
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Services</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Freelance paid media, analytics and SEO</h1>
      <p className="mt-4 text-muted">{servicesIntro}</p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.id} className="rounded-lg bg-raised p-4">
            <a href={`#${s.id}`} className="font-semibold hover:text-accent">{s.name}</a>
            <p className="mt-1 text-sm text-muted">{s.summary}</p>
          </li>
        ))}
      </ul>

      {services.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`h-${s.id}`} className="mt-14 scroll-mt-24">
          <h2 id={`h-${s.id}`} className="border-b border-line pb-2 text-2xl font-bold">{s.name}</h2>
          {s.body.map((p, i) => (
            <p key={i} className="mt-4 text-muted">{p}</p>
          ))}
          {(() => {
            const reading = (s.reading ?? []).map((slug) => live.find((p) => p.slug === slug)).filter((p) => p !== undefined);
            return reading.length > 0 ? (
              <p className="mt-4 text-sm text-muted">
                Related reading:{" "}
                {reading.map((p, i) => (
                  <span key={p.slug}>{i > 0 && " · "}<Link href={`/blog/${p.slug}/`} className="text-accent hover:underline">{p.title}</Link></span>
                ))}
              </p>
            ) : null;
          })()}
        </section>
      ))}

      <section aria-labelledby="h-ownership" className="mt-14 rounded-lg border border-accent/40 p-5">
        <h2 id="h-ownership" className="text-xl font-bold">You own your accounts</h2>
        <p className="mt-3 text-muted">{ownershipNote}</p>
      </section>

      <section aria-labelledby="h-faq" className="mt-14">
        <h2 id="h-faq" className="border-b border-line pb-2 text-2xl font-bold">Common questions</h2>
        {faqs.map((f) => (
          <div key={f.q} className="mt-6">
            <h3 className="text-lg font-semibold">{f.q}</h3>
            <p className="mt-2 text-muted">{f.a}</p>
          </div>
        ))}
      </section>

      <div className="mt-14 rounded-lg bg-raised p-6">
        <h2 className="text-xl font-bold">Let&apos;s talk about your marketing</h2>
        <p className="mt-2 text-muted">
          Tell me about your business and what you&apos;re running now. You can also read more about my background on
          the <Link href="/experience/" className="text-accent underline underline-offset-4">experience page</Link> or in my{" "}
          <Link href="/blog/digital-marketing-freelancer/" className="text-accent underline underline-offset-4">introduction post</Link>.
        </p>
        <a href="/contact/" className="mt-5 inline-block rounded bg-accent px-4 py-2.5 font-semibold text-bg hover:brightness-110">
          Get in touch
        </a>
      </div>
    </div>
  );
}
