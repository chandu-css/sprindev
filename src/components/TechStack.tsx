const tech = [
  "Next.js",
  "React",
  "TypeScript",
  "Spring Boot",
  "Java",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "AI",
  "Cloud",
  "Microservices"
];

export default function TechStack() {
  return (
    <section className="py-24">

      <h2
        className="
          mb-12
          text-center
          text-5xl
          font-bold
        "
      >
        Technology Stack
      </h2>

      <div className="flex flex-wrap justify-center gap-4 px-6">

        {tech.map(item => (
          <div
            key={item}
            className="
              rounded-full
              border
              border-white/10
              bg-white/5
              px-6
              py-3
            "
          >
            {item}
          </div>
        ))}

      </div>

    </section>
  );
}
