"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Enterprise Platforms",
    description:
      "Scalable software engineered for reliability, performance, and long-term business growth.",
  },
  {
    title: "Educational Technology",
    description:
      "Digital solutions empowering institutions, educators, and students through modern technology.",
  },
  {
    title: "Artificial Intelligence",
    description:
      "AI-powered systems that automate workflows and unlock intelligent business decisions.",
  },
  {
    title: "Cloud Engineering",
    description:
      "Cloud-native architecture, microservices, and infrastructure designed for scale.",
  },
];

export default function FeatureGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-32">

      {/* Heading */}
      <h2
        className="
          mb-4
          text-center
          text-5xl
          font-black
        "
      >
        What We Build
      </h2>

      <p
        className="
          mx-auto
          mb-16
          max-w-3xl
          text-center
          text-lg
          text-gray-400
        "
      >
        We combine software engineering, cloud technologies,
        and artificial intelligence to create future-ready
        digital products.
      </p>

      <div className="grid gap-8 md:grid-cols-2">

        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/[0.03]
              p-10
              backdrop-blur-xl
              transition-all
              duration-500
              hover:-translate-y-3
              hover:border-blue-500/50
            "
          >
            {/* Hover Glow */}
            <div
              className="
                absolute
                inset-0
                opacity-0
                transition-opacity
                duration-500
                group-hover:opacity-100
                bg-gradient-to-br
                from-blue-500/10
                via-transparent
                to-purple-500/10
              "
            />

            {/* Icon Circle */}
            <div
              className="
                relative
                z-10
                mb-6
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-gradient-to-br
                from-blue-500/20
                to-purple-500/20
              "
            >
              ✦
            </div>

            {/* Title */}
            <h3
              className="
                relative
                z-10
                mb-4
                text-2xl
                font-bold
                text-white
              "
            >
              {feature.title}
            </h3>

            {/* Description */}
            <p
              className="
                relative
                z-10
                text-gray-400
                leading-relaxed
              "
            >
              {feature.description}
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}
