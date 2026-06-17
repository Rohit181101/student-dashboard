"use client";

import { LayoutDashboard, BookOpen, BarChart3, Settings } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", icon: LayoutDashboard },
  { name: "Courses", icon: BookOpen },
  { name: "Stats", icon: BarChart3 },
  { name: "Settings", icon: Settings },
];

export default function MobileNav() {
  const [active, setActive] = useState("Home");

  return (
    <nav
      className="
      fixed bottom-0 left-0 right-0
      lg:hidden
      bg-zinc-900
      border-t border-zinc-800
      flex justify-around
      py-3
      "
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.name;

        return (
          <button
            key={item.name}
            onClick={() => setActive(item.name)}
            className="relative flex flex-col items-center text-white"
          >
            {isActive && (
              <motion.div
                layoutId="mobile-active"
                className="absolute -top-2 w-10 h-10 rounded-xl bg-violet-500/20"
              />
            )}

            <Icon size={20} />
            <span className="text-xs mt-1">{item.name}</span>
          </button>
        );
      })}
    </nav>
  );
}