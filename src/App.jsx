import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MLOverview from "./components/ml/MLOverview";
import Program from "./components/ml/Program";
import MLProjects from "./components/ml/MLProjects";
import AppliedAI from "./components/ml/AppliedAI";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { tracks } from "./data/content";
import { useTrack } from "./hooks/useTrack";

function TrackBanner({ track }) {
  const t = tracks[track];
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4 border-t border-hairline pt-8">
        <span className="h-px w-8 shrink-0" style={{ background: "var(--accent)" }} aria-hidden="true" />
        <p className="label text-accent">Track: {t.label}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [track, setTrack] = useTrack();

  return (
    <>
      <Navbar track={track} onTrackChange={setTrack} />
      <main className="overflow-x-hidden">
        <Hero track={track} onTrackChange={setTrack} />

        {/* key forces the reveal animations to replay when the track changes */}
        <section id="track" key={track} aria-label={tracks[track].label} className="pt-12">
          <TrackBanner track={track} />
          {track === "ml" ? (
            <>
              <MLOverview />
              <Program />
              <MLProjects />
              <AppliedAI />
            </>
          ) : (
            <>
              <Services />
              <Projects />
              <Experience />
            </>
          )}
        </section>

        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
