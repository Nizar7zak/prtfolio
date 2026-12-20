"use client";
import { useState, useRef, useLayoutEffect } from "react";
import {
  FiArrowUpRight,
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiGithub,
  FiLink,
  FiPlay,
} from "react-icons/fi";
import { selectProjects } from "./content";
import Gallery from "./Gallery";
import Examples from "./Examples";
import ProjectIndex, { AzrMark, number } from "./ProjectIndex";

const count = selectProjects.length;
type Project = (typeof selectProjects)[number];

function Details({
  item,
  step,
  advance,
  openArcade,
}: {
  item: Project;
  step: number;
  advance: (n: number) => void;
  openArcade: () => void;
}) {
  const [share, setShare] = useState("");
  async function copy() {
    const url = new URL(location.href);
    url.hash = "projects/" + item.id;
    try {
      await navigator.clipboard.writeText(
        url.protocol === "file:" ? url.hash : url.href,
      );
      setShare("Copied");
    } catch {
      setShare("Select link");
    }
    setTimeout(() => setShare(""), 4000);
  }

  return (
    <div className="workShowcase">
      <div className="casecopy">
        <h2 id="work-heading">
          {item.name}
          <span>.</span>
        </h2>
        <div className="caseType">{item.type}</div>
        <p>{item.intro}</p>
        <p>{item.ownership}</p>
        <div className="chips">
          {item.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {item.id !== "wardyn" && (
          <div className="caseActions">
            <Examples id={item.id} name={item.name} />
            <div className="outlinks">
              {item.id === "bouncegame" ? (
                <button
                  className="exampleBtn"
                  aria-haspopup="dialog"
                  onClick={openArcade}
                >
                  <FiPlay />
                  Play game
                </button>
              ) : item.liveUrl ? (
                <a target="_blank" rel="noreferrer" href={item.liveUrl}>
                  {item.concept ? "Bayzat.com" : "Live site"} <FiArrowUpRight />
                </a>
              ) : null}
              {item.githubUrl && (
                <a target="_blank" rel="noreferrer" href={item.githubUrl}>
                  <FiGithub />
                  GitHub
                </a>
              )}
              <button
                onClick={copy}
                aria-label={share || "Copy project link"}
                title={share || "Copy project link"}
              >
                {share === "Copied" ? (
                  <FiCheck className="copied" />
                ) : (
                  <FiLink />
                )}
                <span>{share || "Copy link"}</span>
              </button>
            </div>
          </div>
        )}
        {share === "Select link" && (
          <input
            aria-label="Project link"
            readOnly
            value={
              typeof location === "undefined"
                ? ""
                : location.protocol === "file:"
                  ? location.hash
                  : location.href
            }
            onFocus={(e) => e.target.select()}
          />
        )}
      </div>
      {item.screens.length ? (
        <Gallery {...{ item, step, advance }} />
      ) : (
        <figure className="azrVisual">
          <AzrMark />
          <figcaption>AZR · Website currently unavailable</figcaption>
        </figure>
      )}
    </div>
  );
}

export default function Projects({
  selected,
  preview,
  feature,
  select,
  step,
  advance,
  openArcade,
}: {
  openArcade: () => void;
  step: number;
  advance: (n: number) => void;
  selected: number;
  preview: (i: number) => void;
  feature: number;
  select: (i: number) => void;
}) {
  const [direction, setDirection] = useState(0);
  function choose(n: number) {
    setDirection(Math.sign(n - feature));
    preview((n + count) % count);
  }
  const section = useRef<HTMLElement>(null);
  const target = useRef<number | null>(null);
  const flight = useRef<DOMRect | null>(null);
  const open = (index: number) => {
    const root = section.current!;
    const trigger =
      index < 0
        ? root.querySelector(".browserImage")
        : root.querySelector(
            ".featuredWork .screenPrint,.featuredWork .conceptScene",
          );
    const from = trigger?.getBoundingClientRect();
    const motion =
      !root.closest(".still") &&
      !window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    flight.current =
      motion &&
      (index < 0 || selected < 0) &&
      from &&
      from.top < window.innerHeight &&
      from.bottom > 40
        ? from
        : null;
    setDirection(0);
    target.current = index < 0 ? selected : -1;
    select(index);
  };
  useLayoutEffect(() => {
    if (target.current === null) return;
    const root = section.current!;
    const tile =
      target.current >= 0
        ? root.querySelector<HTMLElement>(
            '[data-number="' + target.current + '"]',
          )
        : null;
    const destination = root;
    root.scrollIntoView({ behavior: "instant", block: "start" });
    (tile ?? root).focus({ preventScroll: true });
    const from = flight.current;
    const moving = destination.querySelector<HTMLElement>(
      tile ? ".screenPrint,.conceptScene" : ".gallery,.azrVisual",
    );
    const landing = tile
      ? moving
      : destination.querySelector<HTMLElement>(".browserImage,.azrVisual");
    if (from && moving && landing) {
      const end = landing.getBoundingClientRect();
      const bounds = moving.getBoundingClientRect();
      const dx = from.left - end.left + (from.width - end.width) / 2;
      const dy = from.top - end.top + (from.height - end.height) / 2;
      const startScale = Math.min(
        1.45,
        Math.max(0.45, from.width / Math.max(end.width, 1)),
      );
      const origin =
        end.x +
        end.width / 2 -
        bounds.x +
        "px " +
        (end.y + end.height / 2 - bounds.y) +
        "px";
      // The screenshot moves between its two real positions, with no cloned images.
      moving.animate(
        [
          {
            transformOrigin: origin,
            transform:
              "translate(" + dx + "px," + dy + "px) scale(" + startScale + ")",
            opacity: 0.42,
          },
          {
            transformOrigin: origin,
            transform: getComputedStyle(moving).transform,
            opacity: 1,
          },
        ],
        { duration: tile ? 390 : 570, easing: "cubic-bezier(.17,.82,.24,1)" },
      );
    }
    flight.current = null;
    target.current = null;
  }, [selected]);
  const item = selectProjects[selected];
  return (
    <section
      ref={section}
      id="projects"
      className={"projects chapter " + (item ? "showingCase" : "showingIndex")}
      tabIndex={-1}
      aria-labelledby="work-heading"
      aria-roledescription={item ? undefined : "carousel"}
      onKeyDown={(e) => {
        if (
          item ||
          e.ctrlKey ||
          e.altKey ||
          e.metaKey ||
          (e.target as HTMLElement).closest("dialog")
        )
          return;
        const dest: Record<string, number> = {
          ArrowLeft: feature - 1,
          ArrowRight: feature + 1,
          Home: 0,
          End: count - 1,
        };
        if (dest[e.key] === undefined) return;
        e.preventDefault();
        if ((e.target as HTMLElement).closest(".leadProject"))
          e.currentTarget.focus({ preventScroll: true });
        choose(dest[e.key]);
      }}
    >
      {!item ? (
        <ProjectIndex
          {...{ feature, open, openArcade, direction }}
          preview={choose}
        />
      ) : (
        <>
          <div className="switchProject">
            <button className="goIndex" onClick={() => open(-1)}>
              <FiArrowLeft /> Back to carousel
            </button>
            <span aria-live="polite">
              {number(selected)} / {count}
            </span>
            <button
              onClick={() => open((selected + count - 1) % count)}
              aria-label="Previous project"
            >
              <FiArrowLeft />
            </button>
            <button
              onClick={() => open((selected + 1) % count)}
              aria-label="Next project"
            >
              <span className="upNext">
                Next · {selectProjects[(selected + 1) % count].short}
              </span>
              <FiArrowRight />
            </button>
          </div>
          <Details
            key={item.id}
            item={item}
            step={step}
            advance={advance}
            openArcade={openArcade}
          />
        </>
      )}
    </section>
  );
}
