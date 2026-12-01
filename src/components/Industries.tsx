import Link from "next/link";
import { profile } from "@/content/profile";
import { Section } from "./Section";

export function Industries() {
  return (
    <Section id="industries" title="Industries I've worked in" raised>
      <p className="mb-8 max-w-3xl text-muted">{profile.industriesIntro}</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.industries.map((i) => (
          <li key={i.title} className="rounded-lg border border-line bg-bg p-5">
            <h3 className="font-semibold text-accent">{i.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{i.detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm">
        <Link href="/experience/" className="text-accent underline underline-offset-4">
          Read the full experience story →
        </Link>
      </p>
    </Section>
  );
}
