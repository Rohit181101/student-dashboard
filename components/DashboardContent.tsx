"use client";

import { motion } from "framer-motion";

export default function DashboardContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial="show"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.12,
          },
        },
      }}
      className="
      flex-1
      grid
      gap-6
      md:grid-cols-2
      xl:grid-cols-3
      "
    >
      {children}
    </motion.section>
  );
}