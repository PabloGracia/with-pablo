export type ArcStep = {
  period: string;
  title: string;
  description: string;
};

/** Oldest first: each step moves closer to building the thing yourself. */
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
