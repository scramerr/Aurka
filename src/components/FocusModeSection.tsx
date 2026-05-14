"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function FocusModeSection() {
  // -----------------------------
  // 🧠 AI STATE ENGINE
  // -----------------------------
  const RISKS = [
    {
      title: "Delivery Risk Escalation",
      level: "HIGH",
      window: "18h",
      signal: "Client response delay increasing",
    },
    {
      title: "Invoice Recovery Delay",
      level: "MEDIUM",
      window: "36h",
      signal: "Payment cycle slowing",
    },
    {
      title: "Project Bottleneck Detected",
      level: "LOW",
      window: "12h",
      signal: "Asset dependency blocked",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeRisk = RISKS[activeIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % RISKS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <section id="focus" className="relative overflow-hidden bg-black px-6 py-32 text-white">

      {/* Ambient system field */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.12),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.9),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.04] bg-[url('/noise.png')]" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">

        {/* ---------------- LEFT ---------------- */}
        <div className="transition-all duration-700 opacity-100">

          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-300">
            <div className="h-2 w-2 rounded-full bg-red-400 animate-pulse" />
            Focus Mode Active
          </div>

          <h2 className="mt-8 text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            When something matters,
            <span className="block text-zinc-500">
              everything else disappears.
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-400">
            Aurka dynamically compresses operational noise, elevates critical
            risk, and reshapes interface attention around urgency signals in real time.
          </p>

          {/* system indicators */}
          <div className="mt-12 space-y-3">

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <span className="text-sm text-zinc-400">Signal Compression</span>
              <span className="text-sm text-emerald-300">Active</span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <span className="text-sm text-zinc-400">Noise Filtering</span>
              <span className="text-sm text-red-300">High</span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <span className="text-sm text-zinc-400">Attention Lock</span>
              <span className="text-sm text-red-400 animate-pulse">
                Engaged
              </span>
            </div>

          </div>
        </div>

        {/* ---------------- RIGHT ---------------- */}
        <div className="relative scale-[1.02] transition-all duration-700">

          {/* system glow */}
          {activeRisk.level === "HIGH" && (
            <motion.div
              animate={{ opacity: [0.05, 0.15, 0.05] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="pointer-events-none absolute inset-0 rounded-[2rem] bg-red-500/10 blur-3xl"
            />
          )}

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl">

            {/* DIMMED BACKGROUND SYSTEM */}
            <div className="grid gap-4 opacity-15 scale-[0.98] blur-[1px] transition-all duration-700">
              <div className="h-24 rounded-2xl bg-white/5" />
              <div className="h-24 rounded-2xl bg-white/5" />
              <div className="h-24 rounded-2xl bg-white/5" />
            </div>

            {/* SCANNING BEAM */}
            <motion.div
              animate={{ y: [-300, 300] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute left-0 right-0 top-0 h-32 bg-gradient-to-b from-transparent via-red-400/10 to-transparent blur-xl"
            />

            {/* ---------------- ACTIVE AI CARD ---------------- */}
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 4 }}
              className="relative z-10 -mt-20 ml-10 overflow-hidden rounded-3xl border border-red-500/20 bg-red-500/10 p-6 shadow-2xl shadow-red-500/10"
            >

              {/* breathing layer */}
              <motion.div
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 0.1, repeat: Infinity }}
                className="absolute inset-0 bg-red-500/10"
              />

              <div className="relative z-10">

                {/* header */}
                <div className="flex items-start justify-between">

                  <div>
                    <p className="text-sm text-red-300">
                      Critical System Alert
                    </p>

                    <h3 className="mt-2 text-3xl font-semibold">
                      {activeRisk.title}
                    </h3>
                  </div>

                  <div className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs text-red-300">
                    {activeRisk.level}
                  </div>

                </div>

                {/* description */}
                <p className="mt-6 max-w-md text-zinc-200 leading-relaxed">
                  {activeRisk.signal}
                </p>

                {/* metrics */}
                <div className="mt-8 flex items-center gap-6">

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                      Time Window
                    </p>
                    <p className="mt-2 text-4xl font-semibold text-red-300">
                      {activeRisk.window}
                    </p>
                  </div>

                  <div className="h-14 w-px bg-white/10" />

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                      Risk Level
                    </p>
                    <p className="mt-2 text-4xl font-semibold text-red-400">
                      {activeRisk.level}
                    </p>
                  </div>

                </div>

                {/* actions */}
                <div className="mt-8 flex gap-3">

                  <button className="rounded-xl bg-red-400 px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.02]">
                    Escalate Immediately
                  </button>

                  <button className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-300 transition hover:bg-white/10">
                    Open Full Context
                  </button>

                </div>

              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}