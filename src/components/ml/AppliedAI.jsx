import { ArrowUpRight, Sparkles } from "lucide-react";
import { appliedAI, mlToolkit } from "../../data/content";
import { useReveal } from "../../hooks/useReveal";
import SectionHeading from "../SectionHeading";

function AICard({ item }) {
  const ref = useReveal();
  const Wrapper = item.href ? "a" : "div";
  return (
    <Wrapper
      ref={ref}
      {...(item.href ? { href: item.href, target: "_blank", rel: "noreferrer" } : {})}
      className="reveal group flex flex-col rounded-3xl border border-hairline bg-surface p-7 card-shadow transition-transform hover:-translate-y-1"
    >
      <span
        className="flex h-11 w-11 items-center justify-center rounded-2xl"
        style={{ background: "var(--accent-soft)", color: "var(--accent-ink)" }}
        aria-hidden="true"
      >
        <Sparkles size={19} />
      </span>
      <p className="label mt-6 text-muted">{item.context}</p>
      <h3 className="mt-2 font-display text-xl">{item.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.body}</p>
      {item.href && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent group-hover:underline">
          View code <ArrowUpRight size={15} />
        </span>
      )}
    </Wrapper>
  );
}

export default function AppliedAI() {
  const ref = useReveal();
  return (
    <section id="ml-toolkit" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Applied AI"
          title="Models inside real systems"
          sub="Where my engineering work already uses AI: LLM agents and risk checks running in services I built."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {appliedAI.map((item) => (
            <AICard key={item.title} item={item} />
          ))}
        </div>

        <div ref={ref} className="reveal mt-16 rounded-[2.5rem] border border-hairline bg-surface p-8 card-shadow sm:p-10">
          <h3 className="font-display text-2xl">Data science toolkit</h3>
          <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {mlToolkit.map((g) => (
              <div key={g.group}>
                <dt className="label text-accent">{g.group}</dt>
                <dd className="mt-3">
                  <ul className="space-y-2 text-sm">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
