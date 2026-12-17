import { useEffect, useRef, useState, type ReactNode } from "react";

const ORIGINAL_ASSET_ROOT = "https://visiontrackaispaceedition.lovable.app/__l5e/assets-v1";

interface Clip {
  name: string;
  src: string;
  poster: string;
  /** Framing and treatment for this clip. */
  look: string;
  /** Opacity class while this clip is the one in view. */
  shown: string;
}

const CLIPS: Clip[] = [
  {
    name: "starfield",
    src: `${ORIGINAL_ASSET_ROOT}/43a04f8d-549c-451b-8d0e-c1bb6dbc70e3/starfield.mp4`,
    poster: `${ORIGINAL_ASSET_ROOT}/2aec748a-afe3-4fa3-ab97-e7cbba05f168/starfield-poster.jpg`,
    look: "",
    shown: "opacity-100",
  },
  {
    name: "milky-way",
    src: `${ORIGINAL_ASSET_ROOT}/411cf944-ab11-4540-b9fe-78aa26e0916d/milky-way.mp4`,
    poster: `${ORIGINAL_ASSET_ROOT}/0f2243b7-4b31-44f2-8f72-2f969953d4c1/milky-way-poster.jpg`,
    // Zoomed from the top edge so the generator's mark in the bottom corner is cut off.
    look: "origin-top scale-[1.15] object-top",
    shown: "opacity-100",
  },
  {
    name: "moonwalk",
    src: `${ORIGINAL_ASSET_ROOT}/a2f62339-c198-4853-b5a7-a9d50fe0bdb6/moonwalk.mp4`,
    poster: `${ORIGINAL_ASSET_ROOT}/6070c1ad-f8e7-4313-8f4a-961c33851af5/moonwalk-poster.jpg`,
    // Low-resolution source: dimmed and softened so it reads as atmosphere, not pixels.
    look: "scale-[1.04] blur-[2px] contrast-[1.1]",
    shown: "opacity-50",
  },
  {
    name: "warp",
    src: `${ORIGINAL_ASSET_ROOT}/8c02289b-2170-4962-a774-0c4e88b8e2e3/warp.mp4`,
    poster: `${ORIGINAL_ASSET_ROOT}/85bb84a5-980d-4f4b-bc53-9be98d3c89ea/warp-poster.jpg`,
    look: "",
    shown: "opacity-100",
  },
];

/** Which clip plays behind each section. */
const SECTION_CLIP: Record<string, number> = {
  problem: 0,
  solution: 1,
  system: 2,
  demo: 3,
  benchmarks: 0,
  team: 1,
};

const FADE_MS = 1200;

/**
 * Wraps the sections below the first screen with one looping video layer that
 * stays pinned to the viewport and cross-fades to the clip of the section in view.
 */
export function SectionBackdrop({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const near = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), {
      rootMargin: "25% 0px",
    });
    near.observe(el);
    const middle = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const clip = SECTION_CLIP[entry.target.id];
          if (entry.isIntersecting && clip !== undefined) setActive(clip);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const id of Object.keys(SECTION_CLIP)) {
      const section = document.getElementById(id);
      if (section) middle.observe(section);
    }
    return () => {
      near.disconnect();
      middle.disconnect();
    };
  }, []);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (inView && !still && i === active) {
        void video.play().catch(() => undefined);
      } else if (!video.paused) {
        timers.push(window.setTimeout(() => video.pause(), inView ? FADE_MS : 0));
      }
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, inView]);

  return (
    <div ref={root} className="relative isolate bg-background">
      {/* The pinned layer lives in a box exactly as tall as the sections, so it can never slide over the footer. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="sticky top-0 h-screen overflow-hidden">
          {CLIPS.map((clip, i) => (
            <video
              key={clip.name}
              ref={(node) => {
                videos.current[i] = node;
              }}
              data-testid={`backdrop-${clip.name}`}
              data-active={i === active}
              src={clip.src}
              poster={clip.poster}
              muted
              loop
              playsInline
              preload="metadata"
              className={`absolute inset-0 size-full object-cover transition-opacity ease-in-out ${clip.look} ${
                i === active ? clip.shown : "opacity-0"
              }`}
              style={{ transitionDuration: `${FADE_MS}ms` }}
            />
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
