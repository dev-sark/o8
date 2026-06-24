import { useEffect, useMemo, useState } from "react";
import { siteConfig } from "./config";
import { resolveReel } from "./lib/reel";
import { useReelOverride } from "./lib/media";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import ReelLightbox from "./components/ReelLightbox";

export default function App() {
  const [reelOpen, setReelOpen] = useState(false);
  const reelOverride = useReelOverride();

  // Owner-set reel (from /admin) wins over the in-code default.
  const reel = useMemo(
    () =>
      resolveReel(
        reelOverride?.url || siteConfig.reelUrl,
        reelOverride?.orientation || siteConfig.reelOrientation
      ),
    [reelOverride]
  );

  // Apply the configured accent to the --accent CSS variable.
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", siteConfig.accentColor);
  }, []);

  const onPlayReel = (e: React.MouseEvent) => {
    if (reel.hasEmbed || reel.hasFile) {
      e.preventDefault();
      setReelOpen(true);
    }
  };

  return (
    <div style={{ background: "#0B0B0B", overflowX: "hidden" }}>
      <Nav />
      <Hero onPlayReel={onPlayReel} />
      <Marquee />
      <Services />
      <Portfolio />
      <About />
      <Booking />
      <Footer />
      <ReelLightbox open={reelOpen} reel={reel} onClose={() => setReelOpen(false)} />
    </div>
  );
}
