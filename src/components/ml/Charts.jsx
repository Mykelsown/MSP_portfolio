import { useState } from "react";

// Small single-series charts for the ML case studies. One hue (the accent), values in
// text ink, direct labels, a hover/focus tooltip, and a visually hidden table so the
// numbers never depend on seeing the chart.

function Tooltip({ tip }) {
  if (!tip) return null;
  return (
    <div
      role="status"
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg border border-hairline bg-surface px-3 py-2 text-xs card-shadow"
      style={{ left: tip.x, top: tip.y - 8 }}
    >
      <p className="font-bold">{tip.label}</p>
      <p className="text-muted">{tip.text}</p>
    </div>
  );
}

function DataTable({ caption, rows, unit }) {
  return (
    <table className="sr-only">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Item</th>
          <th scope="col">{unit}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{r.label}</th>
            <td>{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Horizontal bars from a zero baseline: magnitude comparison between two or three items.
export function BarCompare({ chart }) {
  const [tip, setTip] = useState(null);
  const max = Math.max(...chart.bars.map((b) => b.value));

  const show = (e, b) => {
    const box = e.currentTarget.closest("figure").getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    setTip({ x: r.left - box.left + r.width / 2, y: r.top - box.top, label: b.label, text: `${b.value} ${chart.unit}` });
  };

  return (
    <figure className="relative">
      <figcaption className="mb-4">
        <p className="text-sm font-bold">{chart.title}</p>
        <p className="mt-0.5 text-xs text-muted">{chart.caption}</p>
      </figcaption>
      <div className="space-y-4" aria-hidden="true">
        {chart.bars.map((b) => (
          <div key={b.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-xs">
              <span className="text-muted">{b.label}</span>
              <span className="font-bold tabular-nums">{b.value}</span>
            </div>
            <div className="h-3 w-full rounded-full" style={{ background: "var(--bg-soft)" }}>
              <div
                onMouseEnter={(e) => show(e, b)}
                onMouseLeave={() => setTip(null)}
                className="h-3 rounded-full transition-[filter] hover:brightness-110"
                style={{
                  width: `${(b.value / max) * 100}%`,
                  background: b.emphasis ? "var(--accent)" : "var(--line)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <Tooltip tip={tip} />
      <DataTable caption={chart.title} rows={chart.bars} unit={chart.unit} />
    </figure>
  );
}

// Dot strip on a narrow axis: shows spread across folds without a misleading bar baseline.
export function DotStrip({ chart }) {
  const [tip, setTip] = useState(null);
  const [lo, hi] = chart.domain;
  const pos = (v) => ((v - lo) / (hi - lo)) * 100;
  const ticks = [lo, (lo + hi) / 2, hi];

  const show = (e, d) => {
    const box = e.currentTarget.closest("figure").getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    setTip({ x: r.left - box.left + r.width / 2, y: r.top - box.top, label: d.label, text: `${chart.unit} ${d.value.toFixed(4)}` });
  };

  return (
    <figure className="relative">
      <figcaption className="mb-4">
        <p className="text-sm font-bold">{chart.title}</p>
        <p className="mt-0.5 text-xs text-muted">{chart.caption}</p>
      </figcaption>

      {/* One row per fold so close values never overlap; the out-of-fold score is a vertical reference line. */}
      <div className="grid grid-cols-[3.25rem_1fr_3rem] items-center gap-x-3 gap-y-1.5 text-xs">
        <span />
        <div className="relative h-5">
          <span
            aria-hidden="true"
            className="absolute bottom-0 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold"
            style={{ left: `${pos(chart.reference.value)}%` }}
          >
            {chart.reference.label} {chart.reference.value.toFixed(4)}
          </span>
        </div>
        <span />

        {chart.dots.map((d) => (
          <div key={d.label} className="contents">
            <span className="text-muted">{d.label}</span>
            <div className="relative h-6">
              <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px" style={{ background: "var(--border)" }} />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 w-px"
                style={{ left: `${pos(chart.reference.value)}%`, background: "var(--text)" }}
              />
              <button
                type="button"
                onMouseEnter={(e) => show(e, d)}
                onFocus={(e) => show(e, d)}
                onMouseLeave={() => setTip(null)}
                onBlur={() => setTip(null)}
                className="absolute top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                style={{ left: `${pos(d.value)}%` }}
                aria-label={`${d.label}: ${d.value}`}
              >
                <span
                  className="block h-3 w-3 rounded-full"
                  style={{ background: "var(--accent)", boxShadow: "0 0 0 2px var(--bg)" }}
                />
              </button>
            </div>
            <span className="text-right font-bold tabular-nums">{d.value.toFixed(4)}</span>
          </div>
        ))}

        <span />
        <div aria-hidden="true" className="relative h-5">
          {ticks.map((t) => (
            <span
              key={t}
              className="absolute bottom-0 -translate-x-1/2 text-[11px] tabular-nums text-muted"
              style={{ left: `${pos(t)}%` }}
            >
              {t.toFixed(2)}
            </span>
          ))}
        </div>
        <span />
      </div>
      <Tooltip tip={tip} />
      <DataTable caption={chart.title} rows={[...chart.dots, chart.reference]} unit={chart.unit} />
    </figure>
  );
}
