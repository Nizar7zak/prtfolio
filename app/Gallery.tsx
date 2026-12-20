"use client";
import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent,
} from "react";
import {
  FiArrowUpRight,
  FiMaximize2,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";
import { screenAsset, selectProjects } from "./content";
import "./galleryNav.css";

type GalleryProps = {
  item: (typeof selectProjects)[number];
  step: number;
  advance: (next: number) => void;
};

// Short tab labels leave room for three touch targets on a narrow screen.
const labels: Record<string, string> = {
  "gaza-connect": "Overview",
  "gaza-process": "Matching",
  "gaza-overview": "Partners",
  "evnno-how": "Workflow",
  "4co-services": "Services",
  "4co-works": "Portfolio",
  "loi-ar": "Arabic",
  "loi-practices": "English",
  "dozny-flow": "Workflow",
  "dozny-gallery": "Gallery",
};

export default function Gallery({ item, step, advance }: GalleryProps) {
  const id = useId();
  const modal = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [zoom, setZoom] = useState(false);
  const [motion, setMotion] = useState<{
    from: number;
    forward: boolean;
    expanded: boolean;
  } | null>(null);
  const screens = item.screens;
  const shot = screens[step];
  const current =
    item.id !== "wardyn" && !shot.diagram && item.liveUrl
      ? new URL(shot.route || item.liveUrl, item.liveUrl)
      : null;
  const kind = shot.diagram
    ? "diagram"
    : item.concept
      ? "concept"
      : "screenshot";
  function select(next: number, forward = next > step) {
    if (next === step) return;
    setMotion(
      zoom ||
        modal.current?.closest(".workspace.still") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? null
        : { from: step, forward, expanded: !!modal.current?.open },
    );
    setZoom(false);
    advance(next);
  }
  function move(direction: number) {
    select((step + direction + screens.length) % screens.length, direction > 0);
  }
  const swipe = {
    onTouchStart(e: TouchEvent) {
      const t = e.touches[0];
      touch.current =
        !zoom && e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
    },
    onTouchEnd(e: TouchEvent) {
      const start = touch.current;
      touch.current = null;
      if (!start || zoom || e.touches.length) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      if (Math.abs(dx) > Math.max(46, 1.6 * Math.abs(t.clientY - start.y))) {
        move(dx < 0 ? 1 : -1);
      }
    },
  };
  function keys(e: KeyboardEvent) {
    if (screens.length < 2 || e.altKey || e.ctrlKey || e.metaKey) return;
    const tabs = (e.target as HTMLElement).closest('[role="tablist"]');
    if (zoom && !tabs) return;
    const delta = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
    if (!delta && !(tabs && (e.key === "Home" || e.key === "End"))) return;
    e.preventDefault();
    e.stopPropagation();
    const next = delta
      ? (step + delta + screens.length) % screens.length
      : e.key === "Home"
        ? 0
        : screens.length - 1;
    select(next, delta ? delta > 0 : next > step);
    tabs?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  }
  function enlarge() {
    setZoom(false);
    modal.current?.showModal();
  }
  function magnify(event?: MouseEvent<HTMLButtonElement>) {
    const view = stage.current;
    const image = view?.querySelector<HTMLImageElement>("img.on");
    setZoom(!zoom);
    if (zoom || !view || !image?.naturalWidth) return;

    // The toolbar starts at the first line. A tap targets the corresponding
    // part of the capture, excluding the margins added by object-fit: contain.
    let x = 0,
      y = 0;
    if (event?.detail) {
      const rect = image.getBoundingClientRect();
      const fit = Math.min(
        rect.width / image.naturalWidth,
        rect.height / image.naturalHeight,
      );
      x =
        0.5 +
        (event.clientX - rect.left - rect.width / 2) /
          (image.naturalWidth * fit);
      y =
        0.5 +
        (event.clientY - rect.top - rect.height / 2) /
          (image.naturalHeight * fit);
    }
    requestAnimationFrame(() => {
      view.scrollTo(
        x * image.clientWidth - view.clientWidth / 2,
        y * image.clientHeight - view.clientHeight / 2,
      );
      view.focus({ preventScroll: true });
    });
  }
  function slides(expanded: boolean) {
    const moving = motion?.expanded === expanded;
    return screens.map((s, i) => (
      // Native images keep the same screenshot files usable in the standalone build.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key={s.file}
        src={screenAsset(s, item.concept)}
        alt={s.alt}
        draggable={false}
        aria-hidden={i !== step}
        className={i === step ? "on" : ""}
        data-slide={
          moving
            ? i === step
              ? "enter"
              : i === motion.from
                ? "leave"
                : undefined
            : undefined
        }
        onAnimationEnd={
          moving && i === step ? () => setMotion(null) : undefined
        }
        loading={expanded || i === step ? "eager" : "lazy"}
      />
    ));
  }
  function panelId(expanded: boolean) {
    return id + (expanded ? "-viewer" : "-preview");
  }
  function panel(expanded: boolean) {
    if (screens.length === 1)
      return expanded ? { role: "region", "aria-label": shot.alt } : {};
    const key = panelId(expanded);
    return { role: "tabpanel", id: key, "aria-labelledby": key + "-" + step };
  }
  function controls(expanded: boolean) {
    if (screens.length === 1)
      return <div className="galleryCaption">{shot.title}</div>;
    const key = panelId(expanded);
    return (
      <div
        className="galleryTabs"
        role="tablist"
        aria-label={item.name + " " + kind + "s"}
        style={
          {
            "--shot-count": screens.length,
            "--shot-index": step,
          } as CSSProperties
        }
      >
        {screens.map((s, i) => (
          <button
            type="button"
            role="tab"
            key={s.file}
            id={key + "-" + i}
            aria-controls={key}
            aria-selected={step === i}
            tabIndex={step === i ? 0 : -1}
            title={s.title}
            onClick={() => select(i)}
          >
            {labels[s.file] ?? s.title}
          </button>
        ))}
      </div>
    );
  }
  return (
    <div
      className="gallery"
      data-direction={motion?.forward ? "forward" : "backward"}
      role="group"
      aria-label={item.name + " " + kind + "s"}
      onKeyDown={keys}
    >
      {controls(false)}
      <div className="browserPreview" {...panel(false)}>
        <div className="browserBar">
          <span className="leds" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {shot.diagram || !current || item.concept ? (
            <span className="conceptTag">
              {shot.diagram ? "System diagram" : "Concept · Sample data"}
            </span>
          ) : (
            <a
              href={current.href}
              rel="noreferrer"
              target="_blank"
              title="Visit live website"
            >
              <span className="galleryAddress">
                {current.hostname.replace("www.", "") +
                  (current.pathname === "/" ? "" : current.pathname)}
              </span>
              <FiArrowUpRight />
            </a>
          )}
          <button aria-label={"Expand " + kind} onClick={enlarge}>
            <FiMaximize2 />
          </button>
        </div>
        <button
          className={
            "browserImage capture-" +
            shot.file.split("-")[0] +
            (screens.length === 1 ? " solo" : "")
          }
          {...swipe}
          title={"View full " + kind}
          aria-label={"Enlarge " + item.short + " " + shot.title + " " + kind}
          onClick={enlarge}
        >
          {slides(false)}
        </button>
      </div>
      <dialog
        ref={modal}
        aria-label={item.name + " " + kind + " viewer"}
        className="lightbox"
        onClose={() => {
          setMotion(null);
          setZoom(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div className="lightContent">
          <div className="lightTitle">
            <strong>{item.name}</strong>
            {current && (
              <a href={current.href} target="_blank" rel="noreferrer">
                {item.concept ? "Bayzat" : "Live site"} <FiArrowUpRight />
              </a>
            )}
            <button
              aria-label={zoom ? "Fit to screen" : "Zoom in"}
              onClick={() => magnify()}
            >
              {zoom ? <FiZoomOut /> : <FiZoomIn />}
            </button>
            <button
              aria-label={"Close " + kind}
              onClick={() => modal.current?.close()}
            >
              <FiX />
            </button>
          </div>
          {controls(true)}
          <div
            className={"lightStage" + (zoom ? " zoomed" : "")}
            ref={stage}
            tabIndex={0}
            {...panel(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                magnify();
              }
            }}
          >
            <button
              className="magnifier"
              {...swipe}
              aria-label={zoom ? "Fit to screen" : "Inspect " + kind}
              onClick={magnify}
              tabIndex={-1}
            >
              {slides(true)}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
