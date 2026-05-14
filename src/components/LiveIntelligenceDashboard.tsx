"use client";

import { motion } from "framer-motion";

const metrics = [
  {
    label: "Operational Stability",
    value: "94%",
    status: "stable",
  },
  {
    label: "Invoice Risk",
    value: "12",
    status: "warning",
  },
  {
    label: "Lead Conversion Velocity",
    value: "+18%",
    status: "positive",
  },
  {
    label: "System Attention Load",
    value: "High",
    status: "critical",
  },
];

const signals = [
  "AI detected increasing inactivity across 2 client accounts",
  "Lead engagement velocity increased 14% this morning",
  "3 invoices approaching escalation threshold",
  "Operational load redistributed automatically",
];

export default function LiveIntelligenceDashboard() {
  return (
    <section id="intelligence" className="relative overflow-hidden bg-[#060607] px-6 py-32 text-white">

      {/* ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.12),transparent_35%)]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* header */}
        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            <div className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            Live Intelligence
          </div>

          <h2 className="mt-8 text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Continuous operational awareness.
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-zinc-400">
            Aurka continuously analyzes system activity, operational signals,
            client behavior, and delivery risk to maintain organizational clarity.
          </p>

        </div>

        {/* GRID */}
        <div className="mt-20 grid gap-6 lg:grid-cols-12">

          {/* LEFT BIG PANEL */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl lg:col-span-8"
          >

            {/* glow */}
            <motion.div
              animate={{
                opacity: [0.05, 0.12, 0.05],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute inset-0 bg-blue-500/10 blur-3xl"
            />

            <div className="relative z-10">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-zinc-400">
                    System Intelligence Layer
                  </p>

                  <h3 className="mt-2 text-3xl font-semibold">
                    Real-Time Operational Signals
                  </h3>
                </div>

                <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                  Active
                </div>

              </div>

              {/* signals */}
              <div className="mt-10 space-y-4">

                {signals.map((signal, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-black/20 p-5"
                  >

                    <div className="mt-1 h-2 w-2 rounded-full bg-blue-400 animate-pulse" />

                    <p className="text-zinc-300 leading-relaxed">
                      {signal}
                    </p>

                  </motion.div>
                ))}

              </div>

            </div>
          </motion.div>

          {/* RIGHT STACK */}
          <div className="space-y-6 lg:col-span-4">

            {metrics.map((metric, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
              >

                <p className="text-sm text-zinc-400">
                  {metric.label}
                </p>

                <div className="mt-4 flex items-end justify-between">

                  <h3 className="text-4xl font-semibold">
                    {metric.value}
                  </h3>

                  <div
                    className={`rounded-full px-3 py-1 text-xs ${
                      metric.status === "stable"
                        ? "bg-emerald-500/10 text-emerald-300"
                        : metric.status === "positive"
                        ? "bg-blue-500/10 text-blue-300"
                        : metric.status === "warning"
                        ? "bg-yellow-500/10 text-yellow-300"
                        : "bg-red-500/10 text-red-300"
                    }`}
                  >
                    {metric.status}
                  </div>

                </div>

              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}