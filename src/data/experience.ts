import type { ImageMetadata } from "astro";
import microsoft from "@/assets/logos/microsoft.svg";
import ricardo from "@/assets/logos/ricardo.svg";

export type Experience = {
  company: string;
  jobTitle: string;
  from: string;
  /** Missing while the job is current. */
  to?: string;
  /** The company's initials are shown when there is none. */
  logo?: ImageMetadata;
};

/** Newest first. */
export const EXPERIENCE: Experience[] = [
  {
    company: "Microsoft",
    jobTitle: "Senior Product Manager · Builder",
    from: "2025",
    logo: microsoft,
  },
  {
    company: "Microsoft",
    jobTitle: "Product Manager",
    from: "2022",
    to: "2025",
    logo: microsoft,
  },
  {
    company: "Microsoft",
    jobTitle: "Software Engineer",
    from: "2020",
    to: "2022",
    logo: microsoft,
  },
  {
    company: "Ricardo",
    jobTitle: "Software Engineer",
    from: "2019",
    to: "2020",
    logo: ricardo,
  },
  {
    company: "Ricardo",
    jobTitle: "CFD Simulation Engineer",
    from: "2018",
    to: "2019",
    logo: ricardo,
  },
  {
    company: "GE Aviation",
    jobTitle: "Intern, Aero, Performance & Thermal",
    from: "2017",
    to: "2018",
  },
];
