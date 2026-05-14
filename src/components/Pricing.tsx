"use client";

import { motion } from "framer-motion";
import {
  Check,
  Sparkles,
  Shield,
  Zap,
  ArrowUpRight,
} from "lucide-react";

const plans = [
  {
    name: "Core",
    price: "$29",
    description:
      "Operational visibility for small teams.",
    icon: Shield,
    features: [
      "AI operational summaries",
      "Live activity feed",
      "Client health scoring",
      "Priority tracking",
    ],
  },

  {
    name: "Intelligence",
    price: "$99",
    highlighted: true,
    description:
      "Advanced operational intelligence and automation.",
    icon: Sparkles,
    features: [
      "Everything in Core",
      "AI recommendation engine",
      "Focus mode",
      "Predictive risk alerts",
      "Command layer",
      "Advanced analytics",
    ],
  },

  {
    name: "Enterprise",
    price: "Custom",
    description:
      "Full-scale intelligence infrastructure for organizations.",
    icon: Zap,
    features: [
      "Dedicated intelligence models",
      "Custom workflows",
      "Internal AI deployment",
      "Priority orchestration",
      "Unlimited integrations",
    ],
  },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#0A0A0B] px-6 py-32 text-white"
    >

      {/* Ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08),transparent_40%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
            <Sparkles size={14} />
            Pricing
          </div>

          <h2 className="mt-8 text-5xl font-semibold tracking-tight">
            Intelligence infrastructure
            <span className="text-emerald-400">
              {" "}for modern teams
            </span>
          </h2>

          <p className="mt-6 text-lg text-zinc-400">
            Aurka adapts to operational complexity —
            from fast-moving startups to enterprise-scale systems.
          </p>

        </motion.div>

        {/* PRICING GRID */}
        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {plans.map((plan, i) => {
            const Icon = plan.icon;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -6,
                }}
                className={`relative overflow-hidden rounded-[2rem] border p-8 backdrop-blur-xl ${
                  plan.highlighted
                    ? "border-emerald-500/30 bg-emerald-500/10"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >

                {/* Glow */}
                {plan.highlighted && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.15),transparent_55%)]" />
                )}

                <div className="relative z-10">

                  {/* ICON */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/30">
                    <Icon
                      size={20}
                      className={
                        plan.highlighted
                          ? "text-emerald-400"
                          : "text-zinc-300"
                      }
                    />
                  </div>

                  {/* TITLE */}
                  <div className="mt-8">

                    <h3 className="text-2xl font-semibold">
                      {plan.name}
                    </h3>

                    <p className="mt-3 text-zinc-400">
                      {plan.description}
                    </p>

                  </div>

                  {/* PRICE */}
                  <div className="mt-8 flex items-end gap-2">

                    <span className="text-5xl font-semibold">
                      {plan.price}
                    </span>

                    {plan.price !== "Custom" && (
                      <span className="pb-1 text-zinc-500">
                        / month
                      </span>
                    )}

                  </div>

                  {/* FEATURES */}
                  <div className="mt-10 space-y-4">

                    {plan.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3"
                      >
                        <div className="mt-1">
                          <Check
                            size={16}
                            className="text-emerald-400"
                          />
                        </div>

                        <p className="text-sm text-zinc-300">
                          {feature}
                        </p>
                      </div>
                    ))}

                  </div>

                  {/* BUTTON */}
                  <button
                    className={`mt-10 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium transition ${
                      plan.highlighted
                        ? "bg-emerald-400 text-black hover:scale-[1.02]"
                        : "border border-white/10 bg-white/[0.03] text-white hover:bg-white/10"
                    }`}
                  >
                    Get Started
                    <ArrowUpRight size={16} />
                  </button>

                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}