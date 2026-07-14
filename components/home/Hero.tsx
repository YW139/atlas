import Image from "next/image";
import Button from "@/components/ui/button";


export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background */}
      <Image
        src="/images/hero.jpg"
        alt="Kuala Lumpur Skyline"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xl" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-yellow-400">
              IVAN WONG
            </p>

            <h1 className="heading-font text-6xl font-semibold md:text-8xl">
              Discover Kuala Lumpur's
              <br />
              Finest New Launch
              <br />
              Properties
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
              Helping local and international buyers discover premium
              investment opportunities in Kuala Lumpur.
            </p>

           <div className="mt-10 flex gap-4">
                <Button href="/projects">
                    Browse Projects
                </Button>

                <Button variant="secondary" href="/contact">
                    Contact Ivan
                </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}