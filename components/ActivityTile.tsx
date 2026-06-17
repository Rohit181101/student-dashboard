"use client";

import { motion } from "framer-motion";

export default function ActivityTile() {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ scale: 1.01 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="
      relative
      overflow-hidden
      rounded-3xl
      bg-zinc-900
      border
      border-zinc-800
      p-6
      md:col-span-2
      "
    >
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/10" />

      <div className="relative z-10">
        <h2 className="text-xl font-semibold text-white mb-6">
          Activity
        </h2>

        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }).map((_, index) => (
            <div
              key={index}
              className="h-4 rounded bg-violet-500/30"
            />
          ))}
        </div>
      </div>
    </motion.article>
  );
}