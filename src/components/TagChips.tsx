import Link from "next/link";
import { tagLabel } from "@/lib/tags";

export function TagChips({ tags, active }: { tags: string[]; active?: string }) {
  const chip = "rounded-full border px-3 py-1 text-sm";
  return (
    <nav aria-label="Filter by tag" className="flex flex-wrap gap-2">
      <Link href="/blog/" className={`${chip} ${!active ? "border-accent text-accent" : "border-line text-muted hover:text-ink"}`}>All</Link>
      {tags.map((t) => (
        <Link key={t} href={`/blog/tag/${t}/`} className={`${chip} ${active === t ? "border-accent text-accent" : "border-line text-muted hover:text-ink"}`}>
          {tagLabel(t)}
        </Link>
      ))}
    </nav>
  );
}
