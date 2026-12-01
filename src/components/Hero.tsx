import Link from "next/link";
import { profile } from "@/content/profile";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="topo">
      <div className="mx-auto flex max-w-5xl flex-col-reverse items-start gap-8 px-4 py-16 sm:flex-row sm:items-center sm:px-6 sm:py-24">
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{profile.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{site.name}</h1>
          <p className="mt-3 text-lg">{profile.headline}</p>
          <p className="mt-3 max-w-xl text-muted">{profile.pitch}</p>
          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm">
            <a href="/contact/" className="rounded bg-accent px-4 py-2.5 font-semibold text-bg hover:brightness-110">Get in touch</a>
            <Link href="/blog/" className="text-muted hover:text-ink">Read the blog →</Link>
            <a href={site.linkedin} target="_blank" rel="me noopener noreferrer" className="text-muted hover:text-ink">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <div className="flex h-32 w-32 flex-none items-center justify-center overflow-hidden rounded-full border-[3px] border-accent bg-line text-3xl font-bold sm:h-40 sm:w-40">
          {profile.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.photo} alt={site.name} className="h-full w-full object-cover" />
          ) : (
            <span aria-hidden>{profile.initials}</span>
          )}
        </div>
      </div>
    </section>
  );
}
