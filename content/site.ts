// All site copy lives here so it can be translated (Phase 4) and edited
// without touching layout code.

export const SITE = {
  name: "Pablo Gracia Gil",
  url: "https://www.with-pablo.com",
  email: "talk@with-pablo.com",
  location: "Valencia, Spain",
  role: "Product Builder",
  positioning:
    "Bring me an idea. I'll give you an honest opinion, and if it makes sense, help you build it.",
  description:
    "Pablo Gracia Gil is a Product Builder in Valencia, Spain. Aerospace engineer turned software engineer turned product manager, now building things end to end.",
  social: {
    github: "https://github.com/PabloGracia",
    linkedin: "https://www.linkedin.com/in/pablograciagil/",
  },
};

export const HOME = {
  intro: [
    "I'm Pablo, a Product Builder based in Valencia, Spain. I take things from a customer problem to something deployed that people actually use.",
    "I tinker by nature: hardware projects, puzzles, code, prompting, 3D design. If it can be taken apart and made to work better, I'm probably already thinking about it.",
  ],
  cta: "Have an idea you want a second opinion on?",
  ctaButton: "Talk with Pablo",
};

export type ArcStep = {
  period: string;
  title: string;
  description: string;
};

// The builder arc: each step moves closer to building the thing yourself.
export const ARC: ArcStep[] = [
  {
    period: "2012 – 2018",
    title: "Aerospace engineering",
    description:
      "Studied aerospace engineering in Madrid and simulated turboprop engine performance at GE Aviation.",
  },
  {
    period: "2018 – 2019",
    title: "Simulation engineer",
    description:
      "Ran CFD simulations for clients at Ricardo, and learned that the hard part is turning data into decisions.",
  },
  {
    period: "2019 – 2022",
    title: "Software engineer",
    description:
      "Moved from simulating things to building them in code: simulation tooling at Ricardo, then Breakout Rooms in Microsoft Teams.",
  },
  {
    period: "2022 – 2025",
    title: "Product manager",
    description:
      "Led new meeting features in Microsoft Teams, deciding what to build from user feedback and usage data.",
  },
  {
    period: "Now",
    title: "Product Builder",
    description:
      "Senior Product Manager at Microsoft, working as a Builder: owning the problem and shipping the solution myself.",
  },
];

export type Experience = {
  company: string;
  jobTitle: string;
  from: string;
  to?: string;
  logo?: "microsoft" | "ricardo";
};

// Newest first.
export const EXPERIENCE: Experience[] = [
  {
    company: "Microsoft",
    jobTitle: "Senior Product Manager · Builder",
    from: "2025",
    logo: "microsoft",
  },
  {
    company: "Microsoft",
    jobTitle: "Product Manager",
    from: "2022",
    to: "2025",
    logo: "microsoft",
  },
  {
    company: "Microsoft",
    jobTitle: "Software Engineer",
    from: "2020",
    to: "2022",
    logo: "microsoft",
  },
  {
    company: "Ricardo",
    jobTitle: "Software Engineer",
    from: "2019",
    to: "2020",
    logo: "ricardo",
  },
  {
    company: "Ricardo",
    jobTitle: "CFD Simulation Engineer",
    from: "2018",
    to: "2019",
    logo: "ricardo",
  },
  {
    company: "GE Aviation",
    jobTitle: "Intern, Aero, Performance & Thermal",
    from: "2017",
    to: "2018",
  },
];

export type ProjectStatus = "live" | "building" | "on-hold" | "past";

export type Project = {
  slug: string;
  title: string;
  description: string;
  status: ProjectStatus;
  href?: string;
};

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  live: "Shipped",
  building: "Building now",
  "on-hold": "On hold",
  past: "Past",
};

export const PROJECTS: Project[] = [
  {
    slug: "ajudadana",
    title: "Ajuda Dana",
    description:
      "After the 2024 floods in Valencia, I swapped shovelling mud for writing code: a help-matching platform built in three days that handled 1,000+ requests for help and 10,000+ offers.",
    status: "past",
    href: "/projects/ajudadana",
  },
  {
    slug: "mis-cestas",
    // TODO(Pablo): replace with a real description of Mis Cestas.
    title: "Mis Cestas",
    description: "A new project I'm building now. More soon.",
    status: "building",
  },
  {
    slug: "3d",
    title: "3D design and printing",
    description:
      "From an idea on screen to an object in your hand. I designed prototypes that became home decor pieces for plantylight.",
    status: "past",
  },
  {
    slug: "pynqle",
    title: "Pynqle",
    description:
      "An app to manage shared finances as a couple, built because nothing out there fit how my wife and I work.",
    status: "on-hold",
  },
];
