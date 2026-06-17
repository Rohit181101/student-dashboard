"use client";

import { motion } from "framer-motion";
import { iconMap } from "@/utils/icons";
import { Circle } from "lucide-react";

interface CourseCardProps {
  title: string;
  progress: number;
  icon_name: keyof typeof iconMap;
}

export default function CourseCard({
  title,
  progress,
  icon_name,
}: CourseCardProps) {
  const Icon = iconMap[icon_name] || Circle;

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ scale: 1.02 }}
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
      hover:border-violet-500/40
      p-6
      "
    >
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/10" />
      <div className="absolute -top-20 right-0 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative z-10">
        <Icon className="w-8 h-8 text-violet-400 mb-4" />

        <h2 className="text-lg font-semibold text-white">
          {title}
        </h2>

        <div className="mt-6">
          <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-violet-500"
            />
          </div>

          <p className="text-zinc-400 mt-3 text-sm">
            {progress}% completed
          </p>
        </div>
      </div>
    </motion.article>
  );
}