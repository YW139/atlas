import { projects } from "@/data";

export default function FeaturedProjects() {
  return (
    <section className="bg-neutral-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-4xl font-bold">
          Featured Projects
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.slug}
              className="rounded-2xl border border-white/10 bg-neutral-900 p-6 transition hover:border-yellow-500"
            >
              <div className="mb-6 h-56 rounded-xl bg-neutral-800"></div>

              <h3 className="text-2xl font-bold">
                {project.name}
              </h3>

              <p className="mt-2 text-gray-400">
                {project.location}
              </p>

              <p className="mt-6 text-yellow-400">
                {project.priceFrom}
              </p>

              <button className="mt-8 rounded-full bg-yellow-500 px-5 py-2 text-black">
                Explore
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}