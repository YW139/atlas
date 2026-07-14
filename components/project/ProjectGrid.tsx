import { projects } from "@/data";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}