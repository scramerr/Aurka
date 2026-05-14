"use client";

import { motion } from "framer-motion";
import ReactFlow, {
  Background,
  Controls,
  MarkerType,
} from "reactflow";

import "reactflow/dist/style.css";

const nodes = [
  {
    id: "1",
    position: { x: 0, y: 100 },
    data: { label: "Client Signals" },
    style: nodeStyle("#3b82f6"),
  },
  {
    id: "2",
    position: { x: 250, y: 0 },
    data: { label: "Operational AI Core" },
    style: coreNodeStyle(),
  },
  {
    id: "3",
    position: { x: 250, y: 220 },
    data: { label: "Risk Engine" },
    style: nodeStyle("#ef4444"),
  },
  {
    id: "4",
    position: { x: 550, y: 40 },
    data: { label: "Focus Mode" },
    style: nodeStyle("#22c55e"),
  },
  {
    id: "5",
    position: { x: 550, y: 220 },
    data: { label: "Command Layer" },
    style: nodeStyle("#a855f7"),
  },
];

const edges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#3b82f6",
      strokeWidth: 2,
    },
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#ef4444",
      strokeWidth: 2,
    },
  },
  {
    id: "e2-4",
    source: "2",
    target: "4",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#22c55e",
      strokeWidth: 2,
    },
  },
  {
    id: "e2-5",
    source: "2",
    target: "5",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: "#a855f7",
      strokeWidth: 2,
    },
  },
];

function nodeStyle(color: string) {
  return {
    background: "rgba(255,255,255,0.03)",
    color: "white",
    border: `1px solid ${color}40`,
    borderRadius: "20px",
    padding: 20,
    width: 180,
    backdropFilter: "blur(20px)",
    boxShadow: `0 0 40px ${color}20`,
  };
}

function coreNodeStyle() {
  return {
    background: "rgba(255,255,255,0.06)",
    color: "white",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "24px",
    padding: 20,
    width: 220,
    height: 100,
    backdropFilter: "blur(20px)",
    boxShadow: "0 0 80px rgba(59,130,246,0.25)",
    fontWeight: 600,
  };
}

export default function SystemArchitecture() {
  return (
    <section id="architecture" className="relative overflow-hidden bg-black px-6 py-32 text-white">

      {/* ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_40%)]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* header */}
        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            <div className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            System Architecture
          </div>

          <h2 className="mt-8 text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Operational intelligence,
            mapped in real time.
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-zinc-400">
            Aurka continuously routes operational signals through adaptive
            intelligence layers to prioritize focus, surface risk,
            and coordinate action across the system.
          </p>

        </div>

        {/* architecture visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mt-20 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-2xl"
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
            className="pointer-events-none absolute inset-0 bg-blue-500/10 blur-3xl"
          />

          <div className="h-[700px]">

            <ReactFlow
              nodes={nodes}
              edges={edges}
              fitView
              proOptions={{ hideAttribution: true }}
            >
              <Background color="#222" gap={32} />
              <Controls />
            </ReactFlow>

          </div>

        </motion.div>

      </div>
    </section>
  );
}