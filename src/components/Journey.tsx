import { profile } from "@/content/profile";
import { Section } from "./Section";

export function Journey() {
  return (
    <Section id="journey" title="From Greenville to Las Vegas">
      <ol className="grid gap-6 md:grid-cols-3">
        {profile.journey.map((stop, i) => (
          <li key={stop.city} className="relative rounded-lg bg-raised p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Stop {i + 1} · {stop.years}
            </p>
            <h3 className="mt-2 text-lg font-semibold">{stop.city}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{stop.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
