export default function WhyChooseUs() {
  const features = [
    {
      title: "Expert Knowledge",
      description:
        "Independent advice backed by market research and real experience.",
    },
    {
      title: "Investor Focused",
      description:
        "Helping buyers identify projects with long-term potential.",
    },
    {
      title: "International Buyers",
      description:
        "Guiding overseas purchasers through the Malaysian buying process.",
    },
  ];

  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Why Choose Ivan Wong
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-neutral-900 p-8"
            >
              <h3 className="mb-4 text-xl font-semibold text-yellow-400">
                {feature.title}
              </h3>

              <p className="text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}