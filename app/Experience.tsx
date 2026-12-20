"use client";

import { useRef, type CSSProperties, type KeyboardEvent } from "react";
import {
  FiArrowUpRight,
  FiCamera,
  FiFolder,
  FiMaximize2,
  FiPlus,
  FiX,
} from "react-icons/fi";
import {
  asset,
  jobs,
  workPhotos,
  selectProjects,
  screenAsset,
} from "./content";
import Skyline from "./Skyline";

type Choice = { selected: number; select: (i: number) => void };

// Keep the editorial highlights tied to the employer even if the CV is reordered.
const moments: Record<string, { challenge: string; decision: string }> = {
  bayzat: {
    challenge:
      "How can teams use company data to build apps and reports while limiting what AI agents can access and how much they can spend?",
    decision:
      "I developed Builder for custom apps and designed Cowork for slides and interactive dashboards. I also designed Wardyn to manage access and set spending limits for AI agents.",
  },
  metachain: {
    challenge:
      "Investment teams need to decide which deals to pursue and explain their reasoning to a committee.",
    decision:
      "I built OCTO Deal Desk to help investors screen opportunities. AI agents turn due diligence findings into reports for the investment committee.",
  },
  "all-tech": {
    challenge:
      "Museum visitors needed a way to try augmented reality on their phones. The team also wanted to reduce software licensing costs.",
    decision:
      "I launched the museum demo with 8th Wall, then tested React Three Fiber and an iOS App Clip as alternatives. I shared the demos and my recommendations with the team.",
  },
  gsg: {
    challenge:
      "How do you explain cloud networking to someone building their first app?",
    decision:
      "I used network diagrams to teach cloud networking to 150+ AWS re/Start students. At Code Academy, I taught 200+ students to build full-stack apps with React and Express.",
  },
};

const samples: Record<string, string[]> = {
  bayzat: ["bayzat-builder", "bayzat-cowork", "wardyn"],
  metachain: ["evnno", "octo"],
};

function RelatedWork({ company }: { company: string }) {
  const ids = samples[company];
  if (!ids) return null;
  return (
    <nav className="roleLinks" aria-label="Related work">
      {ids.map((id) => {
        const project = selectProjects.find((p) => p.id === id);
        if (!project) return null;
        const screen = project.screens[0];
        const cover = screen && screenAsset(screen, project.concept);
        return (
          <a
            key={id}
            href={"#projects/" + project.id}
            title={
              project.concept
                ? "View " + project.name + " concept with sample data"
                : "View " + project.name + " project"
            }
          >
            {cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" loading="lazy" src={cover} />
            )}
            <span>
              {project.short}
              <FiArrowUpRight aria-hidden />
            </span>
          </a>
        );
      })}
    </nav>
  );
}

function dateLabel(period: (typeof jobs)[number]["period"]) {
  const short = ({ month, year }: typeof period.start) =>
    month.slice(0, 3) + " " + year;
  return (
    short(period.start) +
    " – " +
    (period.end === "current" ? "Present" : short(period.end))
  );
}

function trackKeys(
  event: KeyboardEvent<HTMLButtonElement>,
  index: number,
  select: Choice["select"],
) {
  const choices: Record<string, number> = {
    ArrowLeft: (index + jobs.length - 1) % jobs.length,
    ArrowRight: (index + 1) % jobs.length,
    Home: 0,
    End: jobs.length - 1,
  };
  const target = choices[event.key];
  if (target === undefined || event.metaKey || event.altKey || event.ctrlKey)
    return;
  event.preventDefault();
  event.currentTarget.parentElement
    ?.querySelectorAll("button")
    [target]?.focus();
  select(target);
}

function RolePhoto({ photo }: { photo: (typeof workPhotos)[number] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const src = asset(photo.file);
  return (
    <>
      <button
        type="button"
        className={"rolePhoto photo-" + photo.role}
        aria-label={"Enlarge photo — " + photo.label}
        aria-haspopup="dialog"
        onClick={() => viewer.current?.showModal()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={photo.alt} />
        <span>
          {photo.label}
          <FiMaximize2 aria-hidden />
        </span>
      </button>
      <dialog
        className="workPhoto"
        ref={viewer}
        aria-label={photo.label}
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close();
        }}
      >
        <figure>
          <div>
            <span>
              <FiCamera aria-hidden /> {photo.label}
            </span>
            <button
              aria-label="Close photo"
              onClick={() => viewer.current?.close()}
            >
              <FiX />
            </button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={photo.alt} />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      </dialog>
    </>
  );
}

export default function Experience({ selected, select }: Choice) {
  const job = jobs[selected];
  const moment = moments[job.id];
  const photo = workPhotos.find((p) => p.role === job.id);
  return (
    <section
      className="career chapter"
      id="experience"
      tabIndex={-1}
      aria-labelledby="career-heading"
    >
      <Skyline role={selected} />
      <div className="filelabel">
        <FiFolder /> 02 / experience.json
      </div>
      <h2 id="career-heading">
        Where I’ve worked<span>.</span>
      </h2>
      <div
        className="positions"
        role="group"
        aria-label="Choose a role"
        style={{ "--stop": selected, "--count": jobs.length } as CSSProperties}
      >
        {jobs.map(({ period, title, company, id }, i) => (
          <button
            key={id}
            aria-pressed={i === selected}
            aria-controls="career-story"
            onClick={() => select(i)}
            onKeyDown={(event) => trackKeys(event, i, select)}
          >
            <span className="station">{company}</span>
            <span className="jobTitle">
              {title}
              {id === "metachain" && (
                <span className="partTime"> · Part-time</span>
              )}
              {workPhotos.some((p) => p.role === id) && (
                <FiCamera aria-label="Includes photo" />
              )}
            </span>
            <span
              className={
                "jobPeriod" + (period.end === "current" ? " ongoing" : "")
              }
            >
              {dateLabel(period)}
            </span>
          </button>
        ))}
      </div>
      <div id="career-story">
        <article className={photo ? "role photographed" : "role"} key={job.id}>
          <div className="roleInfo">
            <h3>
              <a
                href={job.id === "metachain" ? job.linkedIn : job.website}
                target="_blank"
                rel="noreferrer"
              >
                {job.companyFull}
                <FiArrowUpRight />
              </a>
            </h3>
            <div className="jobLocation">{job.location}</div>
            {photo ? (
              <RolePhoto photo={photo} />
            ) : (
              <RelatedWork company={job.id} />
            )}
            <div className="chips">
              {job.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
          <div className="careerDecision">
            {moment ? (
              <dl>
                <dt>Challenge</dt>
                <dd>{moment.challenge}</dd>
                <dt>My approach</dt>
                <dd>{moment.decision}</dd>
              </dl>
            ) : (
              <p>{job.bullets[0]}</p>
            )}
            <details>
              <summary>
                Role details <FiPlus />
              </summary>
              <ul>
                {job.bullets.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </details>
          </div>
        </article>
      </div>
    </section>
  );
}
