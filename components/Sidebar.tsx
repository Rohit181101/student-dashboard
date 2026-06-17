"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Courses", icon: BookOpen },
  { name: "Analytics", icon: BarChart3 },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <nav
      className="
      hidden
      md:flex
      flex-col
      gap-3
      bg-zinc-900
      border border-zinc-800
      rounded-3xl
      p-3
      transition-all
      duration-300

      md:w-20
      lg:w-64
      "
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.name;

        return (
          <button
            key={item.name}
            onClick={() => setActive(item.name)}
            className="
            relative
            flex
            items-center
            gap-3
            p-3
            rounded-2xl
            text-white
            hover:text-white
            "
          >
            {/* ACTIVE BACKGROUND */}
            {isActive && (
              <motion.div
                layoutId="sidebar-active"
                className="
                absolute
                inset-0
                rounded-2xl
                bg-violet-500/20
                border
                border-violet-500/30
                "
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 30,
                }}
              />
            )}

            {/* ICON */}
            <div className="relative z-10">
              <Icon size={20} />
            </div>

            {/* TEXT (HIDDEN ON TABLET) */}
            <span
              className="
              relative z-10
              hidden
              lg:inline
              text-sm
              "
            >
              {item.name}
            </span>
          </button>
        );
      })}
    </nav>
  );
}