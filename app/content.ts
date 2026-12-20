import { projects, experiences } from "../data/portfolio";
export const chapters = [
  "home",
  "projects",
  "experience",
  "about",
  "impact",
  "contact",
] as const;
export type Chapter = (typeof chapters)[number];
export const tabs = [
  "index.tsx",
  "projects.ts",
  "experience.json",
  "about.md",
  "impact.md",
  "contact.sh",
];

export type Screen = {
  file: string;
  title: string;
  alt: string;
  route?: string;
  diagram?: boolean;
};
export function screenAsset(screen: Screen, concept?: boolean) {
  return asset(
    screen.diagram || concept
      ? "/concepts/" + screen.file + ".svg"
      : "/screens/" + screen.file + ".webp",
  );
}
const cases = [
  {
    id: "emergency-committee",
    short: "EC",
    section: "Research collaboration",
    type: "Emergency Committee · Feb–Jul 2026",
    intro:
      "An academic in Gaza can use the portal to find research opportunities at universities abroad.",
    ownership:
      "I built the academic directory and matching system for the Emergency Committee of Universities in Gaza. The system scores each match based on the researcher’s expertise and their university’s priorities, then sends applications for review.",
    tech: ["Next.js", "Supabase", "PostgreSQL"],
    screens: [
      {
        file: "gaza-connect",
        title: "Gaza Connect",
        alt: "The Emergency Committee’s live research collaboration portal for Gaza’s universities.",
      },
      {
        file: "gaza-process",
        title: "How matching works",
        alt: "The portal explains how partners post opportunities, find a match and connect through moderated applications.",
      },
      {
        file: "gaza-overview",
        title: "Who it serves",
        alt: "Overview of the portal for academics in Gaza and international partners.",
      },
    ],
    steps: ["Research profiles", "Scored matching", "Moderated applications"],
  },
  {
    id: "bayzat-builder",
    short: "Builder",
    section: "How it works",
    concept: true,
    type: "AI app builder · Bayzat",
    intro:
      "“Build me a leave planner that shows who’s away this week.” That’s enough to start.",
    ownership:
      "I developed Builder to turn a prompt into a working Next.js app that connects to Bayzat’s APIs. Teams can edit the code and see a live preview.",
    tech: ["Next.js", "TypeScript", "Bayzat API"],
    screens: [
      {
        file: "builder-leave",
        title: "Leave planner",
        alt: "Illustrative concept showing a prompt and a weekly team leave planner with fictional entries.",
      },
      {
        file: "builder-tasks",
        title: "Onboarding",
        alt: "Illustrative concept of an onboarding checklist built from a short request.",
      },
    ],
    steps: ["Describe the app", "Generate the app", "Connect to Bayzat’s APIs"],
  },
  {
    id: "bayzat-cowork",
    short: "Cowork",
    section: "Example outputs",
    concept: true,
    type: "AI presentations & dashboards",
    intro:
      "A hiring report can become a slide deck for a meeting or a dashboard the team can explore.",
    ownership:
      "I designed Cowork so teams can turn prompts, files, or company data into slide decks and interactive dashboards. Teams can publish both in Bayzat.",
    tech: ["AI agents", "Data visualization"],
    screens: [
      {
        file: "cowork-slides",
        title: "Slide deck",
        alt: "Concept slide deck for a fictional quarterly hiring review.",
      },
      {
        file: "cowork-dashboard",
        title: "Dashboard",
        alt: "Concept dashboard with fictional hiring totals and a breakdown by team.",
      },
    ],
    steps: ["Presentation slides", "Interactive dashboard"],
  },
  {
    id: "wardyn",
    short: "Wardyn",
    company: "Bayzat",
    section: "Agent controls",
    type: "AI agent infrastructure · Bayzat",
    intro:
      "Which tools can an AI agent use, and how much can it spend on a customer’s behalf?",
    ownership:
      "I designed Wardyn to store credentials in a vault, isolate each task in a sandbox, control access to tools through MCP, and cap AI spending for each customer.",
    tech: ["MCP", "Sandboxing"],
    screens: [
      {
        file: "wardyn-controls",
        diagram: true,
        title: "Controls for each agent task",
        alt: "Wardyn’s four controls for an AI agent task include a credential vault, an isolated sandbox, tool permissions and a spending cap.",
      },
    ],
    steps: [
      "Credential vault",
      "Isolated tasks",
      "Tool permissions",
      "Spending limits",
    ],
  },
  {
    id: "evnno",
    short: "evnno",
    type: "AI landing page builder · Metachain",
    intro:
      "Freelancers can show a working landing page to a business owner before asking for payment.",
    ownership:
      "I created evnno to generate landing pages from business details. Once the client pays through Stripe, the site goes live automatically.",
    tech: ["Next.js", "Stripe", "Vercel"],
    screens: [
      {
        file: "evnno-home",
        title: "Homepage",
        alt: "The evnno homepage shows an interactive globe and a prompt to get started.",
      },
      {
        file: "evnno-how",
        title: "Freelancer workflow",
        alt: "How a freelancer finds a lead, generates a site, gets approval and receives payment.",
      },
    ],
    steps: [
      "Business listing",
      "AI landing page",
      "Client approval",
      "Stripe payment",
      "Vercel deployment",
    ],
  },
  {
    id: "4co",
    short: "4co",
    section: "Services",
    type: "Events & marketing agency",
    intro:
      "4co produces exhibitions, conferences, and live events in Saudi Arabia.",
    ownership:
      "I worked on 4co’s Next.js site, which showcases the agency’s events and production services in Arabic and English.",
    tech: ["Next.js", "React"],
    screens: [
      {
        file: "4co",
        title: "Homepage",
        alt: "The 4co homepage with drummers performing at a live event.",
      },
      {
        file: "4co-services",
        title: "What we do",
        alt: "4co event services beside a photograph of a conference stage.",
      },
      {
        file: "4co-works",
        title: "Our work",
        alt: "4co’s filterable portfolio of forums, ceremonies and community events.",
        route: "/works",
      },
    ],
    steps: ["Exhibitions", "Conferences", "Event management", "Production"],
  },
  {
    id: "loi",
    short: "LOI",
    section: "Website",
    type: "Legal services",
    intro:
      "LOI helps individuals and companies find legal services in Saudi Arabia.",
    ownership:
      "I worked on LOI’s Arabic and English website, including the service directory and the dashboard for managing content.",
    tech: ["Next.js", "React"],
    screens: [
      {
        file: "loi",
        title: "Homepage",
        alt: "LOI Legal Services and Consultations homepage.",
      },
      {
        file: "loi-ar",
        title: "Arabic services",
        alt: "LOI services in Arabic with a right-to-left layout.",
        route: "/services?language=ar",
      },
      {
        file: "loi-practices",
        title: "English services",
        alt: "LOI practice areas listed in English.",
        route: "/services?language=en",
      },
    ],
    steps: ["Legal services", "Practice areas", "Arabic and English"],
  },
  {
    id: "dozny",
    short: "Dozny",
    type: "AI campaign studio",
    intro:
      "Creators can show clients a campaign preview before handing over the original files.",
    ownership:
      "I designed the database, built the app, and deployed Dozny. Creators can generate artwork with AI, share a preview, and collect payment through Stripe.",
    tech: ["Next.js", "OpenAI", "AWS", "Stripe"],
    screens: [
      {
        file: "dozny-home",
        title: "Homepage",
        alt: "Dozny homepage with a sample campaign brief and a completed preview board.",
      },
      {
        file: "dozny-flow",
        title: "Campaign workflow",
        alt: "The four steps from brand context to client payment and delivery.",
      },
      {
        file: "dozny-gallery",
        title: "Poster gallery",
        alt: "Gallery of campaigns on Dozny’s public website.",
      },
    ],
    steps: [
      "Brand brief",
      "AI poster generation",
      "Client preview",
      "Stripe checkout",
      "Original files",
    ],
  },
  {
    id: "octo",
    short: "OCTO",
    type: "Investment analysis · Metachain",
    intro:
      "Investment teams use OCTO to screen deals and review the evidence behind each opportunity.",
    ownership:
      "I built the workspace with PHP and Laravel. AI agents turn due diligence findings into a report for the investment committee.",
    tech: ["PHP", "Laravel", "AI agents"],
    screens: [
      {
        file: "octo",
        title: "Deal Desk overview",
        alt: "OCTO Deal Desk homepage showing a sample deal score and investment notes.",
      },
    ],
    steps: ["Deal screening", "Due diligence", "Committee report"],
  },
  {
    id: "bouncegame",
    short: "BounceGame",
    type: "3D football game",
    intro:
      "How fast can you get a football through a course of glass barriers?",
    ownership:
      "I built BounceGame with React Three Fiber. Steer the ball through the glass barriers and race to the goal.",
    tech: ["Three.js", "React Three Fiber"],
    screens: [
      {
        file: "bouncegame",
        title: "Starting line",
        alt: "A football faces glass barriers on a floodlit pitch, with a timer and keyboard controls.",
      },
    ],
    steps: ["Steer the ball", "Break the glass", "Reach the goal"],
  },
  {
    id: "herfa",
    short: "Herfa",
    section: "Website",
    type: "Advertising agency",
    intro:
      "Herfa is a Saudi advertising agency. Its website takes visitors through the agency’s work one numbered section at a time.",
    ownership:
      "I worked on the Next.js and React site, using scroll animations to guide visitors through the agency’s services and experience.",
    tech: ["Next.js", "React"],
    screens: [
      {
        file: "herfa",
        title: "Homepage",
        alt: "Herfa’s gold logo on a purple background beside a numbered section menu.",
      },
    ],
    steps: ["Numbered navigation", "Scroll animations"],
  },
  {
    id: "azr",
    short: "AZR",
    section: "Website",
    type: "Corporate website",
    intro: "How can visitors find AZR’s office or get in touch?",
    ownership:
      "I worked on AZR’s Next.js site, which combines contact forms and Google Maps with a dashboard for administrators.",
    tech: ["Next.js", "Google Maps"],
    screens: [],
    steps: ["Contact forms", "Location map", "Admin dashboard"],
  },
  {
    id: "cons",
    short: "Cons",
    section: "Website",
    type: "Consulting & development",
    intro:
      "Cons helps prospective clients explore its consulting and development services before getting in touch.",
    ownership:
      "I worked on the company’s Framer site, which pairs a service directory with a blog.",
    tech: ["Framer"],
    screens: [
      {
        file: "cons",
        title: "Homepage",
        alt: "The Cons homepage offers links to services and contact information over a city skyline.",
      },
    ],
    steps: ["Service directory", "Blog", "Contact"],
  },
  {
    id: "iminds",
    short: "iMinds",
    section: "Website",
    type: "Technology consulting",
    intro:
      "iMinds helps Saudi businesses choose technology products and integrate them into their operations.",
    ownership:
      "I worked on the company’s Framer site, where visitors can explore its products and services.",
    tech: ["Framer"],
    screens: [
      {
        file: "iminds",
        title: "Homepage",
        alt: "The iMinds homepage invites visitors to explore technology solutions or speak to an expert.",
      },
    ],
    steps: ["Product selection", "Technology integration"],
  },
  {
    id: "gamehub",
    short: "GameHub",
    type: "Game discovery",
    intro: "What’s new to play, and what’s coming out next?",
    ownership:
      "I used TypeScript and the RAWG API to bring new and upcoming games together in one catalog.",
    tech: ["TypeScript", "RAWG API"],
    screens: [
      {
        file: "gamehub",
        title: "Game catalog",
        alt: "GameHub’s grid of game covers with a genre list, platform filter and sort menu.",
      },
    ],
    steps: ["New releases", "Upcoming games"],
  },
];
export const selectProjects = cases.map((f) => ({
  ...projects.find((p) => p.id === f.id)!,
  ...f,
  screens: f.screens as Screen[],
}));
export const jobs = experiences;
export const workPhotos = [
  {
    role: "gsg",
    file: "/photos/aws.jpg",
    label: "Teaching AWS",
    caption: "Walking through an AWS network diagram with my class in Gaza.",
    alt: "Nezar holding a marker beside a diagram of AWS subnets and availability zones.",
  },
  {
    role: "all-tech",
    file: "/photos/epfl.jpg",
    label: "EPFL campus",
    caption:
      "On the EPFL campus in Switzerland during my internship at A-LL Creative Technology.",
    alt: "Nezar sitting on the red EPFL sign with the mountains behind him.",
  },
];
export function asset(path: string) {
  return (
    (globalThis as typeof globalThis & { localAssets?: Record<string, string> })
      .localAssets?.[path] ?? path
  );
}
export function chapterHash(id: Chapter, project: number, job = 0) {
  if (id === "experience" && job > 0) return "#experience/" + jobs[job].id;
  return id === "projects" && project >= 0
    ? "#projects/" + selectProjects[project].id
    : "#" + id;
}
