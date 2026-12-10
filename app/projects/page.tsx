import { SimpleLayout } from "@/components/SimpleLayout";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECTS } from "@/content/site";

export const metadata = {
  title: "Projects",
  description:
    "Things Pablo has built outside his day job: crisis tech, side projects and 3D design.",
};

export default function Page() {
  return (
    <SimpleLayout
      header="Things I've put a little bit of my soul into."
      description="Projects outside my day job: apps I built to solve a specific problem, volunteering when it was needed, and things I tinker with for fun."
    >
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <li key={project.slug}>
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
    </SimpleLayout>
  );
}
