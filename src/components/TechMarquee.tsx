"use client";

const tech = [
  "Next.js",
  "React",
  "TypeScript",
  "Spring Boot",
  "Java",
  "PostgreSQL",
  "Docker",
  "Kubernetes",
  "AWS",
  "AI",
  "Cloud",
  "Microservices",
];

export default function TechMarquee() {
  return (
    <section className="overflow-hidden py-24">

      <h2 className="mb-12 text-center text-5xl font-bold">
        Technologies We Trust
      </h2>

      <div className="relative overflow-hidden">

        <div
          className="
            flex
            min-w-max
            animate-[scroll_25s_linear_infinite]
            gap-6
          "
        >
          {[...tech, ...tech].map((item, index) => (
            <div
              key={index}
              className="
                rounded-full
                border
                border-white/10
                bg-white/5
                px-6
                py-3
                whitespace-nowrap
              "
            >
              {item}
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
