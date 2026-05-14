"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function CommandLayer() {
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);

  const suggestions = [
    "Escalate delivery risk for Project Atlas",
    "Summarize client health this week",
    "Find stalled invoices",
    "Analyze active leads",
  ];

  return (
    <section id="command" className="relative overflow-hidden bg-[#050506] px-6 py-28 text-white">

      {/* ambient field */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_40%)]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />

      <div className="relative z-10 mx-auto max-w-4xl">

        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-5xl font-semibold tracking-tight">
            Command Layer
          </h2>

          <p className="mt-4 text-zinc-400">
            Ask Aurka to analyze, escalate, or act across your system.
          </p>
        </motion.div>

        {/* COMMAND BOX */}
        <motion.div
          animate={{
            scale: focused ? 1.02 : 1,
          }}
          transition={{ duration: 0.3 }}
          className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl"
        >

          {/* input */}
          <div className="flex items-center gap-3">

            <div className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Ask Aurka to analyze your system..."
              className="w-full bg-transparent text-lg text-white outline-none placeholder:text-zinc-500"
            />

          </div>

          {/* divider */}
          <div className="my-6 h-px bg-white/10" />

          {/* suggestions */}
          <div className="space-y-3">

            {suggestions.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 transition hover:bg-white/5"
              >
                <span className="text-sm text-zinc-300">{s}</span>

                <span className="text-xs text-zinc-500">
                  Run →
                </span>
              </motion.div>
            ))}

          </div>

          {/* action hint */}
          {focused && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 text-xs text-zinc-500"
            >
              Press Enter to execute command across Aurka system
            </motion.div>
          )}

        </motion.div>

        {/* AI status strip */}
        <div className="mt-10 flex justify-center">
          <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-zinc-400">
            AI Context Active • System Linked • Operational Layer Online
          </div>
        </div>

      </div>
    </section>
  );
}