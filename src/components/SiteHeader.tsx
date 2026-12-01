import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="text-base font-bold tracking-tight">
          jonofish<span className="text-accent">.</span>com
        </Link>
        <div className="flex items-center gap-4 text-sm text-muted sm:gap-6">
          <Link href="/#experience" className="hover:text-ink">Experience</Link>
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
