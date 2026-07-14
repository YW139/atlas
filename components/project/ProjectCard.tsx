import Image from "next/image";
import Button from "@/components/ui/button";
import Badge from "@/components/ui/Badge";
import type { Project } from "@/types/project";

interface Props {
  project: Project;
}

export default function ProjectCard({
  project,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 transition duration-500 hover:-translate-y-2 hover:border-yellow-500">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute left-5 top-5">
          <Badge>{project.tenure}</Badge>
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-2xl font-bold">
          {project.name}
        </h3>

        <p className="mt-2 text-gray-400">
          {project.location}
        </p>

        <p className="mt-6 text-2xl font-semibold text-yellow-400">
          {project.priceFrom}
        </p>

        <Button href={`/projects/${project.slug}`}>
          Explore Project
        </Button>
      </div>
    </div>
  );
}
