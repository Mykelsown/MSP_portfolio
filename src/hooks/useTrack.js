import { useCallback, useEffect, useState } from "react";

export const TRACKS = ["ml", "fullstack"];
const DEFAULT_TRACK = "ml";

function readTrack() {
  if (typeof window === "undefined") return DEFAULT_TRACK;
  const t = new URLSearchParams(window.location.search).get("track");
  return TRACKS.includes(t) ? t : DEFAULT_TRACK;
}

// The active portfolio track lives in ?track=ml|fullstack so each track has a
// shareable link, and back/forward moves between tracks.
export function useTrack() {
  const [track, setTrackState] = useState(readTrack);

  useEffect(() => {
    const onPop = () => setTrackState(readTrack());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const setTrack = useCallback((next, { scroll = true } = {}) => {
    if (!TRACKS.includes(next)) return;
    setTrackState(next);
    const url = new URL(window.location.href);
    url.searchParams.set("track", next);
    url.hash = "";
    window.history.pushState({}, "", url);
    if (scroll) {
      requestAnimationFrame(() => document.getElementById("track")?.scrollIntoView({ behavior: "smooth" }));
    }
  }, []);

  return [track, setTrack];
}
