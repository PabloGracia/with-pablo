export type ProjectStatus = "building" | "on-hold" | "past";

export type Project = {
  title: string;
  description: string;
  status: ProjectStatus;
  /** Only for projects with a page of their own. */
  href?: string;
};

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  building: "Building now",
  "on-hold": "On hold",
  past: "Past",
};

export const PROJECTS: Project[] = [
  {
    title: "Ajuda Dana",
    description:
      "After the 2024 floods in Valencia, I swapped shovelling mud for writing code: a help-matching platform built in three days that handled 1,000+ requests for help and 10,000+ offers.",
    status: "past",
    href: "/projects/ajudadana",
  },
  {
    title: "Mis Cestas",
    description: "Tracks your grocery spending from your supermarket receipts.",
    status: "building",
  },
  {
    title: "3D design and printing",
    description:
      "From an idea on screen to an object in your hand. I designed prototypes that became home decor pieces for plantylight.",
    status: "past",
  },
  {
    title: "Pynqle",
    description:
      "An app to manage shared finances as a couple, built because nothing out there fit how my wife and I work.",
    status: "on-hold",
  },
];
