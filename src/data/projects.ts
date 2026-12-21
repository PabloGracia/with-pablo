import type { ImageMetadata } from "astro";
import blackRibbon from "@/assets/logos/black-ribbon.svg";
import rocket from "@/assets/logos/rocket-holding-hand.svg";
import squareCircle from "@/assets/logos/square-circle.svg";

export type Project = {
  title: string;
  description: string;
  href: string;
  logo: ImageMetadata;
};

export const PROJECTS: Project[] = [
  {
    title: "WithPablo",
    description: "This personal page you're visiting",
    href: "/projects/with-pablo",
    logo: rocket,
  },
  {
    title: "Ajuda Dana",
    description: 'Volunteering "marketplace"',
    href: "/projects/ajudadana",
    logo: blackRibbon,
  },
  {
    title: "Pynqle",
    description: "Track your expenses with your significant other",
    href: "/projects/pynqle",
    logo: squareCircle,
  },
];
