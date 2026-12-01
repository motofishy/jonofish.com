import { experience, FEATURED_EMPLOYERS, leadership, education, type Employer } from "@/content/experience";
import { formatRange } from "@/lib/dates";
import { Section } from "./Section";

function EmployerEntry({ e, current }: { e: Employer; current: boolean }) {
  return (
    <li className="relative pb-8 pl-6">
      <span className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ${current ? "bg-accent" : "bg-line"}`} aria-hidden />
      <h3 className="text-lg font-semibold">{e.company}</h3>
      {e.location && <p className="text-sm text-muted">{e.location}</p>}
      {e.roles.map((r) => (
        <div key={r.title + r.start} className="mt-2">
          <p className="flex flex-wrap justify-between gap-x-4">
            <span className="font-medium">{r.title}</span>
            <span className="text-sm text-muted">{formatRange(r.start, r.end)}</span>
          </p>
          {r.bullets && (
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-muted">
              {r.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          )}
        </div>
      ))}
      {e.bullets && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
          {e.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}
    </li>
  );
}

export function Experience() {
  const featured = experience.slice(0, FEATURED_EMPLOYERS);
  const earlier = experience.slice(FEATURED_EMPLOYERS);
  return (
    <Section id="experience" title="Experience" raised>
      <ol className="border-l-2 border-line">
        {featured.map((e, i) => <EmployerEntry key={e.company + i} e={e} current={i === 0} />)}
      </ol>
      <details className="group">
        <summary className="cursor-pointer list-none pl-6 text-sm font-medium text-accent">
          <span className="group-open:hidden">+ Show earlier roles ({earlier.map((e) => e.company).filter((c, i, a) => a.indexOf(c) === i).length} employers)</span>
          <span className="hidden group-open:inline">− Hide earlier roles</span>
        </summary>
        <ol className="mt-6 border-l-2 border-line">
          {earlier.map((e, i) => <EmployerEntry key={e.company + i} e={e} current={false} />)}
        </ol>
      </details>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 font-semibold">Leadership &amp; community</h3>
          <ul className="space-y-2 text-sm">
            {leadership.map((l) => (
              <li key={l.org}><span className="font-medium">{l.org}</span><br /><span className="text-muted">{l.role}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Education</h3>
          <p className="text-sm"><span className="font-medium">{education.school}</span><br /><span className="text-muted">{education.degree} · {education.years}</span></p>
        </div>
      </div>
    </Section>
  );
}
