"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Edges } from "@react-three/drei";
import * as THREE from "three";

type Vec = [number, number, number];
function mid(a: Vec, b: Vec): Vec {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
}
function rotZ(a: Vec, b: Vec): number {
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
}

function Beam({ a, b, thickness }: { a: Vec; b: Vec; thickness: number }) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const pos = mid(a, b);
  const rot = rotZ(a, b);
  return (
    <mesh position={pos} rotation={[0, 0, rot]}>
      <boxGeometry args={[length, thickness, 0.34]} />
      <meshStandardMaterial color="#160404" emissive="#ED102C" emissiveIntensity={1.6} metalness={0.7} roughness={0.2} />
      <Edges threshold={15} color="#FF3048" />
    </mesh>
  );
}

/** The central giant geometric A. */
function AStructure() {
  const apex: Vec = [0, 2.5, 0];
  const bl: Vec = [-1.85, -2.4, 0];
  const br: Vec = [1.85, -2.4, 0];
  const barL: Vec = [-0.85, 0, 0];
  const barR: Vec = [0.85, 0, 0];
  return (
    <group>
      <Beam a={bl} b={apex} thickness={0.27} />
      <Beam a={br} b={apex} thickness={0.27} />
      <Beam a={barL} b={barR} thickness={0.23} />
      <mesh position={apex}>
        <sphereGeometry args={[0.2, 28, 28]} />
        <meshStandardMaterial color="#FF3048" emissive="#ED102C" emissiveIntensity={2.8} />
      </mesh>
      <mesh position={bl}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color="#FF3048" emissive="#ED102C" emissiveIntensity={2.1} />
      </mesh>
      <mesh position={br}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color="#FF3048" emissive="#ED102C" emissiveIntensity={2.1} />
      </mesh>
    </group>
  );
}

/** Orbiting geometric rings around the A at different tilts. */
function OrbitRings() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((_, delta) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const dir = i % 2 === 0 ? 1 : -1;
      m.rotation.x += delta * 0.25 * dir * (1 + i * 0.15);
      m.rotation.y += delta * 0.15 * dir;
    });
  });
  return (
    <group>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          rotation={[0.5 + i * 0.4, 0.3 * i, 0]}
        >
          <torusGeometry args={[3.4 + i * 0.7, 0.025, 12, 120]} />
          <meshStandardMaterial color="#ED102C" emissive="#ED102C" emissiveIntensity={1.1} transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

/** Volumetric red light shafts — vertical emissive beams. */
function LightShafts() {
  const positions: [number, number, number][] = [
    [-3.2, 0, -1.5],
    [3.2, 0, -1.5],
    [-2.2, 0, 1.5],
    [2.2, 0, 1.5],
  ];
  return (
    <group>
      {positions.map((p, i) => (
        <mesh key={i} position={[p[0], 0.5, p[2]]}>
          <cylinderGeometry args={[0.08, 0.08, 7, 16, 1, true]} />
          <meshBasicMaterial color="#ED102C" transparent opacity={0.12} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/** Floating angular geometric shards drifting around the A. */
function FloatingShards() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const items = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const angle = (i / 9) * Math.PI * 2;
        const r = 3.6 + (i % 3) * 0.6;
        return {
          pos: [Math.cos(angle) * r, Math.sin(angle * 1.5) * 1.8, Math.sin(angle) * r - 1] as Vec,
          scale: 0.18 + (i % 3) * 0.08,
          speed: 0.4 + (i % 4) * 0.1,
        };
      }),
    []
  );
  useFrame((_, delta) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.x += delta * items[i].speed;
      m.rotation.y += delta * items[i].speed * 0.8;
    });
  });
  return (
    <group>
      {items.map((it, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          position={it.pos}
          scale={it.scale}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#1a0606" emissive="#ED102C" emissiveIntensity={0.8} metalness={0.8} roughness={0.2} />
          <Edges threshold={15} color="#FF3048" />
        </mesh>
      ))}
    </group>
  );
}

/** Depth-layered architectural pillars framing the scene in the background. */
function DepthPillars() {
  const xs = [-5, -3.4, 3.4, 5];
  return (
    <group position={[0, -1, -5]}>
      {xs.map((x, i) => (
        <mesh key={i} position={[x, 0.5, 0]}>
          <boxGeometry args={[0.12, 6.5, 0.12]} />
          <meshStandardMaterial color="#ED102C" emissive="#ED102C" emissiveIntensity={0.5} transparent opacity={0.4} />
        </mesh>
      ))}
      {/* cross beams */}
      {xs.map((x, i) => (
        <mesh key={`b${i}`} position={[x, 2.2, 0]}>
          <boxGeometry args={[0.06, 0.06, 6]} />
          <meshStandardMaterial color="#FF3048" emissive="#FF3048" emissiveIntensity={0.4} transparent opacity={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/** Receding red floor grid that scrolls toward the viewer. */
function ArchGrid() {
  const ref = useRef<THREE.LineSegments>(null);
  const gridPts = useMemo(() => {
    const pts: number[] = [];
    const n = 11;
    const span = 13;
    const zStart = -6;
    const zEnd = 7;
    for (let i = 0; i <= n; i++) {
      const x = -span / 2 + (span / n) * i;
      pts.push(x, -2.8, zStart, x, -2.8, zEnd);
    }
    for (let j = 0; j <= 4; j++) {
      const z = zStart + ((zEnd - zStart) / 4) * j;
      pts.push(-span / 2, -2.8, z, span / 2, -2.8, z);
    }
    return pts;
  }, []);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.position.z += delta * 0.6;
      if (ref.current.position.z > 8) ref.current.position.z = -6;
    }
  });
  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[new Float32Array(gridPts), 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#ED102C" transparent opacity={0.3} />
    </lineSegments>
  );
}

/** Rich red + white particle field with slow drift. */
function Particles({ count = 320 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4.5 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 1;
    }
    return arr;
  }, [count]);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.04;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#FF3048" transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Rig({ targetRef }: { targetRef: React.MutableRefObject<THREE.Group | null> }) {
  const { pointer } = useThree();
  const cam = useThree((s) => s.camera);
  useFrame((state, delta) => {
    const g = targetRef.current;
    if (g) {
      g.rotation.y += delta * 0.18;
      g.rotation.x += (-pointer.y * 0.4 - g.rotation.x) * 0.04;
      g.rotation.z += (pointer.x * 0.22 - g.rotation.z) * 0.04;
    }
    const t = state.clock.elapsedTime;
    cam.position.x = Math.sin(t * 0.13) * 0.6 + pointer.x * 1.2;
    cam.position.y = 0.4 + Math.cos(t * 0.1) * 0.25 - pointer.y * 0.8;
    cam.lookAt(0, 0.2, 0);
  });
  return null;
}

export default function HeroSceneFull() {
  const groupRef = useRef<THREE.Group>(null);
  return (
    <Canvas
      camera={{ position: [0, 0.4, 8], fov: 46 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <fog attach="fog" args={["#080303", 10, 22]} />

      <ambientLight intensity={0.3} />
      <spotLight position={[0, 6, 4]} intensity={90} color="#ED102C" distance={30} angle={0.6} penumbra={1} />
      <pointLight position={[0, 3, 3]} intensity={60} color="#ED102C" distance={24} />
      <pointLight position={[-5, -1, 2]} intensity={35} color="#A90016" distance={22} />
      <pointLight position={[5, 1.5, 1]} intensity={35} color="#FF3048" distance={22} />

      <Rig targetRef={groupRef} />

      <DepthPillars />
      <ArchGrid />
      <LightShafts />

      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.45} floatingRange={[-0.08, 0.08]}>
        <group ref={groupRef}>
          <OrbitRings />
          <AStructure />
          <FloatingShards />
        </group>
      </Float>

      <Particles />
    </Canvas>
  );
}
