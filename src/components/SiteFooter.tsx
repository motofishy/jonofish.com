import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
        <p>
          Have a project or question?{" "}
          <a href="/contact/" className="text-accent underline underline-offset-4">Contact me →</a>
        </p>
        <p>
          <a href={site.linkedin} target="_blank" rel="me noopener noreferrer" className="underline underline-offset-4 hover:text-ink">LinkedIn</a>
          {" · "}<a href="/privacy/" className="underline underline-offset-4 hover:text-ink">Privacy</a>
          {" · "}<a href="/terms/" className="underline underline-offset-4 hover:text-ink">Terms</a>
          {" · "}© {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
