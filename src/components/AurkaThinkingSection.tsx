"use client";

export default function AurkaThinkingSection() {
  const signals = [
    "Invoice delay detected",
    "Client inactivity spike",
    "Delivery risk increased",
    "Lead engagement surge",
    "Team response slowing",
  ];

  return (
    <section className="relative overflow-hidden bg-[#070708] px-6 py-32 text-white">
      {/* Ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.12),transparent_30%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.12),transparent_35%)]" />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 backdrop-blur-xl">
            <div className="h-2 w-2 rounded-full bg-emerald-400" />
            Intelligence Layer
          </div>

          <h2 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Aurka doesn’t just monitor operations.
            <span className="block text-zinc-500">
              It interprets them.
            </span>
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl">
            Most dashboards force teams to search through noise.
            Aurka continuously analyzes operational signals, detects urgency,
            and surfaces what requires attention before issues escalate.
          </p>
        </div>

        {/* Intelligence Visual */}
        <div className="mt-24 grid gap-10 lg:grid-cols-12">

          {/* LEFT */}
          <div className="lg:col-span-5">

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                    Incoming Signals
                  </p>
                </div>

                <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                  Real-Time
                </div>
              </div>

              <div className="space-y-4">

                {signals.map((signal, i) => (
                  <div
                    key={i}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-4 transition duration-300 hover:border-emerald-500/20 hover:bg-white/[0.04]"
                  >
                    <div className="absolute inset-y-0 left-0 w-[2px] bg-emerald-400 opacity-0 transition group-hover:opacity-100" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-emerald-400" />

                        <p className="text-sm text-zinc-300">
                          {signal}
                        </p>
                      </div>

                      <span className="text-xs text-zinc-500">
                        live
                      </span>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </div>

          {/* CENTER */}
          <div className="relative flex items-center justify-center lg:col-span-2">

            {/* Core */}
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 backdrop-blur-3xl">

              {/* Outer Ring */}
              <div className="absolute inset-0 animate-ping rounded-full border border-emerald-500/20" />

              {/* Glow */}
              <div className="absolute h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />

              <div className="relative z-10 text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Aurka Core
                </p>

                <h3 className="mt-2 text-2xl font-semibold text-emerald-300">
                  Analyze
                </h3>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-5">

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                    Priority Output
                  </p>
                </div>

                <div className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                  AI Decisioning
                </div>
              </div>

              {/* Main Recommendation */}
              <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-6">

                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />

                <div className="relative z-10">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-zinc-300">
                        Recommended Action
                      </p>

                      <h3 className="mt-2 text-2xl font-semibold">
                        Escalate Delivery Risk
                      </h3>
                    </div>

                    <div className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-emerald-300">
                      High Priority
                    </div>
                  </div>

                  <p className="mt-5 max-w-md leading-relaxed text-zinc-200">
                    Two projects show increasing delivery instability due to delayed client assets and response slowdown.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.02]">
                      Notify Team
                    </button>

                    <button className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-300 transition hover:bg-white/10">
                      Review Timeline
                    </button>
                  </div>
                </div>
              </div>

              {/* Secondary Metrics */}
              <div className="mt-5 grid gap-4 md:grid-cols-2">

                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-sm text-zinc-500">
                    Operational Confidence
                  </p>

                  <h3 className="mt-3 text-4xl font-semibold text-emerald-300">
                    94%
                  </h3>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-sm text-zinc-500">
                    Escalation Window
                  </p>

                  <h3 className="mt-3 text-4xl font-semibold">
                    12h
                  </h3>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-24 border-t border-white/10 pt-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <p className="max-w-2xl text-lg leading-relaxed text-zinc-400">
              Aurka transforms scattered operational activity into a continuously evolving intelligence system.
            </p>

            <div className="flex items-center gap-4">
              <div className="h-2 w-2 rounded-full bg-emerald-400" />

              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                Adaptive Operational Intelligence
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
