"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { AbstractGeometry } from "./abstract-geometry";

export default function SceneCanvas({ reduceComplexity }: { reduceComplexity: boolean }) {
  const scrollProgress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      scrollProgress.current = max > 0 ? window.scrollY / max : 0;
    };
    const onPointerMove = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <Canvas
      dpr={[1, reduceComplexity ? 1.25 : 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 6], fov: 45 }}
      frameloop="always"
    >
      <AbstractGeometry
        scrollProgress={scrollProgress}
        pointer={pointer}
        reduceComplexity={reduceComplexity}
      />
    </Canvas>
  );
}
