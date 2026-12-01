export function Section({ id, title, raised, children }: { id?: string; title: string; raised?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={raised ? "bg-raised" : undefined}>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="mb-8 text-2xl font-bold">{title}</h2>
        {children}
      </div>
    </section>
  );
}
