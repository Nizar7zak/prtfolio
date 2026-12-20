"use client";
import { useState, useRef, useEffect } from "react";
import {
  FiTerminal,
  FiX,
  FiCornerDownLeft,
  FiClock,
  FiDroplet,
} from "react-icons/fi";
import {
  asset,
  Chapter,
  chapters,
  tabs,
  jobs,
  selectProjects,
} from "./content";
import { personalInfo as me } from "../data/portfolio";

interface Props {
  active: Chapter;
  go: (id: Chapter, project?: number) => void;
  step: number;
  work: number;
  theme: number;
  preview: number;
  job: number;
  focus: number;
  cat: number;
  changeTheme: () => void;
  close: () => void;
  openArcade: () => void;
}
const catArt = ["   /\\_/\\", "  ( o.o )  meow!", "   > ^ <"];
const projectCommands = selectProjects.map((f) => f.short.toLowerCase());
const projectNumber = (index: number) => String(index + 1).padStart(2, "0");
const projectRange = "01–" + projectNumber(selectProjects.length - 1);

function projectIndex(command: string) {
  const key = command.replace(/^projects\//, "");
  return selectProjects.findIndex(
    (p, i) =>
      key === String(i + 1) ||
      key === projectNumber(i) ||
      key === projectCommands[i] ||
      key === p.id ||
      key === p.name.toLowerCase() ||
      (key === "gaza" && p.id === "emergency-committee"),
  );
}

const commands = [
  ...chapters,
  ...projectCommands,
  "gaza",
  "whoami",
  "skills",
  "cv",
  "theme",
  "cat",
  "play",
  "clear",
  "help",
  "exit",
  "ls",
];

type Role = (typeof jobs)[number];
type OutputLine = string | string[];

const currentRoles = jobs.filter((role) => role.period.end === "current");
const teaching = [
  "// Students taught",
  "  AWS re/Start       150+",
  "  Code Academy       200+",
];

function roleDates({ start, end }: Role["period"]) {
  const month = (date: typeof start) =>
    date.month.slice(0, 3) + " " + date.year;
  return month(start) + " – " + (end === "current" ? "Present" : month(end));
}

// Keep individual names together in the narrow console.
function techRows(tools: string[]) {
  const rows: string[] = [];
  for (const tool of tools) {
    const row = rows.at(-1);
    if (row && row.length + tool.length + 3 <= 30) {
      rows[rows.length - 1] += " · " + tool;
    } else rows.push("  " + tool);
  }
  return rows;
}

function projectLines(index: number, step: number) {
  const project = selectProjects[index];
  if (!project) return [];
  const lines = [
    "// Project file",
    "const project = {",
    '  name: "' + project.name + '",',
    ...(project.company
      ? ['  company: "' + project.company + '",']
      : project.liveUrl
        ? [
            '  host: "' +
              new URL(project.liveUrl).hostname.replace(/^www\./, "") +
              '",',
          ]
        : []),
    project.year === "current"
      ? '  status: "Current"'
      : "  year: " + project.year.end,
    "};",
  ];
  if (project.screens.length) {
    lines.push(
      "",
      project.concept
        ? "// Concept previews"
        : project.screens.some((s) => s.diagram)
          ? "// Project visuals"
          : "// Screenshots",
      ...project.screens.map(
        (shot, i) => (step === i ? "→ " : "  ") + shot.title,
      ),
    );
  }
  if (project.steps.length) {
    lines.push(
      "",
      "// " + (project.section ?? "Product flow"),
      ...project.steps.map((label, i) => projectNumber(i) + "  " + label),
    );
  }
  if (project.tech.length)
    lines.push("", "// Built with", ...techRows(project.tech));
  return lines;
}

const code = (active: Chapter, w: number, j: number, step: number) => {
  const job = jobs[j];
  const info = {
    home: [
      "// A little about me",
      "const nezar = {",
      '  role: "' + me.title + '",',
      '  basedIn: "' + me.location + '",',
      '  team: "Bayzat",',
      "  openToWork: true",
      "};",
      "",
      "// Current roles",
      ...currentRoles.map(
        (role) =>
          "  " + role.company + (role.id === "metachain" ? " · part-time" : ""),
      ),
      "",
      "// My toolkit",
      "const stack = [",
      '  "TypeScript", "Python",',
      '  "Next.js", "PostgreSQL",',
      '  "MCP", "RAG", "AWS"',
      "];",
      "",
      ...teaching,
    ],
    projects: active === "projects" ? projectLines(w, step) : [],
    experience: [
      "// Career history",
      "const role = {",
      '  company: "' + job.company + '",',
      "  title:",
      '    "' + job.title + '",',
      '  region: "' + job.country + '",',
      ...(job.id === "metachain"
        ? ['  mode: "Remote · part-time",']
        : job.id === "bayzat"
          ? ['  mode: "Remote",']
          : []),
      "  dates:",
      '    "' + roleDates(job.period) + '"',
      "};",
      "",
      "// Tools",
      ...techRows(job.stack),
      "",
      "// Timeline",
      ...jobs.map(({ period, company }, i) => {
        const end = period.end === "current" ? "now" : period.end.year;
        return (
          (i === j ? "→ " : "  ") +
          period.start.year +
          "–" +
          end +
          "  " +
          company
        );
      }),
    ],
    about: [
      "// Background",
      "const profile = {",
      '  degree: "Bachelor’s",',
      '  field: "Engineering",',
      "  languages: [",
      ...me.languages.map((l) => '    "' + l + '",'),
      "  ],",
      "  awsCredentials: 4",
      "};",
      "",
      "// Recognition",
      "  Bayzat Rising Star · 2025",
      "  CTO recommendation",
      "",
      ...teaching,
    ],
    impact: [
      "// What makes me happy",
      "",
      "const community = {",
      '  platform: "Gaza Connect",',
      '  teaching: "Gaza Sky Geeks",',
      '  mentoring: "TAP"',
      "};",
      "",
      ...teaching,
      "",
      "// Mentoring now",
      "  Career mentor at TAP",
    ],
    contact: [
      "// Open to work",
      "const contact = {",
      '  name: "Nezar Zakout",',
      "  email:",
      '    "' + me.email + '",',
      '  basedIn: "' + me.location + '"',
      "};",
      "",
      "// Find me online",
      "github.com/" + me.githubUsername,
      me.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      "",
      "// Thanks for visiting",
      "return soon();",
    ],
  };
  return info[active];
};
function Tokens({ line }: { line: string }) {
  if (line.startsWith("//")) return <i>{line}</i>;
  if (line.startsWith("→")) return <b>{line}</b>;
  return (
    <>
      {line
        .split(/("[^"]*"|\b(?:true|const|return|\d+)\b|\w+(?=:)|\w+(?=\())/g)
        .map((str, i) => {
          if (i % 2 === 0) return str;
          const key = str.startsWith('"')
            ? "str"
            : /^(true|return|const)$/.test(str)
              ? "kw"
              : /^\d/.test(str)
                ? "num"
                : line.includes(str + "(")
                  ? "fn"
                  : "prop";
          return (
            <span key={i} className={key}>
              {str}
            </span>
          );
        })}
    </>
  );
}

function ProjectList({
  run,
  preview,
}: {
  run: (command: string) => void;
  preview: number;
}) {
  return (
    <>
      <div style={{ padding: "0 3cqw 0.65em 10.5cqw", color: "#bbc3cc" }}>
        {"// Pick a name or type a number"}
      </div>
      {/* The console's line counter doubles as each project's shortcut. */}
      <ol
        aria-label="Projects"
        className="shortcuts"
        style={{ listStyle: "none", padding: 0, margin: 0 }}
      >
        {selectProjects.map(({ id, name, year }, i) => (
          <li
            className="line"
            data-noticed={preview === i ? true : undefined}
            key={id}
            style={{ animationDelay: i * 24 + "ms" }}
          >
            <button
              type="button"
              title={"Open " + name + " · " + projectCommands[i]}
              aria-label={"Open project " + projectNumber(i) + ", " + name}
              onClick={() => run(projectNumber(i))}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "1ch",
                textAlign: "left",
                width: "100%",
                minHeight: 28,
              }}
            >
              {name}
              <small style={{ color: "var(--str)" }}>
                {year === "current" ? "Current" : year.end}
              </small>
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}

function LocalTime() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="clock">
      <FiClock />
      Ismailia, EG <time>{now}</time>
    </div>
  );
}
function CommandLine({
  active,
  work,
  preview,
  step,
  job,
  cat,
  openArcade,
  go,
  close,
  changeTheme,
}: Props) {
  const [history, update] = useState<OutputLine[]>([]);
  const [clear, reset] = useState(false);
  const [query, edit] = useState("");
  const historyKeys = useRef<string[]>([]),
    index = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = log.current!;
    node.scrollTop = history.length ? node.scrollHeight : 0;
  }, [history]);
  function run(raw: string) {
    const command = raw
      .trim()
      .toLowerCase()
      .replace(/^cd +/, "")
      .replace(/\/$/, "");
    if (!command) return;
    edit("");
    historyKeys.current.push(raw);
    index.current = historyKeys.current.length;
    let out: OutputLine[] = [];
    const chapter = chapters.find(
      (s, i) => command === s || command === tabs[i],
    );
    const target = projectIndex(command);
    if (target >= 0) {
      go("projects", target);
      out = ["→ " + selectProjects[target].name];
    } else if (chapter) {
      go(chapter);
      if (chapter === "projects") {
        reset(false);
        update([]);
        return;
      }
      out = ["→ " + chapter];
    } else
      switch (command) {
        case "help":
        case "ls":
          out = [
            "// Jump to a chapter",
            [...chapters],
            "// Name or number · " + projectRange,
            projectCommands,
            "// More commands",
            ["whoami", "skills", "cv"],
            ["theme", "cat", "play", "clear", "exit"],
            "",
            "Tab completes a command.",
            "↑ and ↓ recall commands.",
          ];
          break;
        case "whoami":
          out = [
            me.name + " " + me.lastName,
            ...currentRoles.flatMap((role) => [
              role.title + " at " + role.company,
              "  " + role.location,
            ]),
            "",
            me.location,
            "Working on Builder and Cowork at Bayzat",
            me.email,
          ];
          break;
        case "skills":
          out = [
            "// AI",
            "MCP · RAG · Agent evals",
            "Multi-model LLMs",
            "// Languages",
            "TypeScript · JavaScript",
            "Python · SQL · PHP · Swift",
            "// Apps and data",
            "Next.js · React · Node.js",
            "Laravel · Stripe · Prisma",
            "PostgreSQL · Supabase · MySQL",
            "// Infrastructure",
            "AWS · Docker · Terraform",
            "GitHub Actions",
          ];
          break;
        case "cv": {
          const a = document.createElement("a");
          a.href = asset("/cv.pdf");
          a.download = "Nezar_Zakout_CV.pdf";
          a.click();
          out = ["→ Downloading CV"];
          break;
        }
        case "theme":
          changeTheme();
          out = ["→ Portfolio colors changed"];
          break;
        case "play":
        case "game":
        case "bounce":
          openArcade();
          out = ["→ Arcade / BounceGame"];
          break;
        case "cat":
          out = catArt;
          break;
        case "clear":
          reset(true);
          update([]);
          return;
        case "exit":
          close();
          return;
        default:
          out = ["Unknown command.", ["help"]];
      }
    update((old) => [...old, "", "> " + raw, ...out].slice(-90));
  }
  const showIndex = active === "projects" && work === -1 && !clear;
  const lines = clear || showIndex ? [] : code(active, work, job, step);
  return (
    <>
      <div className="log" ref={log}>
        {!clear && (
          <>
            <div className="terminalLogo" aria-hidden="true">
              NEZAR
            </div>
            <div className="path">
              <b>~/portfolio</b> / {tabs[chapters.indexOf(active)]}
            </div>
          </>
        )}
        <div className="listing">
          {showIndex && <ProjectList run={run} preview={preview} />}
          {lines.map((line, i) => (
            <div
              key={i}
              className="line"
              style={{ animationDelay: i * 24 + "ms" }}
            >
              <Tokens line={line} />
            </div>
          ))}
          {cat > 0 &&
            !clear &&
            active === "home" &&
            catArt.map((v) => (
              <div className="line" key={v}>
                <b>{v}</b>
              </div>
            ))}
          <div role="log" aria-label="Console output" aria-live="polite">
            {history.map((v, i) => (
              <div
                key={i}
                className="line"
                style={
                  Array.isArray(v)
                    ? { display: "flex", flexWrap: "wrap", columnGap: "1.5ch" }
                    : undefined
                }
              >
                {Array.isArray(v) ? (
                  v.map((command) => (
                    <button
                      key={command}
                      type="button"
                      style={{ minHeight: 28 }}
                      onClick={() => run(command)}
                    >
                      {command}
                    </button>
                  ))
                ) : v.startsWith("> ") ? (
                  <b>{v}</b>
                ) : (
                  <Tokens line={v} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <form
        className="prompt"
        onSubmit={(e) => {
          e.preventDefault();
          run(query || "help");
        }}
      >
        <div className="quick">
          Try{" "}
          {(active !== "projects"
            ? ["help", "skills", "cat", "play"]
            : showIndex
              ? projectCommands.slice(0, 4)
              : ["projects", "help", "play"]
          ).map((key) => (
            <button key={key} type="button" onClick={() => run(key)}>
              {key}
            </button>
          ))}
        </div>
        <label>
          <span>❯</span>
          <input
            aria-label="Console command"
            ref={input}
            value={query}
            maxLength={64}
            autoCapitalize="none"
            autoCorrect="off"
            enterKeyHint="go"
            autoComplete="off"
            spellCheck="false"
            placeholder={
              showIndex ? "Project number or command" : "Type a command..."
            }
            onChange={(e) => edit(e.target.value)}
            onKeyDown={(e) => {
              const list = historyKeys.current;
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                index.current = Math.min(
                  list.length,
                  Math.max(0, index.current + (e.key === "ArrowUp" ? -1 : 1)),
                );
                edit(list[index.current] || "");
              }
              if (e.key === "Tab" && !e.shiftKey && query.trim()) {
                const prefix = query.trim().toLowerCase();
                const match = commands.find(
                  (c) => c.startsWith(prefix) && c !== prefix,
                );
                if (match) {
                  e.preventDefault();
                  edit(match);
                }
              }
            }}
          />
          <button aria-label="Run command">
            <FiCornerDownLeft />
          </button>
        </label>
      </form>
    </>
  );
}
export default function Console(props: Props) {
  const { active, work, job } = props;
  const tones = ["Blue", "Mint", "Silver"];
  const nextTheme =
    "Switch to the " + tones[(props.theme + 1) % tones.length] + " theme";
  useEffect(() => {
    if (props.focus)
      document
        .querySelector<HTMLInputElement>(".prompt input")
        ?.focus({ preventScroll: true });
  }, [props.focus]);
  return (
    <aside aria-label="Interactive console">
      <div className="consoleTitle">
        <FiTerminal />
        Console.log
        <button
          title={nextTheme}
          className="paletteControl"
          aria-label={tones[props.theme] + " theme. " + nextTheme}
          onClick={props.changeTheme}
        >
          <FiDroplet />
          <span aria-live="polite">{tones[props.theme]}</span>
        </button>
        <button aria-label="Close console" onClick={props.close}>
          <FiX />
        </button>
      </div>
      <CommandLine
        key={
          active +
          (active === "projects" ? work : active === "experience" ? job : "")
        }
        {...props}
      />
      <LocalTime />
    </aside>
  );
}
