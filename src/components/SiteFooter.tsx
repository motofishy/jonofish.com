import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
        <p>
          Have a project or question?{" "}
          <a href="/contact/" className="text-accent hover:underline">Contact me →</a>
        </p>
        <p>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a>
          {" · "}© {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
