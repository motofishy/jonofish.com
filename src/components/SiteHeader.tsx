import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="Jon Fish, home" className="shrink-0">
          {/* MotoFishy logo, recolored for the dark header. Source: BA-Rev1-MotoFishy.png. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/motofishy-logo.png" alt="MotoFishy" width={239} height={132} className="h-11 w-auto" />
        </Link>
        <div className="flex items-center gap-4 text-sm text-muted sm:gap-6">
          <Link href="/services/" className="hover:text-ink">Services</Link>
          <Link href="/experience/" className="hover:text-ink">Experience</Link>
          <Link href="/blog/" className="hover:text-ink">Blog</Link>
          <Link href="/#outside-work" className="hidden hover:text-ink sm:inline">Outside work</Link>
          <a href="/contact/" className="rounded border border-accent px-3 py-1.5 text-accent hover:bg-accent hover:text-bg">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
