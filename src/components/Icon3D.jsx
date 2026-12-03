import { useId } from "react";

// Custom 3D icon set for the portfolio. Each icon is a clay-style tile in one of
// the site's palette tones (an extruded base, a glossy face and a top sheen)
// with an extruded glyph on top. Everything is SVG, so icons stay sharp at any
// size and need no image downloads.
//
// Decorative: the text next to each icon carries the meaning, so the SVG is
// hidden from assistive tech.

const TONES = {
  periwinkle: { light: "#948df0", base: "#6c63d9", dark: "#4b43b8", side: "#38318f", tint: "#e4e1fb", accent: "#f2b35b" },
  navy: { light: "#3c6288", base: "#1c3a55", dark: "#142b40", side: "#0c1c2b", tint: "#d6e2ee", accent: "#8fd17a" },
  sage: { light: "#86b072", base: "#5f8a4e", dark: "#4a6e3c", side: "#36522c", tint: "#e1eed9", accent: "#f2b35b" },
};

// Each glyph is drawn twice: once in shadow colour, offset down, for depth, and
// once with the face gradient. `p` is the glyph paint, `d` the detail colour
// cut into the face, and `a` a small accent colour.
const GLYPHS = {
  email: (p, d, a) => (
    <>
      <rect x="16" y="18" width="32" height="23" rx="4.5" fill={p} />
      <path d="M19 21.5 32 31l13-9.5" fill="none" stroke={d} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="31" r="2.6" fill={a} />
    </>
  ),
  phone: (p, d, a) => (
    <>
      <rect x="21.5" y="13" width="21" height="34" rx="5.5" fill={p} />
      <rect x="24.5" y="18.5" width="15" height="21" rx="2.2" fill={d} />
      <rect x="28.5" y="15.2" width="7" height="1.6" rx="0.8" fill={d} />
      <circle cx="32" cy="43.3" r="1.6" fill={d} />
      <path d="M27.5 25.5h9M27.5 29.5h6" stroke={a} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  github: (p) => (
    <path
      transform="translate(18.5 16.5) scale(1.125)"
      fill={p}
      fillRule="evenodd"
      d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z"
    />
  ),
  location: (p, d, a) => (
    <>
      <path d="M32 13c-7.4 0-13.2 5.7-13.2 12.8C18.8 35.2 32 46 32 46s13.2-10.8 13.2-20.2C45.2 18.7 39.4 13 32 13Z" fill={p} />
      <circle cx="32" cy="26" r="5" fill={d} />
      <circle cx="32" cy="26" r="2" fill={a} />
    </>
  ),
  frontend: (p, d, a) => (
    <>
      <rect x="15" y="16" width="34" height="27" rx="4.5" fill={p} />
      <circle cx="20" cy="20.8" r="1.4" fill={a} />
      <circle cx="24.2" cy="20.8" r="1.4" fill={d} />
      <circle cx="28.4" cy="20.8" r="1.4" fill={d} />
      <rect x="19" y="25" width="11" height="14" rx="1.8" fill={d} />
      <rect x="32.5" y="25" width="12.5" height="5.5" rx="1.8" fill={d} opacity="0.55" />
      <rect x="32.5" y="33" width="12.5" height="6" rx="1.8" fill={d} opacity="0.55" />
    </>
  ),
  backend: (p, d, a) => (
    <>
      {[14, 25.5, 37].map((y) => (
        <g key={y}>
          <rect x="17" y={y} width="30" height="9" rx="2.8" fill={p} />
          <circle cx="22.5" cy={y + 4.5} r="1.8" fill={a} />
          <rect x="30" y={y + 3.6} width="12.5" height="1.9" rx="0.95" fill={d} />
        </g>
      ))}
    </>
  ),
  data: (p, d, a) => (
    <>
      <path d="M18.5 18.5v23c0 2.8 6 5 13.5 5s13.5-2.2 13.5-5v-23Z" fill={p} />
      <ellipse cx="32" cy="18.5" rx="13.5" ry="5" fill={p} />
      <ellipse cx="32" cy="18.5" rx="10.5" ry="3" fill={d} opacity="0.35" />
      <path d="M18.5 26.5c0 2.8 6 5 13.5 5s13.5-2.2 13.5-5M18.5 34.5c0 2.8 6 5 13.5 5s13.5-2.2 13.5-5" fill="none" stroke={d} strokeWidth="2" />
      <circle cx="40.5" cy="33" r="1.6" fill={a} />
    </>
  ),
  devops: (p, d, a) => (
    <>
      <path d="M28.6 39.5h6.8L32 48Z" fill={a} />
      <path d="M24.8 31.5 19 38.5v5.5l5.8-3.6ZM39.2 31.5l5.8 7v5.5l-5.8-3.6Z" fill={d} />
      <path d="M32 12c5.4 4.2 8 10.6 8 18v10H24V30c0-7.4 2.6-13.8 8-18Z" fill={p} />
      <circle cx="32" cy="25.5" r="3.6" fill={d} />
    </>
  ),
  ml: (p, d, a) => (
    <>
      <path
        d="M20 22 32 17M20 22l12 8M20 22l12 21M20 38l12-21M20 38l12-8M20 38l12 5M32 17l12 13M32 30h12M32 43l12-13"
        stroke={p}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <circle cx="20" cy="22" r="3.6" fill={p} />
      <circle cx="20" cy="38" r="3.6" fill={p} />
      <circle cx="32" cy="17" r="3.6" fill={p} />
      <circle cx="32" cy="30" r="3.6" fill={p} />
      <circle cx="32" cy="43" r="3.6" fill={p} />
      <circle cx="44" cy="30" r="4.6" fill={p} />
      <circle cx="44" cy="30" r="2" fill={a} />
      <circle cx="32" cy="30" r="1.4" fill={d} />
    </>
  ),
  fullstack: (p, d, a) => (
    <>
      <path d="M25 19.5 15.5 30l9.5 10.5M39 19.5 48.5 30 39 40.5" fill="none" stroke={p} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35.5 16.5 28.5 43.5" stroke={a} strokeWidth="4.2" strokeLinecap="round" />
    </>
  ),
  sparkles: (p, d, a) => (
    <>
      <path d="M29 15c1.2 8.6 3.8 11.6 12.5 13.2C32.8 29.8 30.2 32.8 29 41.4c-1.2-8.6-3.8-11.6-12.5-13.2C25.2 26.6 27.8 23.6 29 15Z" fill={p} />
      <path d="M43 12.5c.6 3.8 1.7 5 5.4 5.6-3.7.6-4.8 1.8-5.4 5.6-.6-3.8-1.7-5-5.4-5.6 3.7-.6 4.8-1.8 5.4-5.6Z" fill={a} />
      <path d="M41.5 34c.5 3 1.3 4 4.3 4.5-3 .5-3.8 1.5-4.3 4.5-.5-3-1.3-4-4.3-4.5 3-.5 3.8-1.5 4.3-4.5Z" fill={p} />
    </>
  ),
  pulse: (p, d, a) => (
    <>
      <rect x="15" y="15" width="34" height="28" rx="4.5" fill={p} />
      <path d="M19 34h6l3-8 4 13 4-17 3 12h6" fill="none" stroke={d} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="22" r="2.4" fill={a} />
    </>
  ),
  shield: (p, d, a) => (
    <>
      <path d="M32 12.5 46 17.5v10.2c0 9-5.9 15.6-14 19-8.1-3.4-14-10-14-19V17.5Z" fill={p} />
      <path d="m25.5 29.5 4.5 4.5 8.5-9" fill="none" stroke={d} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="40.5" cy="19.5" r="1.8" fill={a} />
    </>
  ),
};

// Which tone each icon uses, so the set has rhythm without random colours.
const DEFAULT_TONE = {
  email: "periwinkle",
  phone: "sage",
  github: "navy",
  location: "periwinkle",
  frontend: "periwinkle",
  backend: "navy",
  data: "sage",
  devops: "periwinkle",
  ml: "periwinkle",
  fullstack: "navy",
  sparkles: "periwinkle",
  pulse: "navy",
  shield: "sage",
};

export default function Icon3D({ name, size = 40, tone, className = "" }) {
  const uid = useId().replace(/:/g, "");
  const glyph = GLYPHS[name];
  if (!glyph) return null;
  const t = TONES[tone || DEFAULT_TONE[name] || "periwinkle"];
  const id = (k) => `${uid}-${k}`;

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={`icon-3d shrink-0 select-none ${className}`}
    >
      <defs>
        <linearGradient id={id("face")} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={t.light} />
          <stop offset="1" stopColor={t.base} />
        </linearGradient>
        <linearGradient id={id("side")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.dark} />
          <stop offset="1" stopColor={t.side} />
        </linearGradient>
        <linearGradient id={id("sheen")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("glyph")} gradientUnits="userSpaceOnUse" x1="0" y1="12" x2="0" y2="48">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor={t.tint} />
        </linearGradient>
        <radialGradient id={id("ground")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#1c3a55" stopOpacity="0.28" />
          <stop offset="1" stopColor="#1c3a55" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ground shadow, extruded base, face, rim light and top sheen */}
      <ellipse cx="32" cy="59.5" rx="25" ry="4" fill={`url(#${id("ground")})`} />
      <rect x="6" y="9" width="52" height="49" rx="16" fill={`url(#${id("side")})`} />
      <rect x="6" y="4" width="52" height="49" rx="16" fill={`url(#${id("face")})`} />
      <rect x="6.6" y="4.6" width="50.8" height="47.8" rx="15.4" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="1.2" />
      <path d="M22 5.5h20c6.5 0 11.5 3.6 13.3 9.2-6.8-3-14.5-4.2-23.3-4.2s-16.5 1.2-23.3 4.2C10.5 9.1 15.5 5.5 22 5.5Z" fill={`url(#${id("sheen")})`} />

      {/* extruded glyph: depth layer, then the lit face */}
      <g transform="translate(0 2.2)">{glyph(t.side, t.side, t.side)}</g>
      <g>{glyph(`url(#${id("glyph")})`, t.base, t.accent)}</g>
    </svg>
  );
}
