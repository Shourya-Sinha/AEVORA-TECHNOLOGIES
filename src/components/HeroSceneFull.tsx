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
      <meshStandardMaterial
        color="#160404"
        emissive="#ED102C"
        emissiveIntensity={1.5}
        metalness={0.7}
        roughness={0.22}
      />
      <Edges threshold={15} color="#FF3048" />
    </mesh>
  );
}

function AStructure() {
  const apex: Vec = [0, 2.4, 0];
  const bl: Vec = [-1.8, -2.3, 0];
  const br: Vec = [1.8, -2.3, 0];
  const barL: Vec = [-0.85, 0, 0];
  const barR: Vec = [0.85, 0, 0];
  return (
    <group>
      <Beam a={bl} b={apex} thickness={0.26} />
      <Beam a={br} b={apex} thickness={0.26} />
      <Beam a={barL} b={barR} thickness={0.22} />
      <mesh position={apex}>
        <sphereGeometry args={[0.19, 28, 28]} />
        <meshStandardMaterial color="#FF3048" emissive="#ED102C" emissiveIntensity={2.6} />
      </mesh>
      <mesh position={bl}>
        <sphereGeometry args={[0.15, 24, 24]} />
        <meshStandardMaterial color="#FF3048" emissive="#ED102C" emissiveIntensity={2} />
      </mesh>
      <mesh position={br}>
        <sphereGeometry args={[0.15, 24, 24]} />
        <meshStandardMaterial color="#FF3048" emissive="#ED102C" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

/** Red architectural framework: receding floor grid + vertical columns. */
function ArchFrame() {
  const gridRef = useRef<THREE.LineSegments>(null);
  const gridPts = useMemo(() => {
    const pts: number[] = [];
    const n = 9;
    const span = 11;
    const zStart = -5;
    const zEnd = 6;
    // floor grid lines along Z
    for (let i = 0; i <= n; i++) {
      const x = -span / 2 + (span / n) * i;
      pts.push(x, -2.6, zStart, x, -2.6, zEnd);
    }
    // cross lines along X at a few Z
    for (let j = 0; j <= 3; j++) {
      const z = zStart + ((zEnd - zStart) / 3) * j;
      pts.push(-span / 2, -2.6, z, span / 2, -2.6, z);
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    if (gridRef.current) gridRef.current.position.z += delta * 0.5;
    if (gridRef.current && gridRef.current.position.z > 8) gridRef.current.position.z = -5;
  });

  // Vertical structural columns
  const colsArr = [-4.5, -2.25, 2.25, 4.5];
  return (
    <group>
      <lineSegments ref={gridRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[new Float32Array(gridPts), 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#ED102C" transparent opacity={0.35} />
      </lineSegments>
      {colsArr.map((x) => (
        <mesh key={x} position={[x, -1.3, -2]}>
          <boxGeometry args={[0.05, 5.2, 0.05]} />
          <meshStandardMaterial color="#ED102C" emissive="#ED102C" emissiveIntensity={0.8} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function Particles({ count = 260 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 1;
    }
    return arr;
  }, [count]);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.05;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#FF3048" transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Rig({ targetRef }: { targetRef: React.MutableRefObject<THREE.Group | null> }) {
  const { pointer } = useThree();
  const cam = useThree((s) => s.camera);
  useFrame((state, delta) => {
    const g = targetRef.current;
    if (g) {
      g.rotation.y += delta * 0.2;
      g.rotation.x += (-pointer.y * 0.4 - g.rotation.x) * 0.04;
      g.rotation.z += (pointer.x * 0.25 - g.rotation.z) * 0.04;
    }
    // subtle camera drift
    const t = state.clock.elapsedTime;
    cam.position.x = Math.sin(t * 0.15) * 0.6 + pointer.x * 1.2;
    cam.position.y = 0.4 + Math.cos(t * 0.12) * 0.25 - pointer.y * 0.8;
    cam.lookAt(0, 0.2, 0);
  });
  return null;
}

export default function HeroSceneFull() {
  const groupRef = useRef<THREE.Group>(null);
  return (
    <Canvas
      camera={{ position: [0, 0.4, 7.5], fov: 44 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 3, 3]} intensity={70} color="#ED102C" distance={22} />
      <pointLight position={[-5, -1, 2]} intensity={35} color="#A90016" distance={20} />
      <pointLight position={[5, 1.5, 1]} intensity={35} color="#FF3048" distance={20} />

      <Rig targetRef={groupRef} />
      <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.5} floatingRange={[-0.1, 0.1]}>
        <group ref={groupRef}>
          <AStructure />
        </group>
      </Float>

      <ArchFrame />
      <Particles />
    </Canvas>
  );
}
