"use client";

import { memo, useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiHeart } from "react-icons/fi";

const stories = [
  {
    title: "Connecting researchers in Gaza",
    action: "Explore Gaza Connect",
    href: "#projects/emergency-committee",
    body: (
      <>
        I built <strong>Gaza Connect</strong> for the Emergency Committee of
        Universities in Gaza to help local researchers find collaborators
        abroad. The war damaged or destroyed nearly every higher education
        campus in Gaza. What matters most to me is that a new partnership can
        keep a research project going.
      </>
    ),
  },
  {
    title: "Teaching in Gaza",
    action: "See my classroom",
    href: "#experience/gsg",
    body: (
      <>
        I love watching students turn a sketch on a whiteboard into a working
        app. At <strong>Gaza Sky Geeks</strong>, I taught cloud computing to
        150+ students through AWS re/Start and full-stack development to 200+
        students at Code Academy.
      </>
    ),
  },
  {
    title: "Mentoring with TAP",
    action: "Explore TAP for job seekers",
    href: "https://www.tapcareers.io/for-jobseekers",
    body: (
      <>
        As a mentor at <strong>TAP</strong>, I help people looking for their
        first job decide which roles to apply for and how to explain their
        projects in an interview. I want everyone I mentor to leave our
        conversation with a clear next step.
      </>
    ),
  },
];

// Each illustration uses the same grid of pixels. Only the pixels that
// change between stories move. The baseline illustration is a heart.
type Icon = "heart" | "link" | "book" | "plane";
const icons: Icon[] = ["link", "book", "plane"];
const dots = Array.from({ length: 29 * 21 }, (_, index) => {
  const x = (index % 29) - 14,
    y = Math.floor(index / 29) - 10;
  const a = Math.abs(x),
    b = Math.abs(y);
  const circle = (cx: number, cy: number) => Math.hypot(x - cx, y - cy);
  const ring = Math.min(
    Math.abs(circle(6, 0) - 6),
    Math.abs(circle(-6, 0) - 6),
  );
  const u = x / 10,
    v = -y / 8;
  const heart = (u * u + v * v - 1) ** 3 - u * u * v * v * v <= 0;
  const link = ring < 1.65;
  const book =
    a <= 12 &&
    y >= -8 + Math.max(0, 4 - a) &&
    y <= 6 + Math.max(0, 3 - a) &&
    (x !== 0 || y > 5) &&
    (b > 5 || a > 10 || a < 2 || ![-3, 0, 3].includes(y) || a < 3 || a > 9);
  const plane =
    x >= -12 &&
    x <= 12 &&
    y >= Math.ceil(-0.38 * x - 4.2) &&
    y <= 0.65 * x + 5 &&
    y <= -2.85 * x + 26 &&
    !(Math.abs(y + 0.58 * x - 1) < 0.9 && x < 9);
  const masks = { heart, link, book, plane };
  const shade = (x + 14) * 0.012 + (y + 10) * 0.018;
  const highlight = circle(-6, -5) < 2.3 || circle(-8, -2) < 1.4;
  return {
    x: (x + 14) * 10,
    y: (y + 10) * 10,
    masks,
    delay: (y + 10) * 9 + ((index * 33) % 71),
    intensity: Math.max(0.42, 1 - shade + ((index * 17) % 11) * 0.017),
    highlight,
  };
});

function PixelArt({ icon }: { icon: Icon }) {
  const frame = useRef<SVGSVGElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const node = frame.current!;
    if (!("IntersectionObserver" in window)) {
      const paint = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(paint);
    }
    const entry = new IntersectionObserver(
      (events) => {
        if (events[0].isIntersecting) {
          setReady(true);
          entry.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    entry.observe(node);
    return () => entry.disconnect();
  }, []);
  return (
    <svg
      ref={frame}
      viewBox="-3 -3 296 216"
      className={ready ? "storyPixels assembled" : "storyPixels"}
      aria-hidden
    >
      {ready &&
        dots.map((dot, i) => (
          <rect
            key={i}
            x={dot.x}
            y={dot.y}
            width={dot.masks[icon] ? 8 : 1.5}
            height={dot.masks[icon] ? 8 : 1.5}
            fill={dot.highlight && icon === "heart" ? "#fff" : "currentColor"}
            opacity={dot.masks[icon] ? dot.intensity : 0.22}
            style={{
              transitionDelay: dot.delay * 0.67 + "ms",
              animationDelay: dot.delay * 2.4 + "ms",
            }}
          />
        ))}
    </svg>
  );
}

function Impact() {
  const [active, select] = useState(-1);
  return (
    <section
      id="impact"
      className="chapter impact"
      aria-labelledby="impact-heading"
      tabIndex={-1}
    >
      <div className="impactIntro">
        <div className="filelabel">
          <FiHeart aria-hidden />
          04 / impact.md
        </div>
        <h2 id="impact-heading">
          What makes <br />
          me happy<span>.</span>
        </h2>
        <PixelArt icon={icons[active] ?? "heart"} />
      </div>
      <div
        className="impactStories"
        onPointerLeave={() => select(-1)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) select(-1);
        }}
      >
        {stories.map(({ title, body, action, href }, i) => (
          <article
            key={title}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") select(i);
            }}
            onFocus={() => select(i)}
          >
            <h3>{title}</h3>
            <p>{body}</p>
            <a
              href={href}
              {...(href.startsWith("https:")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              {action} <FiArrowUpRight aria-hidden />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default memo(Impact);
