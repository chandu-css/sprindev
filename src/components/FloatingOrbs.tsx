"use client";

import { motion } from "framer-motion";

export default function FloatingOrbs() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="
          absolute
          left-20
          top-20
          h-72
          w-72
          rounded-full
          bg-blue-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, -60, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="
          absolute
          right-20
          top-40
          h-96
          w-96
          rounded-full
          bg-purple-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-20
          left-1/2
          h-80
          w-80
          rounded-full
          bg-cyan-500/20
          blur-3xl
        "
      />
    </>
  );
}
