"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import type { Group, Mesh } from "three";

const NAVY = "#0b2a5b";
const BLUSH = "#f4c9b8";
const BLUSH_DEEP = "#e8a58c";

/** Four soft cells inside a glass shell — an abstract early embryo. */
function Embryo({ animate }: { animate: boolean }) {
  const cells = useRef<Group>(null);
  const shell = useRef<Mesh>(null);
  const positions = useMemo<[number, number, number][]>(() => {
    const d = 0.33;
    return [
      [d, d, d],
      [-d, -d, d],
      [-d, d, -d],
      [d, -d, -d],
    ];
  }, []);

  useFrame((_, delta) => {
    if (!animate) return;
    if (cells.current) {
      cells.current.rotation.y += delta * 0.25;
      cells.current.rotation.x += delta * 0.12;
    }
    if (shell.current) shell.current.rotation.y -= delta * 0.05;
  });

  return (
    <group>
      <mesh ref={shell}>
        <sphereGeometry args={[1.55, 96, 96]} />
        <meshPhysicalMaterial
          color="#eef3fb"
          transmission={0.96}
          thickness={0.6}
          roughness={0.12}
          ior={1.25}
          clearcoat={1}
          clearcoatRoughness={0.1}
          attenuationColor={BLUSH}
          attenuationDistance={3}
          envMapIntensity={1.2}
        />
      </mesh>
      <group ref={cells}>
        {positions.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.43, 64, 64]} />
            <MeshDistortMaterial
              color={i % 2 ? BLUSH : BLUSH_DEEP}
              roughness={0.25}
              metalness={0.05}
              clearcoat={0.8}
              distort={animate ? 0.22 : 0}
              speed={1.4}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function OrbitRing({ animate }: { animate: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((_, delta) => {
    if (animate && ref.current) ref.current.rotation.z += delta * 0.18;
  });
  return (
    <group rotation={[1.15, 0.25, 0]}>
      <group ref={ref}>
        <mesh>
          <torusGeometry args={[2.45, 0.012, 16, 200]} />
          <meshStandardMaterial color={NAVY} transparent opacity={0.35} />
        </mesh>
        <mesh position={[2.45, 0, 0]}>
          <sphereGeometry args={[0.11, 32, 32]} />
          <meshStandardMaterial color={NAVY} roughness={0.2} metalness={0.3} />
        </mesh>
        <mesh position={[-2.45, 0, 0]}>
          <sphereGeometry args={[0.07, 32, 32]} />
          <meshStandardMaterial color={BLUSH_DEEP} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

const satellites: { pos: [number, number, number]; r: number; color: string; speed: number }[] = [
  { pos: [2.35, 1.5, -0.6], r: 0.26, color: NAVY, speed: 1.2 },
  { pos: [-2.3, -1.3, 0.2], r: 0.22, color: BLUSH, speed: 1.6 },
  { pos: [-2.3, 1.9, -1.2], r: 0.16, color: "#ffffff", speed: 2 },
  { pos: [1.9, -1.9, 0.4], r: 0.18, color: "#4a6fb0", speed: 1.4 },
  { pos: [0.4, 2.6, -1.6], r: 0.12, color: BLUSH_DEEP, speed: 1.8 },
];

/** Tilts the whole scene gently toward the pointer. */
function Parallax({ children, animate }: { children: React.ReactNode; animate: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!animate || !ref.current) return;
    const k = 1 - Math.exp(-delta * 3);
    ref.current.rotation.y += (state.pointer.x * 0.35 - ref.current.rotation.y) * k;
    ref.current.rotation.x += (-state.pointer.y * 0.2 - ref.current.rotation.x) * k;
  });
  return <group ref={ref}>{children}</group>;
}

export default function EmbryoScene({ animate = true }: { animate?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={animate ? "always" : "demand"}
      camera={{ position: [0, 0, 7.6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      eventSource={document.documentElement}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} />
      <directionalLight position={[-5, -2, -3]} intensity={0.8} color={BLUSH} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 2]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[-5, 0, 3]} scale={[3, 6, 1]} color={BLUSH} />
        <Lightformer form="circle" intensity={2} position={[5, 1, 2]} scale={2.5} color="#dbe6ff" />
      </Environment>

      <Parallax animate={animate}>
        <Float enabled={animate} speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
          <Embryo animate={animate} />
        </Float>
        <OrbitRing animate={animate} />
        {satellites.map((s, i) => (
          <Float key={i} enabled={animate} speed={s.speed} floatIntensity={1.6} rotationIntensity={0}>
            <mesh position={s.pos}>
              <sphereGeometry args={[s.r, 48, 48]} />
              <meshPhysicalMaterial color={s.color} roughness={0.18} clearcoat={1} clearcoatRoughness={0.15} />
            </mesh>
          </Float>
        ))}
        {animate && <Sparkles count={40} scale={[8, 6, 3]} size={2.2} speed={0.3} color={NAVY} opacity={0.35} />}
      </Parallax>
    </Canvas>
  );
}
