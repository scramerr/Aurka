"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Activity,
  AlertTriangle,
  Bell,
  ArrowUpRight,
} from "lucide-react";

export default function Hero() {
  const systemRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      systemRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 2800);

    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative bg-[#050505] text-white">

      {/* ================================================= */}
      {/* HERO INTRO */}
      {/* ================================================= */}

      <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

        {/* BASE GRADIENTS */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.18),transparent_30%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_35%)]" />

        {/* NOISE */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />

        {/* GRID */}
        <div className="absolute inset-0 overflow-hidden">

          <div
            className="
              absolute left-1/2 top-[55%]
              h-[1400px] w-[2400px]
              -translate-x-1/2 -translate-y-1/2
              perspective-[1000px]
            "
          >

            <div
              className="
                absolute inset-0
                rotate-x-[75deg]
                bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]
                bg-[size:80px_80px]
                opacity-30
                [mask-image:radial-gradient(circle_at_center,white,transparent_75%)]
              "
            />

          </div>
        </div>

        {/* FLOATING ORBS */}
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 8,
          }}
          className="absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
        />

        <motion.div
          animate={{
            y: [0, 20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 10,
          }}
          className="absolute right-[8%] top-[30%] h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 12,
          }}
          className="absolute bottom-[5%] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl"
        />

        {/* SCANNING LIGHT */}
        <motion.div
          animate={{
            x: ["-30%", "130%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 7,
            ease: "linear",
          }}
          className="absolute top-0 h-full w-[30%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent"
        />

        {/* VIGNETTE */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.7))]" />

        {/* CONTENT */}
        <div className="relative z-10 max-w-5xl text-center">

          {/* TAG */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 text-sm text-emerald-300 backdrop-blur-xl"
          >
            <Sparkles size={14} />
            Adaptive Operational Intelligence
          </motion.div>

          {/* TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.1,
              duration: 0.8,
            }}
            className="mx-auto mt-8 max-w-5xl text-6xl font-semibold leading-[1.05] tracking-tight md:text-8xl"
          >
            Aurka transforms
            <br />

            <span className="bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
              operational chaos
            </span>

            <br />

            into intelligent action
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.4,
              duration: 0.8,
            }}
            className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl"
          >
            A living intelligence system that monitors projects,
            predicts operational risk, and guides teams toward
            the next highest-impact decision.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.7,
            }}
            className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >

            <button className="rounded-2xl bg-emerald-400 px-7 py-4 text-sm font-medium text-black transition hover:scale-[1.03]">
              Enter System
            </button>

            <button className="rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-4 text-sm text-white backdrop-blur-xl transition hover:bg-white/10">
              View Intelligence
            </button>

          </motion.div>

          {/* LIVE STATUS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1,
            }}
            className="mt-16 flex items-center justify-center gap-6 text-sm text-zinc-500"
          >

            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
              System Active
            </div>

            <div className="h-4 w-px bg-white/10" />

            <div>Monitoring 142 live signals</div>

            <div className="h-4 w-px bg-white/10" />

            <div>AI confidence 94%</div>

          </motion.div>

        </div>

        {/* SCROLL INDICATOR */}
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-3 text-zinc-500">

            <span className="text-xs uppercase tracking-[0.3em]">
              Live System
            </span>

            <div className="flex h-14 w-8 justify-center rounded-full border border-white/10 p-2">
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>

          </div>
        </motion.div>
      </div>

      {/* ================================================= */}
      {/* LIVE SYSTEM SECTION */}
      {/* ================================================= */}

      <div
        id="intelligence"
        ref={systemRef}
        className="relative flex min-h-screen items-center px-6 py-24"
      >

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-3"
          >

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl">

              <div className="mb-6 flex items-center justify-between">

                <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                  Operational Feed
                </p>

                <Activity
                  size={16}
                  className="text-emerald-400"
                />

              </div>

              <div className="space-y-4">

                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="flex items-center gap-3">

                    <AlertTriangle
                      size={16}
                      className="text-emerald-400"
                    />

                    <p className="text-sm text-zinc-300">
                      High-priority lead detected
                    </p>

                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-sm text-zinc-300">
                    Revenue trend increasing +18%
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-sm text-zinc-300">
                    AI reprioritized project queue
                  </p>
                </div>

              </div>

            </div>
          </motion.div>

          {/* CENTER */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-6"
          >

            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl">

              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

              <div className="relative z-10">

                <div className="mb-10 flex items-center justify-between">

                  <div>
                    <h2 className="text-5xl font-semibold tracking-tight">
                      Aurka
                    </h2>

                    <p className="mt-2 text-zinc-500">
                      Live Operational State
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                    <Activity size={14} />
                    System Active
                  </div>

                </div>

                <div className="grid gap-4 md:grid-cols-2">

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <p className="text-sm text-zinc-400">
                      Active Projects
                    </p>

                    <h3 className="mt-3 text-4xl font-semibold">
                      12
                    </h3>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <p className="text-sm text-zinc-400">
                      Client Health
                    </p>

                    <h3 className="mt-3 text-4xl font-semibold text-emerald-400">
                      92%
                    </h3>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5 md:col-span-2">

                    <div className="flex items-center gap-2">

                      <Sparkles
                        size={16}
                        className="text-emerald-400"
                      />

                      <p className="text-sm text-zinc-400">
                        AI Recommendation
                      </p>

                    </div>

                    <p className="mt-4 text-lg leading-relaxed text-zinc-200">
                      Two projects are showing delivery risk due
                      to delayed dependencies. Recommend immediate
                      client follow-up within the next 12 hours.
                    </p>

                    <div className="mt-6 flex gap-3">

                      <button className="rounded-xl bg-emerald-400 px-4 py-2 text-sm font-medium text-black transition hover:scale-[1.03]">
                        Escalate Issue
                      </button>

                      <button className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white transition hover:bg-white/10">
                        Review Queue
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-3"
          >

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl">

              <div className="mb-6 flex items-center justify-between">

                <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                  Activity Stream
                </p>

                <Bell
                  size={16}
                  className="text-zinc-500"
                />

              </div>

              <div className="space-y-4">

                {[
                  "Client viewed proposal",
                  "Invoice marked overdue",
                  "Lead revisited pricing page",
                  "Assets uploaded",
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 3 }}
                    className="rounded-2xl border border-white/10 bg-black/30 p-4"
                  >

                    <div className="flex items-center gap-3">

                      <div className="h-2 w-2 rounded-full bg-emerald-400" />

                      <p className="text-sm text-zinc-300">
                        {item}
                      </p>

                    </div>

                  </motion.div>
                ))}

              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}