import { useEffect, useRef, useState, type ReactNode } from "react";

interface Clip {
  name: string;
  image: string;
  /** Framing and treatment for this clip. */
  look: string;
  /** Opacity class while this clip is the one in view. */
  shown: string;
}

const CLIPS: Clip[] = [
  {
    name: "starfield",
    image: "starfield.svg",
    look: "",
    shown: "opacity-100",
  },
  {
    name: "milky-way",
    image: "milky-way.svg",
    // Keep the nebula framing focused around its bright center.
    look: "origin-top scale-[1.15] object-top",
    shown: "opacity-100",
  },
  {
    name: "moonwalk",
    image: "moonwalk.svg",
    // Keep the distant lunar landscape subdued behind the content.
    look: "scale-[1.04] blur-[2px] contrast-[1.1]",
    shown: "opacity-50",
  },
  { name: "warp", image: "warp.svg", look: "", shown: "opacity-100" },
];

/** Which background image appears behind each section. */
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
 * Wraps the sections below the first screen with a pinned image layer that
 * cross-fades to the background for the section in view.
 */
export function SectionBackdrop({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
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
      middle.disconnect();
    };
  }, []);

  return (
    <div ref={root} className="relative isolate bg-background">
      {/* The pinned layer lives in a box exactly as tall as the sections, so it can never slide over the footer. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="sticky top-0 h-screen overflow-hidden">
          {CLIPS.map((clip, i) => (
            <img
              key={clip.name}
              data-testid={`backdrop-${clip.name}`}
              data-active={i === active}
              src={`${import.meta.env.BASE_URL}images/${clip.image}`}
              alt=""
              className={`absolute inset-0 size-full object-cover transition-opacity ease-in-out motion-reduce:transition-none ${clip.look} ${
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
