import { BrainCircuit, Code2 } from "lucide-react";
import { tracks } from "../data/content";

const ICONS = { ml: BrainCircuit, fullstack: Code2 };

// Segmented control for switching between the two portfolio tracks.
export default function TrackSwitch({ track, onChange, size = "md", className = "" }) {
  const pad = size === "sm" ? "px-3 py-1.5 text-xs max-[374px]:px-2" : "px-4 py-2 text-sm";
  return (
    <div
      role="group"
      aria-label="Portfolio track"
      className={`inline-flex items-center rounded-full border border-hairline bg-surface p-1 ${className}`}
    >
      {Object.values(tracks).map((t) => {
        const Icon = ICONS[t.key];
        const active = track === t.key;
        return (
          <button
            key={t.key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(t.key)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-bold transition-colors ${pad} ${
              active ? "text-white" : "text-muted hover:text-[var(--text)]"
            }`}
            style={active ? { background: "var(--text)" } : undefined}
          >
            <Icon size={size === "sm" ? 13 : 15} className="max-[374px]:hidden" aria-hidden="true" />
            {t.short}
          </button>
        );
      })}
    </div>
  );
}
