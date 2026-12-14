import { profile } from "@/content/profile";

export function OutsideWork({ tagsWithPosts }: { tagsWithPosts: Set<string> }) {
  return (
    <section id="outside-work">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="mb-6 text-xl font-bold">Outside work</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {profile.hobbies.map((h) => {
            const inner = (
              <>
                <div className={`topo flex aspect-[4/3] items-end overflow-hidden rounded-lg bg-raised ${h.image ? "" : "p-3"}`}>
                  {h.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={h.image} alt={h.imageAlt ?? h.label} width={800} height={600} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-sm font-semibold text-muted">{h.label}</span>
                  )}
                </div>
                <p className="mt-2 font-medium">{h.label}</p>
                {h.blurb && <p className="text-xs text-muted">{h.blurb}</p>}
              </>
            );
            return (
              <li key={h.tag}>
                {tagsWithPosts.has(h.tag) ? <a href={`/blog/tag/${h.tag}/`} className="block hover:opacity-90">{inner}</a> : inner}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
