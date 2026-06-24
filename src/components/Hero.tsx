"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import GridBackground from "./GridBackground";
import FloatingOrbs from "./FloatingOrbs";
import HeroPreview from "./HeroPreview";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <GridBackground />
      <FloatingOrbs />
      <HeroPreview />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6">

        <div className="max-w-4xl">

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span
              className="
                mb-6
                inline-flex
                rounded-full
                border
                border-blue-500/30
                bg-blue-500/10
                px-4
                py-2
                text-sm
              "
            >
              Future-Ready Software Engineering
            </span>

            <h1
              className="
                text-6xl
                font-black
                leading-tight
                md:text-8xl
              "
            >
              Engineering
              <br />

              <span
                className="
                  bg-gradient-to-r
                  from-blue-400
                  via-purple-400
                  to-cyan-400
                  bg-clip-text
                  text-transparent
                "
              >
                Digital Products
              </span>

              <br />

              That Scale.
            </h1>

            <p
              className="
                mt-8
                max-w-2xl
                text-xl
                text-gray-400
              "
            >
              Sprindev designs and develops enterprise software,
              educational technology, AI-powered experiences,
              and modern digital platforms for ambitious organizations.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/services"
                className="
                  rounded-full
                  bg-blue-600
                  px-8
                  py-4
                  font-medium
                  transition
                  hover:bg-blue-500
                "
              >
                Explore Services
              </Link>

              <Link
                href="/contact"
                className="
                  rounded-full
                  border
                  border-white/20
                  px-8
                  py-4
                  transition
                  hover:bg-white/10
                "
              >
                Start a Conversation
              </Link>

            </div>

            <div className="mt-20 flex flex-wrap gap-10">

              <div>
                <p className="text-3xl font-bold">Modern</p>
                <p className="text-gray-500">
                  Software Architecture
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold">AI</p>
                <p className="text-gray-500">
                  Powered Solutions
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold">Cloud</p>
                <p className="text-gray-500">
                  Native Engineering
                </p>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
