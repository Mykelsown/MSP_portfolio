import { ArrowUpRight } from "lucide-react";
import GithubMark from "../icons/GithubMark";
import SectionHeading from "../SectionHeading";
import { BarCompare, DotStrip } from "./Charts";
import { mlProjects } from "../../data/content";
import { useReveal } from "../../hooks/useReveal";

function CaseStudy({ project, index }) {
  const ref = useReveal();
  return (
    <article ref={ref} className="reveal overflow-hidden rounded-[2.5rem] border border-hairline bg-surface card-shadow">
      <div className="grid grid-cols-1 gap-10 p-8 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <div className="flex items-center gap-4">
            <span className="font-display text-5xl leading-none" style={{ color: "var(--accent-ink)" }}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="label text-muted">{project.tag}</p>
          </div>
          <h3 className="mt-5 font-display text-3xl sm:text-4xl">{project.title}</h3>
          <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>

          <ul className="mt-6 space-y-2.5">
            {project.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-sm">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                {pt}
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-hairline px-3 py-1 text-xs font-bold text-muted">
                {s}
              </li>
            ))}
          </ul>

          <a
            href={project.codeHref}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.03]"
            style={{ background: "var(--text)" }}
          >
            <GithubMark size={15} /> Code, notebook & README <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="flex flex-col gap-6">
          <dl className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-2xl p-4" style={{ background: "var(--accent-soft)" }}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-display text-2xl tabular-nums sm:text-3xl" style={{ color: "var(--accent-ink)" }}>
                  {m.value}
                </dd>
                <dd className="mt-1.5 text-[11px] leading-snug text-muted">{m.label}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-3xl border border-hairline p-6" style={{ background: "var(--bg)" }}>
            {project.chart.bars ? <BarCompare chart={project.chart} /> : <DotStrip chart={project.chart} />}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function MLProjects() {
  return (
    <section id="ml-work" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Case studies"
          title="Competition and final assignment"
          sub="Two assessed projects from GCI World 2026, each packaged as a tested, reproducible repository with the original notebook."
        />
        <div className="space-y-8">
          {mlProjects.map((p, i) => (
            <CaseStudy key={p.key} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
