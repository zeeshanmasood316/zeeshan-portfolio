"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

const ACCENT = "#ff5a1f";
const LINE = "#f5f5f2";

type ScrollPointerRefs = {
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
};

/** Thin wireframe icosahedron — the primary spatial anchor. */
function CoreForm({ scrollProgress, pointer }: ScrollPointerRefs) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.08;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.current.y * 0.15 + scrollProgress.current * Math.PI * 0.5,
      0.05
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      pointer.current.x * 0.1,
      0.05
    );
  });

  return (
    <group ref={group} position={[1.6, 0.2, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshBasicMaterial color={LINE} wireframe transparent opacity={0.22} />
      </mesh>
      <mesh scale={0.55}>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

/** Small orbiting satellites — octahedra drifting around the core. */
function Satellites({ scrollProgress }: Pick<ScrollPointerRefs, "scrollProgress">) {
  const group = useRef<THREE.Group>(null);
  const positions = [
    [-2.6, 1.4, -1.2],
    [-1.8, -1.6, 0.4],
    [2.8, -1.2, -0.6],
  ] as const;

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y -= delta * 0.04;
    group.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.15 - scrollProgress.current * 0.6;
  });

  return (
    <group ref={group}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos as unknown as [number, number, number]}>
          <octahedronGeometry args={[0.32 + i * 0.08, 0]} />
          <meshBasicMaterial
            color={i === 1 ? ACCENT : LINE}
            wireframe
            transparent
            opacity={i === 1 ? 0.45 : 0.18}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Faint architectural grid plane, receding into depth. */
function GridPlane() {
  const lines = useRef<THREE.Group>(null);
  const size = 10;
  const divisions = 10;
  const step = size / divisions;

  const segments: [number, number, number][][] = [];
  for (let i = 0; i <= divisions; i++) {
    const p = -size / 2 + i * step;
    segments.push([
      [-size / 2, 0, p],
      [size / 2, 0, p],
    ]);
    segments.push([
      [p, 0, -size / 2],
      [p, 0, size / 2],
    ]);
  }

  return (
    <group ref={lines} position={[0, -2.4, -3]} rotation={[0, 0.15, 0]}>
      {segments.map((pts, i) => (
        <Line key={i} points={pts} color={LINE} transparent opacity={0.06} lineWidth={1} />
      ))}
    </group>
  );
}

export function AbstractGeometry({
  scrollProgress,
  pointer,
  reduceComplexity,
}: ScrollPointerRefs & { reduceComplexity: boolean }) {
  return (
    <>
      <CoreForm scrollProgress={scrollProgress} pointer={pointer} />
      {!reduceComplexity && <Satellites scrollProgress={scrollProgress} />}
      {!reduceComplexity && <GridPlane />}
    </>
  );
}
