"use client";
import {
  useState,
  useEffect,
  useRef,
  useCallback,
  lazy,
  Suspense,
} from "react";
import {
  FiTerminal,
  FiX,
  FiMenu,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiFileText,
  FiHash,
  FiHeart,
  FiCode,
  FiCopy,
  FiCheck,
  FiArrowUp,
} from "react-icons/fi";
import { VscJson, VscSymbolNamespace } from "react-icons/vsc";
import { personalInfo as me } from "../data/portfolio";
import {
  chapters,
  tabs,
  asset,
  Chapter,
  chapterHash,
  jobs,
  selectProjects,
} from "./content";
import Cover from "./Cover";
import Impact from "./Impact";
import Horizon from "./Horizon";
import AudioButton from "./AudioButton";
import Console from "./Console";
import { About } from "./Chapters";
import Projects from "./Projects";
import Experience from "./Experience";

const icons = [
  FiCode,
  VscSymbolNamespace,
  VscJson,
  FiHash,
  FiHeart,
  FiTerminal,
];
const Arcade = lazy(() => import("./Arcade"));

function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 39 22" width="36" fill="currentColor">
      <path d="M0 21V1h5v4h4v4h4V1h5v20h-5v-5H9v-4H5v9zM21 1h18v6h-4v4h-4v4h-3v1h11v5H21v-6h3v-4h4V7h4V6H21z" />
    </svg>
  );
}
function Contact({ go }: { go: (id: Chapter) => void }) {
  const [copied, setCopied] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied("Copied!");
    } catch {
      const sel = getSelection(),
        range = document.createRange();
      range.selectNodeContents(document.getElementById("email")!);
      sel?.removeAllRanges();
      sel?.addRange(range);
      setCopied(document.execCommand("copy") ? "Copied!" : "Select to copy");
    }
    setTimeout(() => setCopied(""), 2200);
  }
  return (
    <section id="contact" tabIndex={-1} className="contact scene">
      <Horizon />
      <div className="invitation">
        <div className="tag">
          <span />
          Open to work
        </div>
        <h2>
          Let’s build<span>.</span>
        </h2>
        <div className="emailrow">
          <a id="email" href={"mailto:" + me.email}>
            {me.email}
          </a>
          <button onClick={copy} aria-label="Copy email address">
            {copied ? <FiCheck /> : <FiCopy />}
          </button>
          {copied && <small role="status">{copied}</small>}
        </div>
        <a className="phone" href={"tel:" + me.phone}>
          {me.phoneDisplay}
        </a>
        <button className="back" onClick={() => go("home")}>
          <FiArrowUp />
          Back to top
        </button>
      </div>
    </section>
  );
}
export default function Portfolio() {
  const [active, setActive] = useState<Chapter>("home");
  const [desktop, setDesktop] = useState(true);
  const [overlay, setOverlay] = useState(false),
    [menu, setMenu] = useState(false);
  const [paused, pause] = useState(false),
    [theme, setTheme] = useState(0);
  const [preview, setPreview] = useState(0);
  const [work, setWork] = useState(-1),
    [job, setJob] = useState(0);
  const [cat, petCat] = useState(0);
  const [arcade, setArcade] = useState(false);
  const openArcade = () => setArcade(true);
  const [focus, requestFocus] = useState(0);

  const scope = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  const consoleTrigger = useRef<HTMLButtonElement>(null);
  const [step, advance] = useState(0);
  const workIndex = useRef(-1);
  const jobIndex = useRef(0);
  const selectJob = (i: number) => {
    if (i === jobIndex.current) return;
    jobIndex.current = i;
    setJob(i);
    history.pushState(
      null,
      "",
      chapterHash("experience", workIndex.current, i),
    );
  };
  const selectWork = useCallback((i: number) => {
    if (i === workIndex.current) return;
    workIndex.current = i;
    if (i >= 0) setPreview(i);
    setWork(i);
    advance(0);
  }, []);
  const choose = (i: number) => {
    if (i === work) return;
    selectWork(i);
    history.pushState(null, "", chapterHash("projects", i));
  };

  const go = useCallback(
    (chapter: Chapter, project?: number, restore = false) => {
      setOverlay(false);
      setMenu(false);
      if (chapter === "projects") selectWork(project ?? -1);
      const target = document.getElementById(chapter);
      const editor = scope.current;
      if (!target || !editor) return;
      const hash = chapterHash(chapter, workIndex.current, jobIndex.current);
      if (!restore && location.hash !== hash) history.pushState(null, "", hash);
      const instant =
        restore ||
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        editor.closest(".still") !== null;
      const distance = Math.abs(target.offsetTop - editor.scrollTop);
      const jump = distance > editor.clientHeight * 1.45;
      target.scrollIntoView({
        behavior: instant || jump ? "instant" : "smooth",
        block: "start",
      });
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
      if (jump && !instant)
        target.animate([{ opacity: 0.44 }, { opacity: 1 }], {
          duration: 200,
          easing: "ease-out",
        });
    },
    [selectWork],
  );
  const showConsole = useCallback(() => {
    setMenu(false);
    setDesktop(true);
    if (matchMedia("(max-width: 960px)").matches) setOverlay(true);
    requestFocus((n) => n + 1);
  }, []);
  const hideConsole = useCallback(() => {
    if (matchMedia("(max-width: 960px)").matches) setOverlay(false);
    else setDesktop(false);
    requestAnimationFrame(() => consoleTrigger.current?.focus());
  }, []);
  useEffect(() => {
    const media = matchMedia("(max-width: 960px)");
    const reset = () => {
      setOverlay(false);
      setMenu(false);
    };
    media.addEventListener("change", reset);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) {
        reset();
        if (document.activeElement instanceof HTMLElement)
          document.activeElement.blur();
      }
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !(
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLSelectElement ||
          e.target instanceof HTMLTextAreaElement
        ) &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault();
        showConsole();
      }
    };
    window.addEventListener("keydown", key);
    const editor = scope.current!;
    const sections = chapters.map((id) => document.getElementById(id)!);
    let urlTimer = 0;
    // Resizing while the fonts load can report Home before the initial
    // fragment has been handled. Keep the requested address until then.
    let pendingRoute = location.hash;
    const sync = () => {
      const mark = editor.scrollTop + editor.clientHeight * 0.43;
      const index = sections.reduce(
        (k, el, i) => (el.offsetTop <= mark ? i : k),
        0,
      );
      setActive(chapters[index]);
      window.clearTimeout(urlTimer);
      urlTimer = window.setTimeout(() => {
        if (pendingRoute && location.hash === pendingRoute) return;
        const hash = chapterHash(
          chapters[index],
          workIndex.current,
          jobIndex.current,
        );
        if (location.hash !== hash && (index !== 0 || location.hash))
          history.replaceState(null, "", hash);
      }, 220);
      const current = sections[index];
      editor.classList.toggle(
        "reading",
        index > 0 &&
          index < chapters.length - 1 &&
          current.offsetTop + current.offsetHeight >
            editor.scrollTop + editor.clientHeight + 9,
      );

      bar.current!.style.transform =
        "scaleX(" +
        editor.scrollTop /
          Math.max(1, editor.scrollHeight - editor.clientHeight) +
        ")";
    };
    const observer = new ResizeObserver(sync);
    sections.forEach((el) => observer.observe(el));
    editor.addEventListener("scroll", sync, { passive: true });
    function restore() {
      pendingRoute = "";
      window.clearTimeout(urlTimer);
      const [id, slug] = location.hash.slice(1).split("/");
      const chapter = chapters.find((c) => c === id) ?? "home";
      if (chapter === "experience") {
        jobIndex.current = Math.max(
          0,
          jobs.findIndex((j) => j.id === slug),
        );
        setJob(jobIndex.current);
      }
      go(
        chapter,
        chapter === "projects"
          ? selectProjects.findIndex((p) => p.id === slug)
          : undefined,
        true,
      );
    }
    // Wait for text metrics before aligning a direct link inside the editor.
    let initial = 0,
      disposed = false;
    if (pendingRoute) {
      document.fonts.ready.then(() => {
        if (!disposed && pendingRoute && location.hash === pendingRoute)
          initial = requestAnimationFrame(restore);
      });
    }
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("hashchange", restore);
      disposed = true;
      cancelAnimationFrame(initial);
      window.clearTimeout(urlTimer);
      observer.disconnect();
      editor.removeEventListener("scroll", sync);
      media.removeEventListener("change", reset);
      window.removeEventListener("keydown", key);
    };
  }, [showConsole, go]);
  const nav = chapters.map((id, i) => {
    const Icon = icons[i];
    return (
      <button
        key={id}
        onClick={() => go(id)}
        aria-current={active === id ? "location" : undefined}
      >
        <Icon />
        {tabs[i]}
      </button>
    );
  });
  return (
    <div
      className={
        "workspace theme" +
        theme +
        (desktop ? "" : " wide") +
        (paused ? " still" : "") +
        (overlay ? " overlay" : "")
      }
      data-chapter={active}
    >
      <div className="stage" inert={overlay}>
        <header>
          <button
            className="hamburger"
            aria-label="Toggle files"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <FiX /> : <FiMenu />}
          </button>
          <div className="current">{tabs[chapters.indexOf(active)]}</div>
          <nav aria-label="Portfolio files">{nav}</nav>
          <button
            className="arcadeTrigger"
            onClick={() => {
              petCat((x) => x + 1);
              openArcade();
            }}
            aria-label="Open BounceGame arcade"
            aria-haspopup="dialog"
            title="Play BounceGame"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 16"
              shapeRendering="crispEdges"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4 0h5v2h6V0h5v2h2v4h2v10h-5v-2h-2v-2H7v2H5v2H0V6h2V2h2zm1 4v2H3v2h2v2h2V8h2V6H7V4zm10 3v2h2V7zm3-3v2h2V4z"
              />
            </svg>
            <span>Arcade</span>
          </button>
          <button
            className="openConsole"
            aria-label="Open console"
            title="Open console (/)"
            ref={consoleTrigger}
            onClick={showConsole}
          >
            <FiTerminal />
            <span>Console</span>
          </button>
          <div ref={bar} className="progress" />
        </header>
        {menu && (
          <div className="scrim" onClick={() => setMenu(false)}>
            <nav aria-label="Files" className="fileList">
              {nav}
            </nav>
          </div>
        )}
        <main ref={scope} aria-label="Portfolio" tabIndex={0}>
          <Cover
            projects={() => go("projects")}
            paused={paused}
            pause={() => pause((v) => !v)}
          />
          <Projects
            selected={work}
            feature={preview}
            preview={setPreview}
            select={choose}
            {...{ step, advance, openArcade }}
          />
          <Experience selected={job} select={selectJob} />
          <About />
          <Impact />
          <Contact go={go} />
        </main>

        <footer className="dock">
          <button className="logo" onClick={() => go("home")} aria-label="Home">
            <Mark />
          </button>
          <a
            href={me.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FiGithub />
            <span>GitHub</span>
          </a>
          <a
            href={me.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
            <span>LinkedIn</span>
          </a>
          <a
            href={asset("/cv.pdf")}
            download="Nezar_Zakout_CV.pdf"
            className="shortcv"
            aria-label="Download CV"
          >
            <FiFileText />
          </a>
          <AudioButton />
          <button
            className="reach"
            onClick={() =>
              active === "contact"
                ? (location.href = "mailto:" + me.email)
                : go("contact")
            }
          >
            {active === "contact" ? "Email me" : "Contact me"}{" "}
            <FiArrowUpRight />
          </button>
        </footer>
      </div>
      {overlay && (
        <button
          className="shade"
          aria-label="Dismiss console"
          onClick={hideConsole}
        />
      )}
      <div className="panel">
        <Console
          {...{ active, go, work, job, focus, cat, step, openArcade, preview }}
          theme={theme}
          changeTheme={() => setTheme((t) => (t + 1) % 3)}
          close={hideConsole}
        />
      </div>
      {arcade && (
        <Suspense fallback={null}>
          <Arcade close={() => setArcade(false)} />
        </Suspense>
      )}
    </div>
  );
}
