import type { ImageMetadata } from "astro";
import microsoft from "@/assets/logos/microsoft.svg";
import plantylight from "@/assets/logos/plantylight.svg";
import ricardo from "@/assets/logos/ricardo.svg";

export type Experience = {
  company: string;
  jobTitle: string;
  from: string;
  /** Missing while the job is current. */
  to?: string;
  logo: ImageMetadata;
};

/** Newest first. */
export const EXPERIENCE: Experience[] = [
  {
    company: "plantylight",
    jobTitle: "3D Designer",
    from: "2023",
    logo: plantylight,
  },
  {
    company: "Microsoft",
    jobTitle: "Product Manager",
    from: "2022",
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
    from: "2018",
    to: "2020",
    logo: ricardo,
  },
];
