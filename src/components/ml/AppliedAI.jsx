import { ArrowUpRight } from "lucide-react";
import Icon3D from "../Icon3D";
import { appliedAI, mlToolkit } from "../../data/content";
import { useReveal } from "../../hooks/useReveal";
import SectionHeading from "../SectionHeading";

function AICard({ item }) {
  const ref = useReveal();
  return (
    <article
      ref={ref}
      className="reveal group flex flex-col rounded-3xl border border-hairline bg-surface p-7 card-shadow transition-transform hover:-translate-y-1"
    >
      <Icon3D name={item.icon} size={56} className="group-hover:-translate-y-1" />
      <p className="label mt-6 text-muted">{item.context}</p>
      <h3 className="mt-2 font-display text-xl">{item.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.body}</p>
      <div className="mt-5 flex flex-wrap gap-5">
        {item.href && (
          <a href={item.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline">
            View code <ArrowUpRight size={15} />
          </a>
        )}
        {item.liveHref && (
          <a href={item.liveHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline">
            Live demo <ArrowUpRight size={15} />
          </a>
        )}
      </div>
    </article>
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
          sub="Two LLM agents running inside services I built, with their outputs validated, logged and tracked against real outcomes."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
