import { mlIntro } from "../../data/content";
import { useReveal } from "../../hooks/useReveal";

export default function MLOverview() {
  const ref = useReveal();
  return (
    <section id="ml-overview" className="py-16 sm:py-20">
      <div ref={ref} className="reveal mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div>
          <p className="label mb-4 text-accent">{mlIntro.eyebrow}</p>
          <h2 className="font-display text-4xl sm:text-5xl">{mlIntro.heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{mlIntro.body}</p>
        </div>
        <dl className="grid grid-cols-2 gap-4 self-end">
          {mlIntro.highlights.map((h) => (
            <div key={h.label} className="rounded-3xl border border-hairline bg-surface p-6 card-shadow">
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-display text-4xl tabular-nums" style={{ color: "var(--accent-ink)" }}>
                {h.value}
              </dd>
              <dd className="mt-2 text-sm leading-snug text-muted">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
