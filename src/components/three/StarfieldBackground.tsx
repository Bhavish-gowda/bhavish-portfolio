"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";

function StarParticles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 12 + Math.random() * 22;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, [count]);

  // Two-tone color: mix purple & blue-violet
  const colors = useMemo(() => {
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color("#8b5cf6");
    const c2 = new THREE.Color("#60a5fa");
    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const r = c1.r * (1 - t) + c2.r * t;
      const g = c1.g * (1 - t) + c2.g * t;
      const b = c1.b * (1 - t) + c2.b * t;
      col[i * 3]     = r;
      col[i * 3 + 1] = g;
      col[i * 3 + 2] = b;
    }
    return col;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.018;
      ref.current.rotation.y -= delta * 0.025;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points
        ref={ref}
        positions={positions}
        colors={colors}
        stride={3}
        frustumCulled={false}
      >
        <PointMaterial
          transparent
          vertexColors
          size={0.032}
          sizeAttenuation
          depthWrite={false}
          opacity={0.55}
        />
      </Points>
    </group>
  );
}

export default function StarfieldBackground() {
  const [particleCount, setParticleCount] = useState(800);

  useEffect(() => {
    // Reduce particles on mobile for performance
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    setParticleCount(isMobile ? 350 : 900);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        gl={{ antialias: false, powerPreference: "low-power", alpha: true }}
        dpr={[1, 1]}
      >
        <StarParticles count={particleCount} />
      </Canvas>
    </div>
  );
}
