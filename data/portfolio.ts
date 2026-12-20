export interface Experience {
  id: string;
  title: string;
  /** Short name shown in the IDE list (matches design) */
  company: string;
  /** Full legal / LinkedIn company name */
  companyFull: string;
  location: string;
  country: string;
  countryFlag: string;
  website: string;
  linkedIn: string;
  /** Local logo path from company site or GitHub README assets */
  logo: string;
  stack: string[];
  period: {
    start: { month: string; year: string };
    end: { month: string; year: string } | "current";
  };
  bullets: string[];
}

export interface Project {
  id: string;
  name: string;
  liveUrl: string;
  githubUrl?: string;
  description: string;
  platform: "Next.js" | "Framer" | "TypeScript" | "Three.js" | "Other";
  year: { start: number; end: number } | "current";
}

export interface Recommendation {
  name: string;
  excerpt: string;
  title: string;
  company: string;
  context: string;
  quote: string;
  linkedIn?: string;
  photo: string;
}

export interface Certification {
  year: number;
  title: string;
  credlyUrl?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: { start: number; end: number; month: string };
  location: string;
}

// Personal info — from resume + GitHub README
export const personalInfo = {
  name: "Nezar",
  lastName: "Zakout",
  title: "AI Engineer",
  tagline:
    "I build AI tools that turn prompts and company data into apps and reports.",
  email: "nizar7zakout@gmail.com",
  phone: "+201004834232",
  phoneDisplay: "+20 100 483 4232",
  location: "Ismailia, Egypt",
  languages: ["Arabic (native)", "English (fluent)", "German (B1)"] as const,
  github: "https://github.com/Nizar7zak",
  githubUsername: "Nizar7zak",
  linkedin: "https://www.linkedin.com/in/nezar-zakout",
  portfolio: "https://nizar-portfolio-orpin.vercel.app/",
  avatar: "/profile.jpg",
};

// Experience — from resume + GitHub README timeline (Nizar7zak/Nizar7zak)
export const experiences: Experience[] = [
  {
    id: "bayzat",
    title: "AI Engineer",
    company: "Bayzat",
    companyFull: "Bayzat",
    location: "Remote · Dubai, UAE",
    country: "UAE",
    countryFlag: "🇦🇪",
    website: "https://www.bayzat.com/",
    linkedIn: "https://www.linkedin.com/company/bayzat/",
    logo: "/assets/experience/bayzat.svg",
    stack: ["TypeScript", "Next.js", "MCP", "AWS", "WebSockets", "PostgreSQL"],
    period: {
      start: { month: "September", year: "2025" },
      end: "current",
    },
    bullets: [
      "I built the chat interface, code editor, database viewer, and live preview for Builder. WebSockets let teams watch their Next.js app take shape.",
      "I designed Cowork so teams can use AI agents to turn company data into slides, interactive dashboards, documents, spreadsheets, and prototypes. Teams can publish their work in Bayzat.",
      "I designed Wardyn’s credential vault, sandboxed execution environment, and MCP access controls. The system caps AI spending for each customer.",
    ],
  },
  {
    id: "metachain",
    title: "AI Engineer",
    company: "Metachain",
    companyFull: "Metachain",
    location: "Remote · Part-time · Egypt",
    country: "Egypt",
    countryFlag: "🇪🇬",
    website: "https://www.evnno.com/",
    linkedIn: "https://www.linkedin.com/company/m3tachain/",
    logo: "/assets/experience/metachain.png",
    stack: ["PHP", "Laravel", "MySQL", "OpenAI", "Stripe"],
    period: {
      start: { month: "May", year: "2024" },
      end: "current",
    },
    bullets: [
      "I built OCTO Deal Desk with PHP and Laravel to help investors screen deals and conduct due diligence. AI agents prepare reports for the investment committee.",
      "I created evnno so freelancers can generate landing pages with AI. Each site goes live automatically when the client pays through Stripe.",
    ],
  },
  {
    id: "all-tech",
    title: "Front End Developer",
    company: "ALL-TECH",
    companyFull: "A-LL Creative Technology",
    location: "Internship · Fribourg, Switzerland",
    country: "Switzerland",
    countryFlag: "🇨🇭",
    website: "https://a-ll.tech/",
    linkedIn: "https://www.linkedin.com/company/a-ll-creative-technology/",
    logo: "/assets/experience/all-tech.svg",
    stack: ["8th Wall", "Swift", "ARKit", "App Clips"],
    period: {
      start: { month: "April", year: "2023" },
      end: { month: "October", year: "2023" },
    },
    bullets: [
      "I used 8th Wall to deploy augmented reality experiences for a Swiss museum showcase.",
      "I tested React Three Fiber and an App Clip built with Swift and ARKit. Visitors could scan a QR code to launch the demo without installing the full app.",
      "I delivered demos and a report outlining ways to reduce licensing costs.",
    ],
  },
  {
    id: "gsg",
    title: "AWS Certified Instructor",
    company: "Gaza Sky Geeks",
    companyFull: "Gaza Sky Geeks",
    location: "Gaza, Palestine",
    country: "Palestine",
    countryFlag: "🇵🇸",
    website: "https://gazaskygeeks.com/",
    linkedIn: "https://www.linkedin.com/company/gaza-sky-geeks/",
    logo: "/assets/experience/gsg.png",
    stack: ["AWS", "Python", "React", "Express"],
    period: {
      start: { month: "March", year: "2022" },
      end: { month: "October", year: "2023" },
    },
    bullets: [
      "As Gaza’s first accredited AWS re/Start instructor, I prepared 150+ students for the AWS Cloud Practitioner exam.",
      "I adapted the Code Academy curriculum for 200+ students and taught full-stack development through React and Express projects.",
    ],
  },
];

// Portfolio projects in display order.
export const projects: Project[] = [
  {
    id: "emergency-committee",
    name: "Gaza Connect",
    liveUrl: "https://www.gazauniversities.org/gaza-connect?language=en",
    description:
      "I built a moderated research portal for the Emergency Committee of Universities in Gaza. It matches academics with opportunities that fit their expertise and their university’s priorities.",
    platform: "Next.js",
    year: { start: 2026, end: 2026 },
  },
  {
    id: "bayzat-builder",
    name: "Bayzat Builder",
    liveUrl: "https://www.bayzat.com/bayzat-apps",
    description:
      "Builder turns prompts into custom apps that connect to Bayzat’s APIs.",
    platform: "Next.js",
    year: "current",
  },
  {
    id: "bayzat-cowork",
    name: "Bayzat Cowork",
    liveUrl: "https://www.bayzat.com/",
    description:
      "Cowork turns prompts and files into slides and interactive dashboards.",
    platform: "Other",
    year: "current",
  },
  {
    id: "wardyn",
    name: "Wardyn",
    liveUrl: "",
    description:
      "At Bayzat, I designed the system that isolates agent tasks, protects credentials, and sets a hard spending limit for each customer.",
    platform: "Other",
    year: "current",
  },
  {
    id: "evnno",
    name: "evnno",
    liveUrl: "https://www.evnno.com",
    description:
      "Freelancers use evnno to generate landing pages from business listings. When a client pays through Stripe, evnno publishes the site on Vercel.",
    platform: "Next.js",
    year: { start: 2024, end: 2025 },
  },
  {
    id: "4co",
    name: "4co",
    liveUrl: "https://www.4co.sa",
    description:
      "The 4co website presents the agency’s exhibitions, conferences, and event production services in Arabic and English.",
    platform: "Next.js",
    year: { start: 2024, end: 2024 },
  },
  {
    id: "loi",
    name: "LOI",
    liveUrl: "https://www.loi.sa",
    description:
      "LOI’s bilingual site includes a directory of legal services, a blog, and an admin dashboard.",
    platform: "Next.js",
    year: { start: 2024, end: 2024 },
  },
  {
    id: "dozny",
    name: "Dozny",
    liveUrl: "https://www.dozny.com",
    description:
      "Dozny lets creators generate campaigns with AI, share previews with clients, and deliver the files after payment.",
    platform: "Next.js",
    year: { start: 2024, end: 2025 },
  },
  {
    id: "octo",
    name: "OCTO Deal Desk",
    liveUrl: "https://octodd.com/",
    description:
      "At Metachain, I built a Laravel workspace where investment teams screen deals, review due diligence findings, and use AI agents to prepare committee reports.",
    platform: "Other",
    year: "current",
  },
  {
    id: "bouncegame",
    name: "BounceGame",
    liveUrl: "https://bounce-game-roan.vercel.app",
    githubUrl: "https://github.com/Nizar7zak/BounceGame",
    description:
      "I built this 3D football game with React Three Fiber. Break the glass and race to the goal.",
    platform: "Three.js",
    year: { start: 2023, end: 2023 },
  },
  {
    id: "herfa",
    name: "Herfa",
    liveUrl: "https://herfa-ymtv.vercel.app",
    githubUrl: "https://github.com/Nizar7zak/herfa",
    description:
      "Herfa’s website uses numbered sections and scroll animations to showcase the Saudi agency’s advertising work.",
    platform: "Next.js",
    year: { start: 2024, end: 2024 },
  },
  {
    id: "azr",
    name: "AZR",
    liveUrl: "",
    description:
      "AZR’s Next.js website includes contact forms, Google Maps, and an admin dashboard.",
    platform: "Next.js",
    year: { start: 2024, end: 2024 },
  },
  {
    id: "cons",
    name: "Cons",
    liveUrl: "https://www.cons.sa",
    description:
      "The Cons website features a directory of consulting and development services alongside a blog.",
    platform: "Framer",
    year: { start: 2024, end: 2024 },
  },
  {
    id: "iminds",
    name: "iMinds",
    liveUrl: "https://www.iminds.sa",
    description:
      "The iMinds website shows how the company helps Saudi businesses choose and integrate technology products.",
    platform: "Framer",
    year: { start: 2024, end: 2024 },
  },
  {
    id: "gamehub",
    name: "GameHub",
    liveUrl: "https://game-hub-zeta-lilac-15.vercel.app",
    githubUrl: "https://github.com/Nizar7zak/gameHub",
    description: "GameHub uses the RAWG API to show new and upcoming games.",
    platform: "TypeScript",
    year: { start: 2023, end: 2023 },
  },
];

// Recommendations — full text from LinkedIn (nezar-zakout/details/recommendations)
// Photos from GitHub profile README assets/testimonials
export const recommendationsLinkedInUrl =
  "https://www.linkedin.com/in/nezar-zakout/details/recommendations/";

export const recommendations: Recommendation[] = [
  {
    name: "Ahmed Abdelrahman",
    excerpt:
      "We are very lucky to have Nezar in the team and looking forward to achieving great things together.",
    title: "Chief Technology Officer (CTO)",
    company: "Bayzat",
    context: "My CTO at Bayzat — LinkedIn recommendation",
    quote:
      "Nezar is one of the most talented and optimistic engineer I worked with. He has a can-do attitude and never shy from jumping into the waters and learning and doing new things. He is always a head of the curve with an outstanding people skills and technical knowledge. We are very lucky to have Nezar in the team and looking forward to achieving great things together",
    linkedIn: "https://www.linkedin.com/in/aabdelrahmanm/",
    photo: "/assets/testimonials/ahmed-abdelrahman.jpg",
  },
  {
    name: "Laurent Rime",
    excerpt:
      "Throughout his internship, Nezar demonstrated exceptional dedication, enthusiasm, and an impressive ability to research and develop in the Web AR domain.",
    title: "CEO",
    company: "A-LL Creative Technology",
    context: "Supervisor during internship (Web AR / Swift)",
    quote:
      "I am thrilled to compose this glowing recommendation letter for Nezar, who served as an intern at A-LL Creative Technology for a duration of four months. Throughout his internship, Nezar demonstrated exceptional dedication, enthusiasm, and an impressive ability to research and develop in the Web AR domain.\n\nAs an intern, Nezar's main responsibility was to delve into the exciting world of Augmented Reality and become proficient in Swift programming language from the ground up. I am delighted to confirm that he not only accomplished this task but also surpassed our expectations with his rapid progress and innovative thinking.\n\nDuring his time at A-LL Creative Technology, Nezar exhibited an eagerness to embrace new challenges. He consistently exhibited a passion for learning and displayed a remarkable ability to absorb complex concepts quickly.\n\nIn summary, I wholeheartedly and without reservation recommend Nezar for any future endeavors. I have no doubt that he will continue to excel and make significant contributions in any field that are proposed to him.",
    linkedIn: "https://www.linkedin.com/in/laurent-rime-31714b16/",
    photo: "/assets/testimonials/laurent-rime.jpg",
  },
  {
    name: "Tom Duggan",
    excerpt:
      "He’s shown a drive to learn new technologies and apply them to real-world problems.",
    title: "Senior Software Engineer",
    company: "Anduril Industries",
    context: "Mentor",
    quote:
      "I've been mentoring Nizar for two months and he's shown a drive to learn new technologies and apply them to real-world problems. Additionally, Nizar shows great initiative with his team and seeks to lift his colleagues up as he learns new tools. Nizar is committed to self-improvement in his coding journey, is thoughtful and pragmatic in how he spends his coding time, and asks the right questions.",
    linkedIn: "https://www.linkedin.com/in/tomduggan85/",
    photo: "/assets/testimonials/tom-duggan.jpg",
  },
];

// Education
export const education: Education[] = [
  {
    degree: "Bachelor’s degree in engineering",
    institution: "University of Palestine",
    period: { start: 2013, end: 2018, month: "May" },
    location: "Palestine",
  },
  {
    degree: "Web Development Diploma",
    institution: "Gaza Sky Geeks (Code Academy)",
    period: { start: 2021, end: 2021, month: "Dec" },
    location: "Palestine",
  },
];

// Certifications
export const certifications: Certification[] = [
  {
    year: 2023,
    title: "AWS Certified Developer – Associate",
    credlyUrl:
      "https://www.credly.com/badges/6035d571-3bfd-42b3-bce7-bf5b8e37ae32/public_url",
  },
  {
    year: 2022,
    title: "AWS Certified Cloud Practitioner",
    credlyUrl:
      "https://www.credly.com/badges/787ad5b5-cea7-4c0f-84db-a804a7e123a2/public_url",
  },
  {
    year: 2022,
    title: "AWS Certified Solutions Architect – Associate",
    credlyUrl:
      "https://www.credly.com/badges/86e4acda-da36-4c17-ad5a-3e004e38d257/public_url",
  },
  {
    year: 2022,
    title: "AWS re/Start Accredited Instructor",
    credlyUrl:
      "https://www.credly.com/badges/8bd81c16-646e-430b-bdfe-1af02fe9a2f1/public_url",
  },
];

export const skillGroups: { name: string; items: string[] }[] = [
  {
    name: "AI",
    items: ["MCP", "RAG", "Multi-model LLMs", "Agent evaluation"],
  },
  {
    name: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    name: "Web & data",
    items: [
      "Next.js",
      "React",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Stripe",
    ],
  },
  {
    name: "Infrastructure",
    items: ["Docker", "AWS", "Terraform", "GitHub Actions"],
  },
];

export const skillCards = skillGroups.flatMap(({ items }) =>
  items.map((name) => ({ name })),
);

export const recognition = {
  award:
    "https://raw.githubusercontent.com/Nizar7zak/Nizar7zak/main/assets/docs/bayzat-rising-star-2025.pdf",
  letter:
    "https://raw.githubusercontent.com/Nizar7zak/Nizar7zak/main/assets/docs/bayzat-cto-recommendation.pdf",
};
