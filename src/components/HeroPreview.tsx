"use client";

import { motion } from "framer-motion";

export default function HeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      className="
        hidden
        lg:block
        absolute
        right-10
        top-1/2
        -translate-y-1/2
      "
    >
      <div
        className="
          w-[500px]
          rounded-[32px]
          border
          border-white/10
          bg-white/[0.03]
          p-6
          backdrop-blur-xl
          shadow-[0_0_80px_rgba(59,130,246,0.15)]
        "
      >
        <div className="mb-6 flex gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <div className="h-3 w-3 rounded-full bg-yellow-500" />
          <div className="h-3 w-3 rounded-full bg-green-500" />
        </div>

        <div className="space-y-4">
          <div className="h-24 rounded-2xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20" />

          <div className="grid grid-cols-2 gap-4">
            <div className="h-32 rounded-2xl bg-white/5" />
            <div className="h-32 rounded-2xl bg-white/5" />
          </div>

          <div className="h-20 rounded-2xl bg-white/5" />
        </div>
      </div>
    </motion.div>
  );
}
