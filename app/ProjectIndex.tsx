"use client";
import { useRef, useLayoutEffect, type KeyboardEvent } from "react";
import {
  FiArrowUpRight,
  FiArrowLeft,
  FiArrowRight,
  FiFolder,
  FiChevronDown,
  FiPlay,
  FiX,
  FiCheck,
} from "react-icons/fi";
import { selectProjects, screenAsset } from "./content";
import Examples from "./Examples";
import ResearchGlobe from "./ResearchGlobe";
import { BayzatPreview } from "./BayzatPreview";

type Project = (typeof selectProjects)[number];
const count = selectProjects.length;
export const number = (i: number) => String(i + 1).padStart(2, "0");
const summaries: Record<string, string> = {
  "emergency-committee":
    "I built a portal that matches academics in Gaza with research opportunities abroad.",
  "bayzat-builder":
    "I built a tool that turns a prompt into a working app connected to Bayzat’s APIs.",
  "bayzat-cowork":
    "I designed Cowork to turn prompts and files into slides or interactive dashboards.",
  wardyn:
    "I designed Wardyn to limit AI agents’ access to tools and cap spending per customer.",
  evnno:
    "Freelancers can show a landing page to a client and publish it as soon as they get paid.",
  "4co":
    "I helped showcase Saudi exhibitions and live events in Arabic and English.",
  loi: "People in Saudi Arabia can find legal services in Arabic or English.",
  dozny:
    "Creators can share a campaign preview and release the original files after payment.",
  octo: "I built a workspace where investors screen deals and AI agents draft committee reports.",
  bouncegame:
    "Can you score in five seconds? Break through the glass and race to the goal.",
  herfa:
    "Scroll through the Saudi agency’s campaigns, one numbered section at a time.",
  azr: "I worked on a Next.js site with maps, contact forms, and a dashboard for administrators.",
  cons: "I worked on a Framer site that pairs a directory of consulting services with a blog.",
  iminds:
    "I helped iMinds present its technology products and services to Saudi businesses.",
  gamehub:
    "I used TypeScript and the RAWG API to bring new and upcoming games into one catalog.",
};
const categories: Record<string, string> = {
  "emergency-committee": "Emergency Committee",
  "bayzat-builder": "AI app builder",
  "bayzat-cowork": "Slides & dashboards",
  wardyn: "AI agent controls · Bayzat",
  evnno: "AI landing pages · Metachain",
  octo: "Investment analysis · Metachain",
};
export function AzrMark() {
  return (
    <span className="azrMark" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="currentColor">
        <path d="M6 54 20 24h7L13 54zm13 0L37 15h7L26 54zm14 0L55 8h7L40 54zM50 2h5v5h-5zm-7 7h4v4h-4z" />
      </svg>
      AZR
    </span>
  );
}

function Visual({ project: p }: { project: Project }) {
  const shot = p.screens[0];
  const ec = p.id === "emergency-committee";
  return (
    <div className={"leadScene" + (ec ? "" : " demoScene")} aria-hidden="true">
      {ec && (
        <div className="orbit">
          <ResearchGlobe />
        </div>
      )}
      {p.concept ? (
        <div className="featureApp">
          <BayzatPreview builder={p.id === "bayzat-builder"} />
        </div>
      ) : (
        <div className={ec ? "leadWindow" : "projectWindow"}>
          {p.liveUrl && p.id !== "bouncegame" && (
            <div className="windowTop">
              <span />
              <span />
              <span />
              {new URL(p.liveUrl).hostname.replace(/^www\./, "")}
            </div>
          )}
          <div className="screenPrint">
            {shot ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={screenAsset(shot)} decoding="async" alt="" />
            ) : (
              <AzrMark />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Picker({
  feature,
  choose,
}: {
  feature: number;
  choose: (i: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  function show() {
    const panel = dialog.current!;
    panel.showModal();
    panel.querySelector<HTMLButtonElement>("[aria-current]")?.focus();
  }
  function keys(e: KeyboardEvent<HTMLDialogElement>) {
    const items =
      dialog.current!.querySelectorAll<HTMLButtonElement>("[data-pick]");
    const index = Array.from(items).indexOf(e.target as HTMLButtonElement);
    if (index === -1 || e.metaKey || e.ctrlKey || e.altKey) return;
    const columns = getComputedStyle(
      items[0].parentElement!,
    ).gridTemplateColumns.split(" ").length;
    const dest: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - columns,
      ArrowDown: index + columns,
      Home: 0,
      End: count - 1,
    };
    if (dest[e.key] === undefined) return;
    e.preventDefault();
    items[(dest[e.key] + count) % count].focus();
  }
  return (
    <>
      <button
        className="projectPicker"
        type="button"
        aria-label={"Jump to project, " + (feature + 1) + " of " + count}
        title="Jump to any project"
        aria-haspopup="dialog"
        onClick={show}
      >
        <strong>{number(feature)}</strong>
        <span>/</span>
        {count} <FiChevronDown aria-hidden />
      </button>
      <dialog
        className="pickMenu"
        ref={dialog}
        onKeyDown={keys}
        aria-labelledby="pick-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="pickBody">
          <div>
            <h3 id="pick-title">Jump to a project</h3>
            <button
              type="button"
              aria-label="Close project picker"
              onClick={() => dialog.current?.close()}
            >
              <FiX />
            </button>
          </div>
          <div className="pickOptions">
            {selectProjects.map((p, i) => (
              <button
                type="button"
                data-pick={i}
                key={p.id}
                aria-current={i === feature ? "true" : undefined}
                onClick={() => {
                  dialog.current?.close();
                  choose(i);
                }}
              >
                <small>{number(i)}</small>
                {p.name}
                {i === feature && <FiCheck aria-hidden />}
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
interface Props {
  feature: number;
  direction: number;
  preview: (i: number) => void;
  open: (i: number) => void;
  openArcade: () => void;
}

export default function ProjectIndex({
  feature,
  direction,
  preview,
  open,
  openArcade,
}: Props) {
  const project = selectProjects[feature];

  const group = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);
  const moved = useRef(false);
  const label =
    project.id === "emergency-committee" ? "Try matching" : "Try a demo";
  const words = project.name.split(" ");
  const start = words.shift();
  const end = words.join(" ");
  const showSite =
    project.liveUrl &&
    !project.concept &&
    !["emergency-committee", "evnno", "bouncegame"].includes(project.id);
  function choose(index: number, focus = false) {
    const n = (index + count) % count;
    if (n !== feature) preview(index);
    const el = group.current?.querySelectorAll("button")[n];
    if (focus) el?.focus({ preventScroll: true });
    if (n === feature)
      el?.scrollIntoView({ inline: "nearest", block: "nearest" });
  }
  // Scroll only the horizontal strip, never the page, on each selection.
  useLayoutEffect(() => {
    const list = group.current!;
    const tab = list.querySelectorAll("button")[feature];
    function center(animate: boolean) {
      const still =
        list.closest(".still") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const w = tab.getBoundingClientRect().width;
      list.scrollTo({
        left: (feature - 1) * w,
        behavior: animate && !still ? "smooth" : "instant",
      });
    }
    center(direction !== 0);
    let width = list.clientWidth;
    const resize = new ResizeObserver(() => {
      if (width !== list.clientWidth) {
        width = list.clientWidth;
        center(false);
      }
    });
    resize.observe(list);
    return () => resize.disconnect();
  }, [feature, direction]);
  return (
    <>
      <div className="filelabel">
        <FiFolder aria-hidden />
        01 / projects.ts
      </div>
      <div className="workTitle">
        <h2 id="work-heading">
          Projects<span>.</span>
        </h2>
        <div className="featureSteps">
          <button
            type="button"
            aria-label="Previous featured project"
            title={
              "Previous · " + selectProjects[(feature + count - 1) % count].name
            }
            onClick={() => choose(feature - 1)}
          >
            <FiArrowLeft />
          </button>
          <Picker feature={feature} choose={choose} />
          <button
            type="button"
            aria-label="Next featured project"
            title={"Next · " + selectProjects[(feature + 1) % count].name}
            onClick={() => choose(feature + 1)}
          >
            <FiArrowRight />
          </button>
        </div>
      </div>
      <div className="featuredWork workIndex" data-project={project.id}>
        <div
          className="featureTabs"
          role="group"
          aria-label="Choose a project"
          ref={group}
          onKeyDown={(e) => {
            if (e.altKey || e.ctrlKey || e.metaKey) return;
            const dest: Record<string, number> = {
              ArrowLeft: feature - 1,
              ArrowRight: feature + 1,
              Home: 0,
              End: count - 1,
            };
            if (dest[e.key] === undefined) return;
            e.preventDefault();
            e.stopPropagation();
            choose(dest[e.key], true);
          }}
        >
          {selectProjects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-label={p.name}
              aria-controls="featured-panel"
              aria-pressed={feature === i}
              tabIndex={feature === i ? 0 : -1}
              onClick={() => choose(i)}
            >
              <small aria-hidden>{number(i)}</small>
              <span>{p.name}</span>
              <span aria-hidden>{i === 0 ? p.name : p.short}</span>
            </button>
          ))}
        </div>
        <div
          className="featureFrame"
          id="featured-panel"
          onPointerDown={(e) => {
            moved.current = false;
            if (
              !e.isPrimary ||
              e.button !== 0 ||
              (e.target as HTMLElement).closest("dialog")
            )
              return;
            gesture.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
          }}
          onPointerMove={(e) => {
            const g = gesture.current;
            if (!g || g.id !== e.pointerId) return;
            const travelled = Math.abs(e.clientX - g.x);
            if (
              travelled > 12 &&
              travelled > Math.abs(e.clientY - g.y) * 1.4 &&
              !e.currentTarget.hasPointerCapture(e.pointerId)
            )
              e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerCancel={() => {
            gesture.current = null;
          }}
          onPointerUp={(e) => {
            const g = gesture.current;
            if (!g || g.id !== e.pointerId) return;
            gesture.current = null;
            const dx = e.clientX - g.x;
            if (
              Math.abs(dx) < 40 ||
              Math.abs(dx) < 1.4 * Math.abs(e.clientY - g.y)
            )
              return;
            moved.current = true;
            choose(feature + (dx < 0 ? 1 : -1));
          }}
          onClickCapture={(e) => {
            if (
              moved.current &&
              e.detail > 0 &&
              !(e.target as HTMLElement).closest("dialog")
            ) {
              e.preventDefault();
              e.stopPropagation();
            }
            moved.current = false;
          }}
        >
          <div
            className="leadProject"
            key={project.id}
            data-incoming={direction}
            role="group"
            aria-roledescription="slide"
            aria-label={project.name + ", " + (feature + 1) + " of " + count}
          >
            <Visual project={project} />
            <div className="leadWords">
              <span className="leadMeta">
                {categories[project.id] ?? project.type}
              </span>
              <h3>
                {start}
                {end && (
                  <>
                    {" "}
                    <br />
                    {end}
                  </>
                )}
                <span>.</span>
              </h3>
              <p>{summaries[project.id]}</p>
              <div className="leadActions">
                <a
                  href={"#projects/" + project.id}
                  data-number={feature}
                  onDragStart={(e) => e.preventDefault()}
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey)
                      return;
                    e.preventDefault();
                    open(feature);
                  }}
                  aria-label={"View " + project.name + " project"}
                >
                  View project <FiArrowUpRight />
                </a>
                {project.id === "bouncegame" ? (
                  <button
                    type="button"
                    className="exampleBtn"
                    onClick={openArcade}
                    aria-haspopup="dialog"
                  >
                    Play game <FiPlay />
                  </button>
                ) : showSite ? (
                  <a
                    className="visitSite"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live site <FiArrowUpRight />
                  </a>
                ) : (
                  <Examples id={project.id} name={project.name} label={label} />
                )}
              </div>
            </div>
          </div>
        </div>
        <span
          className="featureAnnouncement"
          aria-live="polite"
          aria-atomic="true"
        >
          {project.name}, {feature + 1} of {count}
        </span>
      </div>
    </>
  );
}
