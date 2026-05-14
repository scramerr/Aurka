"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
 
  Sparkles,
} from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Focus Mode", href: "#" },
    { label: "Command Layer", href: "#" },
    { label: "Live Intelligence", href: "#" },
    { label: "Architecture", href: "#" },
  ],

  Resources: [
    { label: "Documentation", href: "/docs" },
    { label: "Pricing", href: "/pricing" },
    { label: "API", href: "#" },
    { label: "System Status", href: "#" },
  ],

  Company: [
    { label: "Manifesto", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Privacy", href: "#" },
  ],
};

export default function GlobalFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0A0A0B] px-6 pt-32 text-white">

      {/* Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(16,185,129,0.08),transparent_35%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* TOP CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-2xl"
        >

          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">

            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                <Sparkles size={14} />
                Operational Intelligence
              </div>

              <h2 className="mt-6 text-5xl font-semibold tracking-tight">
                The future of operations
                <span className="text-emerald-400">
                  {" "}is adaptive
                </span>
              </h2>

              <p className="mt-6 text-lg text-zinc-400">
                Aurka transforms operational chaos into structured,
                AI-guided decision making.
              </p>

            </div>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap gap-4">

              <motion.button
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-2 rounded-2xl bg-emerald-400 px-6 py-4 text-sm font-medium text-black"
              >
                Enter Dashboard
                <ArrowUpRight size={16} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 text-sm text-white hover:bg-white/10"
              >
                Read Documentation
              </motion.button>

            </div>

          </div>
        </motion.div>

        {/* MAIN FOOTER */}
        <div className="grid gap-16 py-24 lg:grid-cols-5">

          {/* BRAND */}
          <div className="lg:col-span-2">

            <div className="flex items-center gap-3">

              <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.8)]" />

              <h3 className="text-2xl font-semibold tracking-tight">
                Aurka
              </h3>

            </div>

            <p className="mt-6 max-w-md leading-relaxed text-zinc-400">
              A cinematic operational intelligence platform designed
              to help modern teams prioritize, adapt, and execute
              with clarity.
            </p>

            {/* SOCIALS */}
            <div className="mt-8 flex items-center gap-4">

              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/10"
              >
              
              </motion.a>

            </div>
          </div>

          {/* LINK COLUMNS */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>

              <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
                {category}
              </h4>

              <div className="mt-6 space-y-4">

                {links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block text-zinc-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}

              </div>
            </div>
          ))}

        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">

          <p>
            © 2026 Aurka. Operational Intelligence System.
          </p>

          <div className="flex items-center gap-6">

            <Link
              href="#"
              className="transition hover:text-white"
            >
              Privacy
            </Link>

            <Link
              href="#"
              className="transition hover:text-white"
            >
              Terms
            </Link>

            <Link
              href="#"
              className="transition hover:text-white"
            >
              Security
            </Link>

          </div>
        </div>

      </div>
    </footer>
  );
}