"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Focus", id: "focus" },
  { label: "Command", id: "command" },
  { label: "Intelligence", id: "intelligence" },
  { label: "Architecture", id: "architecture" },
];

export default function GlobalNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => item.id);

      for (const section of sections) {
        const el = document.getElementById(section);

        if (!el) continue;

        const rect = el.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {
          setActive(section);
        }
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);

    if (!el) return;

    el.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed left-1/2 top-6 z-[100] -translate-x-1/2"
    >
      <div
        className={`flex items-center gap-3 rounded-full border px-4 py-3 transition-all duration-300 ${scrolled
            ? "border-white/10 bg-black/40 backdrop-blur-2xl shadow-2xl shadow-black/40"
            : "border-white/5 bg-white/[0.03] backdrop-blur-xl"
          }`}
      >

        {/* LOGO */}
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="mr-2 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2"
          >
            <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.8)]" />

            <span className="text-sm font-medium tracking-wide text-white">
              Aurka
            </span>
          </motion.div>
        </Link>

        {/* CENTER NAV */}
        <div className="hidden items-center gap-1 md:flex">

          {navItems.map((item) => {
            const isActive = active === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative"
              >
                <motion.div
                  whileHover={{ y: -1 }}
                  className={`relative overflow-hidden rounded-full px-4 py-2 text-sm transition ${isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                    }`}
                >

                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="relative z-10">
                    {item.label}
                  </span>

                </motion.div>
              </button>
            );
          })}
        </div>

        {/* RIGHT SIDE */}
        <div className="ml-2 flex items-center gap-2">

          <Link
            href="/pricing"
            className={`hidden rounded-full border px-4 py-2 text-sm transition md:block ${pathname === "/pricing"
                ? "border-emerald-500/20 bg-emerald-500/15 text-emerald-300"
                : "border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/10"
              }`}
          >
            Pricing
          </Link>

          <Link
            href="/docs"
            className={`hidden rounded-full border px-4 py-2 text-sm transition md:block ${pathname === "/docs"
                ? "border-emerald-500/20 bg-emerald-500/15 text-emerald-300"
                : "border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/10"
              }`}
          >
            Docs
          </Link>

          <Link
            href="/dashboard"
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${pathname === "/dashboard"
                ? "border-emerald-500/20 bg-emerald-500/15 text-emerald-300"
                : "border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/10"
              }`}
          >
            Dashboard
          </Link>

          <motion.button
            whileHover={{ scale: 1.04 }}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white"
          >
            Get Access
            <ArrowUpRight size={14} />
          </motion.button>

        </div>
      </div>
    </motion.nav>
  );
}