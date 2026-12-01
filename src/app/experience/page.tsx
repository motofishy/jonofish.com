import type { Metadata } from "next";
import { chapters, experience, leadership, education } from "@/content/experience";
import { formatRange } from "@/lib/dates";
import { ogBase } from "@/content/site";

const TITLE = "Digital Marketing Experience: QSR, Casino, Education and E-commerce";
const DESCRIPTION =
  "Twenty-plus years of digital marketing across national QSR, automotive, resorts and casinos, e-commerce and education, from Greenville to Louisville to Las Vegas.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/experience/" },
  openGraph: { type: "profile", ...ogBase, url: "/experience/", title: TITLE, description: DESCRIPTION },
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Experience</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Twenty-plus years in digital marketing</h1>
      <p className="mt-4 text-muted">
        Client side and agency side, across restaurants, tires, casinos and resorts, e-commerce and education. Here it is
        city by city, newest first.
      </p>

      {chapters.map((c) => (
        <section key={c.id} aria-labelledby={`ch-${c.id}`} className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2">
            <h2 id={`ch-${c.id}`} className="text-2xl font-bold">{c.city}</h2>
            <span className="text-sm text-muted">{c.years}</span>
          </div>
          <div className="mt-6 space-y-10">
            {experience
              .filter((e) => e.chapter === c.id)
              .map((e) => (
                <article key={e.company + e.roles[0].start}>
                  <h3 className="text-lg font-semibold">{e.company}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {e.roles.map((r, i) => (
                      <span key={r.title + r.start}>
                        {i > 0 && " · "}
                        <span className="text-ink">{r.title}</span>, {formatRange(r.start, r.end)}
                      </span>
                    ))}
                  </p>
                  <p className="mt-3 leading-relaxed">{e.story}</p>
                </article>
              ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="glance" className="mt-16 rounded-lg bg-raised p-6">
        <h2 id="glance" className="text-xl font-bold">At a glance</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {experience.flatMap((e) =>
            e.roles.map((r) => (
              <li key={e.company + r.start} className="flex flex-wrap justify-between gap-x-4">
                <span><span className="font-medium">{r.title}</span> · {e.company}</span>
                <span className="text-muted">{formatRange(r.start, r.end)}</span>
              </li>
            )),
          )}
        </ul>
      </section>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <section aria-labelledby="leadership">
          <h2 id="leadership" className="mb-3 font-semibold">Leadership &amp; community</h2>
          <ul className="space-y-2 text-sm">
            {leadership.map((l) => (
              <li key={l.org}>
                <span className="font-medium">{l.org}</span>
                <br />
                <span className="text-muted">{l.role}</span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="education">
          <h2 id="education" className="mb-3 font-semibold">Education</h2>
          <p className="text-sm">
            <span className="font-medium">{education.school}</span>
            <br />
            <span className="text-muted">{education.degree} · {education.years}</span>
          </p>
        </section>
      </div>
    </div>
  );
}
