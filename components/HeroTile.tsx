"use client";

import { Flame } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroTile() {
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
      p-8
      bg-zinc-900
      border
      border-zinc-800
      md:col-span-2
      "
    >
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/10" />
      <div className="absolute -top-24 right-0 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative z-10">
        <p className="text-zinc-400 mb-3">Welcome back,</p>

        <h1 className="text-5xl font-bold text-white">
          Rohit 👋
        </h1>

        <div className="mt-8 flex items-center gap-3">
          <Flame className="text-orange-400" />

          <span className="text-lg text-white">
            12 Day Learning Streak
          </span>
        </div>
      </div>
    </motion.article>
  );
}