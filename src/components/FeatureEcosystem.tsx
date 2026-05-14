"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Adaptive Focus Engine",
    description:
      "Continuously reprioritizes operational attention based on evolving urgency signals.",
    accent: "from-red-500/20 to-transparent",
  },
  {
    title: "AI Command Layer",
    description:
      "Interact with the system conversationally to analyze, escalate, and coordinate action.",
    accent: "from-blue-500/20 to-transparent",
  },
  {
    title: "Operational Memory",
    description:
      "Maintains persistent contextual understanding across projects, clients, and workflows.",
    accent: "from-purple-500/20 to-transparent",
  },
  {
    title: "Signal Intelligence",
    description:
      "Surfaces hidden operational risks before they become delivery failures.",
    accent: "from-emerald-500/20 to-transparent",
  },
];

export default function FeatureEcosystem() {
  return (
    <section className="relative overflow-hidden bg-[#050506] px-6 py-32 text-white">

      {/* ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.12),transparent_35%)]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* heading */}
        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            <div className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />
            Feature Ecosystem
          </div>

          <h2 className="mt-8 text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Built as an interconnected
            intelligence system.
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-zinc-400">
            Aurka is designed as a unified operational layer where intelligence,
            prioritization, memory, and execution continuously interact in real time.
          </p>

        </div>

        {/* ecosystem grid */}
        <div className="mt-24 grid gap-6 md:grid-cols-2">

          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{
                y: -6,
                scale: 1.01,
              }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl"
            >

              {/* gradient field */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.accent} opacity-0 transition duration-500 group-hover:opacity-100`}
              />

              {/* glow */}
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 blur-3xl bg-white/5" />
              </div>

              <div className="relative z-10">

                {/* system dot */}
                <div className="flex items-center gap-3">

                  <div className="h-3 w-3 rounded-full bg-white/70" />

                  <div className="h-px flex-1 bg-white/10" />

                </div>

                <h3 className="mt-8 text-3xl font-semibold tracking-tight">
                  {feature.title}
                </h3>

                <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-400">
                  {feature.description}
                </p>

                {/* bottom metadata */}
                <div className="mt-10 flex items-center justify-between">

                  <div className="text-xs uppercase tracking-[0.25em] text-zinc-600">
                    Intelligence Layer
                  </div>

                  <motion.div
                    whileHover={{ x: 4 }}
                    className="text-sm text-zinc-300"
                  >
                    Explore →
                  </motion.div>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}