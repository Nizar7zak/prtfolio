"use client";

import {
  FiArrowUpRight,
  FiArrowDown,
  FiFolder,
  FiPlus,
  FiDownload,
} from "react-icons/fi";
import { asset, workPhotos } from "./content";
import {
  recommendations,
  type Recommendation,
  certifications,
  education,
  skillGroups,
  recognition,
  personalInfo,
} from "../data/portfolio";

function FileLabel({ label }: { label: string }) {
  return (
    <div className="filelabel">
      <FiFolder /> {label}
    </div>
  );
}
function Endorsement({ person }: { person: Recommendation }) {
  return (
    <figure>
      <blockquote cite={person.linkedIn}>“{person.excerpt}”</blockquote>
      <figcaption>
        <a
          className="byline"
          href={person.linkedIn}
          target="_blank"
          rel="noreferrer"
        >
          <span
            style={{ backgroundImage: "url(" + asset(person.photo) + ")" }}
          />
          <span>
            <strong>
              {person.name} <FiArrowUpRight aria-hidden />
            </strong>
            {person.title.includes("CTO") ? "CTO" : person.title} ·{" "}
            {person.company}
          </span>
        </a>
      </figcaption>
    </figure>
  );
}
const [featured, ...more] = recommendations;
export function About() {
  return (
    <section className="about chapter" id="about" tabIndex={-1}>
      <div className="bio">
        <div className="profileColumn">
          <div className="bioPhotos">
            {workPhotos.map((photo) => (
              <a
                key={photo.role}
                href={"#experience/" + photo.role}
                className={"photo-" + photo.role}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(photo.file)} loading="lazy" alt={photo.alt} />
                <span>
                  {photo.label} <FiArrowUpRight aria-hidden />
                </span>
              </a>
            ))}
          </div>
        </div>
        <div>
          <FileLabel label="03 / about.md" />
          <h2>
            Hi, I’m Nezar<span>.</span>
          </h2>
          <p>
            I’m an AI engineer at Bayzat. I love the culture here, especially
            how closely our team works together from the first idea to the
            finished app.
          </p>
          <p>
            Right now, we’re building two tools. Ask{" "}
            <a className="bioWork" href="#projects/bayzat-builder">
              Builder
            </a>{" "}
            for a leave planner, and it creates an app that connects to Bayzat’s
            APIs. Give{" "}
            <a className="bioWork" href="#projects/bayzat-cowork">
              Cowork
            </a>{" "}
            a spreadsheet, and it can turn the data into slides or an
            interactive dashboard.
          </p>
          <p>
            I also work part-time at Metachain, building AI tools for investors
            and freelancers.
          </p>
          <a className="impactLink" href="#impact">
            What makes me happy <FiArrowDown aria-hidden />
          </a>
          <div className="merit">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              shapeRendering="crispEdges"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M4 1h12v2h4v5h-2v2h-3v2h-2v1h-2v3h4v2h2v1H3v-1h2v-2h4v-3H7v-1H5v-2H2V8H0V3h4zm12 4v3h2V5zM2 5v3h2V5z"
              />
              <path
                fill="rgb(var(--signal))"
                d="M9 3h2v2h2v2h-1v2h-1V8H9v1H8V7H7V5h2z"
              />
            </svg>
            <div>
              <a href={recognition.award} target="_blank" rel="noreferrer">
                Bayzat Rising Star Award · 2025{" "}
                <FiDownload aria-label="Download PDF" />
              </a>
              <a href={recognition.letter} target="_blank" rel="noreferrer">
                CTO recommendation letter{" "}
                <FiDownload aria-label="Download PDF" />
              </a>
            </div>
          </div>
          <div className="spoken">{personalInfo.languages.join(" · ")}</div>
          <details>
            <summary>
              Skills &amp; tools <FiPlus />
            </summary>
            <dl className="tools">
              {skillGroups.map((group) => (
                <div key={group.name}>
                  <dt>{group.name}</dt>
                  <dd>{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details>
            <summary>
              Education &amp; credentials <FiPlus />
            </summary>
            {education.map((e) => (
              <p key={e.institution}>
                {e.degree} · {e.institution} · {e.period.month} {e.period.end}
              </p>
            ))}
            <p>German Opportunity Card (Chancenkarte) · Sep 2026 – Aug 2027</p>
            {certifications.map((c) => (
              <a
                className="credential"
                key={c.title}
                target="_blank"
                rel="noreferrer"
                href={c.credlyUrl}
              >
                {c.title} ({c.year}) <FiArrowUpRight />
              </a>
            ))}
            <a
              className="credential"
              href={asset("/goethe-zertifikat-b1.pdf")}
              download="Goethe_B1.pdf"
            >
              Goethe-Zertifikat B1 <FiArrowUpRight />
            </a>
          </details>
        </div>
      </div>
      <div className="testimony">
        <FileLabel label="Recommendations" />
        <Endorsement person={featured} />
        <details>
          <summary>
            {more.length} more recommendations <FiPlus aria-hidden />
          </summary>
          <div className="moreRecommendations">
            {more.map((person) => (
              <Endorsement key={person.name} person={person} />
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
