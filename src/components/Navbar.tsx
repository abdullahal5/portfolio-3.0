"use client";

import { Home, Briefcase, User, PenLine, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "work", label: "Work", icon: Briefcase },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: PenLine },
  { id: "contact", label: "Mail", icon: Mail },
] as const;

export default function Navbar() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.5, 1] },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-1/2 top-7 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/[0.08] bg-navbar p-2 backdrop-blur-2xl"
    >
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            title={label}
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
            onClick={() => setActive(id)}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {isActive && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-headline"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <motion.span
              whileHover={{ scale: 1.14 }}
              whileTap={{ scale: 0.92 }}
              className={`relative z-10 transition-colors ${
                isActive ? "text-black" : "text-muted group-hover:text-headline"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
            </motion.span>
          </a>
        );
      })}
    </motion.nav>
  );
}
