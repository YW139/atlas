import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectGrid from "@/components/project/ProjectGrid";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-black pt-28 text-white">
        <section className="mx-auto max-w-7xl px-6 py-16">
          <h1 className="text-5xl font-bold">
            Explore New Launch Projects
          </h1>

          <p className="mt-4 max-w-2xl text-gray-400">
            Browse carefully selected new launch developments across Kuala Lumpur.
          </p>
        </section>

        <ProjectGrid />
      </main>

      <Footer />
    </>
  );
}