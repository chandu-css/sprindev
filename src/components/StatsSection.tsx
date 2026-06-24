"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "100%",
    title: "Engineering Driven"
  },
  {
    value: "Modern",
    title: "Technology Stack"
  },
  {
    value: "Scalable",
    title: "Architecture"
  },
  {
    value: "AI",
    title: "Ready Solutions"
  }
];

export default function StatsSection() {
  return (
    <section className="py-24">

      <div
        className="
          mx-auto
          max-w-7xl
          px-6
          grid
          gap-6
          md:grid-cols-4
        "
      >
        {stats.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{
              opacity: 0,
              y: 40
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: index * 0.15
            }}
            viewport={{
              once: true
            }}
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/[0.03]
              p-8
              backdrop-blur-xl
            "
          >
            <h3
              className="
                text-5xl
                font-black
                bg-gradient-to-r
                from-blue-400
                via-purple-400
                to-cyan-400
                bg-clip-text
                [-webkit-background-clip:text]
                [-webkit-text-fill-color:transparent]
              "
            >
              {item.value}
            </h3>

            <p className="mt-4 text-gray-400">
              {item.title}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
