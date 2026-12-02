import { useEffect, useRef, useState } from "react";
import v1 from "@/assets/hero-video.mp4.asset.json";
import v2 from "@/assets/hero-video-2.mp4.asset.json";
import v3 from "@/assets/hero-video-3.mp4.asset.json";

const SOURCES = [v1.url, v2.url, v3.url];
const DURATION = 9000;

export function HeroVideos() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const id = window.setInterval(() => setActive((a) => (a + 1) % SOURCES.length), DURATION);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const next = refs.current[active];
    if (next) {
      next.currentTime = 0;
      next.play().catch(() => {});
    }
  }, [active]);

  return (
    <>
      {SOURCES.map((src, i) => (
        <video
          key={src}
          ref={(el) => { refs.current[i] = el; }}
          className="novo-hero-video"
          style={{ opacity: i === active ? 1 : 0, transition: "opacity 2.8s cubic-bezier(0.45,0,0.55,1)" }}
          src={src}
          autoPlay={i === 0}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
      ))}
    </>
  );
}
