"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import { useRef } from "react";
import * as THREE from "three";

// ----------------------------------------------------
// 🧠 CORE NODE
// ----------------------------------------------------

function CoreNode() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (!ref.current) return;

    ref.current.rotation.y += 0.002;
    ref.current.rotation.x += 0.001;

    const scale =
      1 + Math.sin(clock.elapsedTime * 2.5) * 0.08;

    ref.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.2, 1]} />

      <meshStandardMaterial
        color="#3b82f6"
        emissive="#2563eb"
        emissiveIntensity={2.5}
        roughness={0.15}
      />
    </mesh>
  );
}

// ----------------------------------------------------
// 🌌 SIGNAL NODE
// ----------------------------------------------------

function SignalNode({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <mesh position={position}>
        <sphereGeometry args={[0.25, 32, 32]} />

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
        />
      </mesh>
    </Float>
  );
}

// ----------------------------------------------------
// ⚡ CONNECTIONS
// ----------------------------------------------------

function Connections() {
  return (
    <>
      <Line
        points={[
          [0, 0, 0],
          [3, 2, 0],
        ]}
        color="#3b82f6"
        lineWidth={1}
      />

      <Line
        points={[
          [0, 0, 0],
          [-3, 1, -1],
        ]}
        color="#22c55e"
        lineWidth={1}
      />

      <Line
        points={[
          [0, 0, 0],
          [2, -2, 1],
        ]}
        color="#ef4444"
        lineWidth={1}
      />

      <Line
        points={[
          [0, 0, 0],
          [-2, -2, 0],
        ]}
        color="#a855f7"
        lineWidth={1}
      />
    </>
  );
}

// ----------------------------------------------------
// 🎥 SCROLL CAMERA RIG
// ----------------------------------------------------

function ScrollCameraRig({
  scrollProgress,
}: {
  scrollProgress: any;
}) {
  const { camera } = useThree();

  useFrame(() => {
    const progress = scrollProgress.get();

    // cinematic camera movement
    camera.position.z = 8 - progress * 3;

    camera.position.x = progress * 1.5;

    camera.position.y = progress * 0.8;

    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ----------------------------------------------------
// 🚀 MAIN SECTION
// ----------------------------------------------------

export default function NeuralArchitectureScene() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <motion.section
      ref={containerRef}
      className="relative overflow-hidden bg-black py-32"
    >

      {/* ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_35%)]" />

      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />

      {/* floating glow */}
      <motion.div
        animate={{
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="pointer-events-none absolute inset-0 bg-blue-500/10 blur-3xl"
      />

      {/* content */}
      <motion.div
        style={{
          y: useTransform(
            scrollYProgress,
            [0, 1],
            [0, -100]
          ),
        }}
        className="relative z-10 mx-auto max-w-7xl px-6"
      >

        {/* heading */}
        <div className="max-w-3xl text-white">

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            <div className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
            Neural Architecture
          </div>

          <h2 className="mt-8 text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Operational intelligence,
            visualized spatially.
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-zinc-400">
            Aurka continuously routes signals,
            prioritizes operational attention,
            and coordinates decisions through
            a living intelligence network.
          </p>

        </div>

        {/* scene container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative mt-20 h-[800px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-2xl"
        >

          {/* edge glow */}
          <div className="pointer-events-none absolute inset-0 bg-blue-500/10 blur-3xl" />

          {/* grid overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

          {/* vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.7)_100%)]" />

          {/* canvas */}
          <Canvas
            camera={{
              position: [0, 0, 8],
              fov: 50,
            }}
          >

            {/* lighting */}
            <ambientLight intensity={0.4} />

            <pointLight
              position={[0, 0, 0]}
              intensity={8}
              color="#3b82f6"
            />

            <pointLight
              position={[5, 5, 5]}
              intensity={2}
              color="#ffffff"
            />

            {/* scroll camera */}
            <ScrollCameraRig
              scrollProgress={scrollYProgress}
            />

            {/* core */}
            <Float
              speed={2}
              rotationIntensity={1}
              floatIntensity={1}
            >
              <CoreNode />
            </Float>

            {/* signal nodes */}
            <SignalNode
              position={[3, 2, 0]}
              color="#3b82f6"
            />

            <SignalNode
              position={[-3, 1, -1]}
              color="#22c55e"
            />

            <SignalNode
              position={[2, -2, 1]}
              color="#ef4444"
            />

            <SignalNode
              position={[-2, -2, 0]}
              color="#a855f7"
            />

            {/* connections */}
            <Connections />

          </Canvas>

        </motion.div>

      </motion.div>

    </motion.section>
  );
}