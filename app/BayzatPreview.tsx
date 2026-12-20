import { FiArrowUp, FiCalendar, FiLink, FiFileText } from "react-icons/fi";

// Small, self-contained motion studies. These are all fictional examples.
export function BayzatPreview({ builder }: { builder: boolean }) {
  return (
    <span className={"conceptScene " + (builder ? "leave" : "slides")}>
      <span className="demoPrompt">
        <svg viewBox="0 0 32 32" fill="currentColor">
          <path d="M12 4Q13.5 15 24 17Q13.5 18 12 30Q11 18 0 17Q11 15 12 4M24 0Q25 7 32 8Q25 9 24 16Q23 9 16 8Q23 7 24 0" />
        </svg>
        <span className="demoTyped">
          {builder
            ? "Build a weekly leave planner"
            : "Turn hiring.csv into slides"}
        </span>
        <FiArrowUp />
      </span>
      {builder ? (
        <span className="demoPage demoPlanner">
          <span className="plannerTitle">
            <FiCalendar /> Team leave{" "}
            <span>
              <FiLink />
              Bayzat API
            </span>
          </span>
          <span className="demoWeek">
            <span>Team</span>
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </span>
          {["Lina", "Omar", "Sara"].map((name, i) => (
            <span className="leaveRow" key={name}>
              <span>
                <i>{name[0]}</i>
                {name}
              </span>
              <b>{i === 2 ? "Time off" : "Annual leave"}</b>
            </span>
          ))}
        </span>
      ) : (
        <span className="demoPage demoDeck">
          <span className="slideTop">
            <FiFileText /> hiring.csv <span>01 / 06</span>
          </span>
          <span className="demoQuarter">Q1 / PEOPLE</span>
          <strong>Hiring review</strong>
          <span className="newHires">24 new hires across 3 teams</span>
          <span className="slideTicks" />
          <svg viewBox="-100 -100 200 200" fill="none">
            <g transform="rotate(90)">
              {["#a699ff", "#5685ef", "#99d7fa", "#69dbb7"].map((tone, i) => (
                <circle
                  key={tone}
                  r={91 - i * 17}
                  stroke={tone}
                  strokeWidth="17.5"
                  pathLength="100"
                  strokeDasharray="100"
                />
              ))}
            </g>
          </svg>
        </span>
      )}
      <span className="sampleCredit">Concept · Sample data</span>
    </span>
  );
}
