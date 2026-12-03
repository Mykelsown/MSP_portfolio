import { Check, Clock } from "lucide-react";
import { program } from "../../data/content";
import { useReveal } from "../../hooks/useReveal";
import SectionHeading from "../SectionHeading";

export default function Program() {
  const ref = useReveal();
  return (
    <section id="program" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Training"
          title={program.name}
          sub={`${program.org} · ${program.cohort}`}
        />

        <div
          ref={ref}
          className="reveal grid grid-cols-1 gap-10 rounded-[2.5rem] border p-8 sm:p-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14"
          style={{
            background: "linear-gradient(160deg, var(--panel) 0%, var(--accent-soft) 100%)",
            borderColor: "var(--panel-border)",
          }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-2xl">Curriculum covered</h3>
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold"
                style={{ background: "var(--signal-soft)", color: "var(--signal)" }}
              >
                <span className="status-dot" /> {program.status}
              </span>
            </div>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{program.summary}</p>

            <ol className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {program.modules.map((m, i) => (
                <li key={m.title} className="flex gap-3 rounded-2xl bg-surface p-4">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                    style={{ background: "var(--accent-soft)", color: "var(--accent-ink)" }}
                    aria-hidden="true"
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <div>
                    <p className="text-sm font-bold">
                      <span className="sr-only">Module {i + 1}: </span>
                      {m.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{m.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="font-display text-2xl">Assessed work</h3>
            <ol className="relative mt-6 space-y-6 border-l pl-6" style={{ borderColor: "var(--panel-border)" }}>
              {program.milestones.map((m) => {
                const done = m.state === "Completed";
                return (
                  <li key={m.title} className="relative">
                    <span
                      className="absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full"
                      style={{
                        background: done ? "var(--accent)" : "var(--bg-elevated)",
                        color: done ? "#fff" : "var(--accent-ink)",
                        border: done ? "none" : "1px solid var(--accent)",
                      }}
                      aria-hidden="true"
                    >
                      {done ? <Check size={13} strokeWidth={3} /> : <Clock size={13} />}
                    </span>
                    <p className="label text-muted">{m.date}</p>
                    <p className="mt-1 font-bold">{m.title}</p>
                    <p className="mt-1 text-sm text-muted">{m.detail}</p>
                    <p className="mt-2 text-xs font-bold" style={{ color: done ? "var(--signal)" : "var(--accent-ink)" }}>
                      {m.state}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
