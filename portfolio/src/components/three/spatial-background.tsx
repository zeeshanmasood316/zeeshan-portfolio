"use client";

import dynamic from "next/dynamic";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useWebGLSupport } from "@/hooks/use-webgl-support";

const SceneCanvas = dynamic(() => import("./scene-canvas"), { ssr: false });

function StaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 opacity-40"
      style={{
        backgroundImage:
          "radial-gradient(circle at 78% 18%, rgba(187,108,67,0.18), transparent 45%), " +
          "repeating-linear-gradient(0deg, rgba(235,239,238,0.05) 0px, rgba(235,239,238,0.05) 1px, transparent 1px, transparent 64px), " +
          "repeating-linear-gradient(90deg, rgba(235,239,238,0.05) 0px, rgba(235,239,238,0.05) 1px, transparent 1px, transparent 64px)",
      }}
    />
  );
}

export function SpatialBackground() {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const isNarrow = useMediaQuery("(max-width: 767px)", false);

  const useCanvas = webglSupported === true && !reducedMotion;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {useCanvas ? (
        <SceneCanvas reduceComplexity={isNarrow} />
      ) : webglSupported !== null || reducedMotion ? (
        <StaticFallback />
      ) : null}
    </div>
  );
}
