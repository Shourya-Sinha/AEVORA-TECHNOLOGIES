"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Edges } from "@react-three/drei";
import * as THREE from "three";

/**
 * Immersive 3D hero scene: a large geometric "A" structure inspired by the
 * AEVORA logo, built from angular red-emissive beams with glowing wireframe
 * edges, orbiting red particle fields, and cinematic red lighting. Reacts to
 * the mouse for parallax. Lazy-loaded by Hero3DVisual with a fallback.
 */

type Vec = [number, number, number];

function midpoint(a: Vec, b: Vec): Vec {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
}

function beamRotation(a: Vec, b: Vec): number {
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
}

function Beam({
  a,
  b,
  thickness,
}: {
  a: Vec;
  b: Vec;
  thickness: number;
}) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const pos = midpoint(a, b);
  const rot = beamRotation(a, b);
  return (
    <mesh position={pos} rotation={[0, 0, rot]}>
      <boxGeometry args={[length, thickness, 0.3]} />
      <meshStandardMaterial
        color="#1a0606"
        emissive="#ED102C"
        emissiveIntensity={1.4}
        metalness={0.7}
        roughness={0.25}
      />
      <Edges threshold={15} color="#FF3048" />
    </mesh>
  );
}

function AStructure() {
  // Vertices of the geometric "A"
  const apex: Vec = [0, 2.1, 0];
  const bl: Vec = [-1.55, -2, 0];
  const br: Vec = [1.55, -2, 0];
  const barL: Vec = [-0.72, 0, 0];
  const barR: Vec = [0.72, 0, 0];
  return (
    <group>
      <Beam a={bl} b={apex} thickness={0.22} />
      <Beam a={br} b={apex} thickness={0.22} />
      <Beam a={barL} b={barR} thickness={0.2} />
      {/* apex node */}
      <mesh position={apex}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial
          color="#FF3048"
          emissive="#ED102C"
          emissiveIntensity={2.4}
        />
      </mesh>
      {/* base nodes */}
      <mesh position={bl}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshStandardMaterial color="#FF3048" emissive="#ED102C" emissiveIntensity={1.8} />
      </mesh>
      <mesh position={br}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshStandardMaterial color="#FF3048" emissive="#ED102C" emissiveIntensity={1.8} />
      </mesh>
    </group>
  );
}

function Particles({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.5 + Math.random() * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.06;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#FF3048"
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Rig({ targetRef }: { targetRef: React.MutableRefObject<THREE.Group | null> }) {
  const { pointer } = useThree();
  useFrame((state, delta) => {
    const g = targetRef.current;
    if (!g) return;
    // Smooth parallax toward the pointer + slow auto-rotation.
    const tx = (pointer.x * 0.6).toFixed(3) as unknown as number;
    const ty = (-pointer.y * 0.4).toFixed(3) as unknown as number;
    g.rotation.y += delta * 0.18;
    g.rotation.x += ((ty as number) - g.rotation.x) * 0.04;
    g.rotation.z += ((tx as number) * 0.15 - g.rotation.z) * 0.04;
  });
  return null;
}

export default function HeroScene() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <Canvas
      camera={{ position: [0, 0.4, 7], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 3, 3]} intensity={60} color="#ED102C" distance={20} />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#A90016" distance={18} />
      <pointLight position={[4, 1, 1]} intensity={30} color="#FF3048" distance={18} />

      <Rig targetRef={groupRef} />
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6} floatingRange={[-0.12, 0.12]}>
        <group ref={groupRef}>
          <AStructure />
        </group>
      </Float>

      <Particles />
    </Canvas>
  );
}
