import { profile } from "@/content/profile";
import { Section } from "./Section";

export function WhatIDo() {
  return (
    <Section title="What I do">
      <p className="mb-8 max-w-3xl text-muted">{profile.summary}</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {profile.competencies.map((c) => (
          <div key={c.title} className="rounded-lg bg-raised p-5">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="mt-1 text-sm text-muted">{c.detail}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted"><span className="text-ink">Tools:</span> {profile.tools.join(" · ")}</p>
      <p className="mt-6 text-sm"><a href="/services/" className="text-accent hover:underline">Freelance services: audits, paid media, consulting and SEO →</a></p>
    </Section>
  );
}
