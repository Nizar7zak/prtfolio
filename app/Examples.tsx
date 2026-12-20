"use client";
import { useRef, useState } from "react";
import {
  FiX,
  FiArrowRight,
  FiCheck,
  FiRotateCcw,
  FiGrid,
  FiBarChart2,
  FiMonitor,
  FiUsers,
} from "react-icons/fi";
const examples = {
  "emergency-committee": {
    title: "Finding a research partner",
    detail:
      "I built the academic directory, research profiles, and application process. Gaza Connect scores matches based on each researcher’s expertise and their university’s priorities.",
    outcome:
      "Gaza Connect is live. Choose a topic to see how the suggested opportunity changes.",
    tech: "Next.js · Supabase · PostgreSQL · RLS · Resend",
    widget: Matching,
  },
  "bayzat-builder": {
    title: "A prompt becomes an app",
    detail:
      "I built the chat interface and code editor. A WebSocket stream lets teams watch their Next.js app take shape. They can inspect the database and test the app in a live preview.",
    outcome:
      "The finished app connects to Bayzat’s APIs. Choose a leave planner or an onboarding checklist to see what Builder can generate.",
    tech: "TypeScript · Next.js · WebSockets · Bayzat APIs",
    widget: Builder,
  },
  "bayzat-cowork": {
    title: "One file, two audiences",
    detail:
      "I designed Cowork so teams can turn company data into slides, interactive dashboards, documents, spreadsheets, and prototypes. They can publish their work in Bayzat.",
    outcome:
      "A team lead might need a slide showing the total number of hires for the quarter. A recruiter might want to see the same data by month or team.",
    tech: "AI agents · File inputs · Data visualization",
    widget: Report,
  },
  evnno: {
    title: "From preview to publication",
    detail:
      "I built evnno at Metachain so freelancers can generate a landing page from a business listing and show it to a client before asking for payment.",
    outcome:
      "When the client pays through Stripe, the site goes live automatically.",
    tech: "AI page generation · Stripe · Vercel",
    widget: Checkout,
  },
};

function Switch({
  options,
  selected,
  choose,
}: {
  options: string[];
  selected: number;
  choose: (n: number) => void;
}) {
  return (
    <div className="exSwitch">
      {options.map((name, i) => (
        <button
          key={name}
          aria-pressed={i === selected}
          onClick={() => choose(i)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

function Matching() {
  const [i, select] = useState(0);
  const opportunities = [
    ["Water quality study", "Environmental engineering", "Water systems"],
    ["Community health survey", "Public health", "Epidemiology"],
    ["Arabic language research", "Computer science", "Language models"],
  ];
  const [title, field, interest] = opportunities[i];
  return (
    <>
      <small>Choose a research topic</small>
      <Switch
        options={["Water", "Health", "AI"]}
        selected={i}
        choose={select}
      />
      <div className="exCard" key={i} aria-live="polite">
        <small>
          <FiUsers /> Academic profile
        </small>
        <strong>{field}</strong>
        <span>{interest}</span>
        <hr />
        <small>Suggested opportunity</small>
        <strong>{title}</strong>
        <span>Next step · Moderated application</span>
      </div>
    </>
  );
}
function Builder() {
  const [type, choose] = useState(0);
  const [day, setDay] = useState(1);
  const [tasks, setTasks] = useState([true, true, false]);
  return (
    <>
      <small>Choose a sample prompt</small>
      <Switch
        options={["Plan leave", "Onboard a new hire"]}
        selected={type}
        choose={choose}
      />
      <div className="exCard" key={type}>
        {!type ? (
          <>
            <small>
              <FiGrid /> Team leave
            </small>
            <strong>Who’s away?</strong>
            <Switch
              options={["M", "Tu", "W", "Th", "F"]}
              selected={day}
              choose={setDay}
            />
            <div className="exDay" aria-live="polite">
              {["Lina", "Lina & Omar", "Omar", "Sara", "Everyone’s in"][day]}
            </div>
          </>
        ) : (
          <>
            <small>Onboarding checklist</small>
            <strong aria-live="polite">
              {tasks.filter(Boolean).length} of 3 complete
            </strong>
            {["Set up email", "Set up the laptop", "Meet the team"].map(
              (t, i) => (
                <label key={t}>
                  <input
                    checked={tasks[i]}
                    type="checkbox"
                    onChange={() =>
                      setTasks(tasks.map((v, k) => (i === k ? !v : v)))
                    }
                  />
                  {t}
                </label>
              ),
            )}
          </>
        )}
      </div>
    </>
  );
}
function Report() {
  const [view, choose] = useState(0);
  const data =
    view === 2
      ? ([
          ["Engineering", 12],
          ["Design", 7],
          ["Operations", 5],
        ] as const)
      : ([
          ["January", 6],
          ["February", 8],
          ["March", 10],
        ] as const);
  return (
    <>
      <small>hiring.csv · Q1</small>
      <Switch
        options={["Slide", "By month", "By team"]}
        selected={view}
        choose={choose}
      />
      <div
        className={"exCard" + (!view ? " slideView" : "")}
        key={view}
        aria-live="polite"
      >
        {!view ? (
          <>
            <small>
              <FiMonitor /> Hiring review
            </small>
            <strong>24 new hires</strong>
            <span>Across three teams in Q1</span>
          </>
        ) : (
          <>
            <small>
              <FiBarChart2 /> New hires
            </small>
            {data.map(([label, value]) => (
              <div key={label} className="exBars">
                <span>
                  {label}
                  <b>{value}</b>
                </span>
                <i style={{ width: (100 * value) / 12 + "%" }} />
              </div>
            ))}
          </>
        )}
      </div>
    </>
  );
}
function Checkout() {
  const [phase, next] = useState(0);
  return (
    <>
      <small>Simulated workflow · No real payments</small>
      <div className="exCard">
        <small>Client project</small>
        <strong>Canal Coffee</strong>
        {[
          "AI landing page",
          "Client approval",
          "Stripe payment",
          "Publish site",
        ].map((name, i) => (
          <div
            key={name}
            className={"exStatus" + (phase === 2 || phase >= i ? " done" : "")}
          >
            <span>
              {phase === 2 || phase >= i ? <FiCheck /> : "0" + (i + 1)}
            </span>
            {name}
          </div>
        ))}
      </div>
      <button className="nextExample" onClick={() => next((phase + 1) % 3)}>
        {["Approve preview", "Simulate payment", "Published · Replay"][phase]}{" "}
        {phase === 2 ? <FiRotateCcw /> : <FiArrowRight />}
      </button>
    </>
  );
}
export default function Examples({
  id,
  name,
  label = "Try an example",
}: {
  id: string;
  name: string;
  label?: string;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);
  if (!Object.hasOwn(examples, id)) return null;
  const {
    title,
    detail,
    outcome,
    tech,
    widget: Widget,
  } = examples[id as keyof typeof examples];
  return (
    <>
      <button
        className="exampleBtn"
        aria-haspopup="dialog"
        onClick={() => {
          setStarted(true);
          modal.current?.showModal();
        }}
      >
        {label} <FiArrowRight />
      </button>
      <dialog
        className="example"
        ref={modal}
        aria-label={name + " interactive example"}
        onClose={() => setStarted(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div className="exampleTop">
          <span>
            {name} <i>/</i> Example
          </span>
          <button
            onClick={() => modal.current?.close()}
            aria-label="Close example"
          >
            <FiX />
          </button>
        </div>
        <div className="exSpread">
          <div className="exText">
            <h3>
              {title}
              <span>.</span>
            </h3>
            <p>{detail}</p>
            <p>{outcome}</p>
            <small>{tech}</small>
          </div>
          <div className={"exArt sample-" + id}>
            <div className="exPanel">{started && <Widget />}</div>
            <small>Interactive concept · Fictional data</small>
          </div>
        </div>
      </dialog>
    </>
  );
}
