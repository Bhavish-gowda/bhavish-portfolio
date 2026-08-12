"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Sphere, Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";

// ─── Shared mouse / scroll state (module-level avoids React re-renders) ──────
const mouse = { x: 0, y: 0 };
const scrollState = { y: 0 };

// ─── Floating Geometric Node ─────────────────────────────────────────────────

type NodeType = "octahedron" | "icosahedron" | "tetrahedron";

interface FloatingNodeProps {
  position: [number, number, number];
  color: string;
  type: NodeType;
  floatSpeed: number;
  rotSpeed: number;
}

function FloatingNode({ position, color, type, floatSpeed, rotSpeed }: FloatingNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * rotSpeed * 0.4;
    meshRef.current.rotation.y = state.clock.elapsedTime * rotSpeed * 0.6;
  });

  return (
    <Float speed={floatSpeed} rotationIntensity={0.5} floatIntensity={1.2}>
      <mesh ref={meshRef} position={position}>
        {type === "octahedron"  && <octahedronGeometry  args={[0.24, 0]} />}
        {type === "icosahedron" && <icosahedronGeometry args={[0.26, 0]} />}
        {type === "tetrahedron" && <tetrahedronGeometry args={[0.28, 0]} />}
        <meshStandardMaterial
          color={color}
          wireframe
          emissive={color}
          emissiveIntensity={0.7}
        />
      </mesh>
    </Float>
  );
}

// ─── Connecting Lines ─────────────────────────────────────────────────────────

const NODE_POSITIONS: [number, number, number][] = [
  [ 2.6,  1.4, -0.8],
  [-2.3,  1.3,  0.6],
  [ 2.7, -1.3,  0.4],
  [-2.4, -1.4, -0.4],
  [ 0.4,  2.6, -1.2],
];

const CONNECTIONS = [[0, 1], [1, 3], [2, 3], [0, 2], [4, 0], [4, 1], [5, 2]];

function ConnectionLines() {
  const linesRef = useRef<THREE.LineSegments>(null);

  useEffect(() => {
    if (!linesRef.current) return;
    const pts: number[] = [];
    CONNECTIONS.forEach(([a, b]) => {
      const pa = NODE_POSITIONS[a];
      const pb = NODE_POSITIONS[b];
      if (pa && pb) pts.push(...pa, ...pb);
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    linesRef.current.geometry = geo;
  }, []);

  useFrame((state) => {
    if (!linesRef.current) return;
    const mat = linesRef.current.material as THREE.LineBasicMaterial;
    mat.opacity = 0.12 + Math.sin(state.clock.elapsedTime * 0.6) * 0.07;
  });

  return (
    <lineSegments ref={linesRef}>
      <lineBasicMaterial color="#8b5cf6" transparent opacity={0.18} />
    </lineSegments>
  );
}

// ─── Holographic Orbit Rings ──────────────────────────────────────────────────

function OrbitRings() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.z += delta * 0.09;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[2.7, 0.014, 16, 120]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.32} />
      </mesh>
      <mesh rotation={[-Math.PI / 4.5, Math.PI / 5, 0.15]}>
        <torusGeometry args={[3.4, 0.011, 16, 120]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

// ─── Main Scene (camera parallax lives here) ──────────────────────────────────

interface SceneProps {
  isMobile: boolean;
}

function Scene({ isMobile }: SceneProps) {
  const { camera } = useThree();

  // Global mouse + scroll listeners (inside Canvas for access to useThree)
  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => { scrollState.y = window.scrollY; };

    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("scroll",    onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll",    onScroll);
    };
  }, []);

  // Smooth camera parallax
  useFrame(() => {
    if (!isMobile) {
      camera.position.x += (mouse.x * 0.45 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.28 - camera.position.y) * 0.04;
    }
    // Subtle Z pull on scroll
    const targetZ = 6 + scrollState.y * 0.0025;
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  // Particles
  const particleCount = isMobile ? 80 : 300;
  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.5 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [particleCount]);

  const nodes: FloatingNodeProps[] = useMemo(
    () => [
      { position: NODE_POSITIONS[0], color: "#38bdf8", type: "octahedron",  floatSpeed: 1.6, rotSpeed: 1.4 },
      { position: NODE_POSITIONS[1], color: "#a855f7", type: "icosahedron", floatSpeed: 2.1, rotSpeed: 1.8 },
      { position: NODE_POSITIONS[2], color: "#818cf8", type: "tetrahedron", floatSpeed: 1.8, rotSpeed: 1.6 },
      { position: NODE_POSITIONS[3], color: "#38bdf8", type: "octahedron",  floatSpeed: 1.4, rotSpeed: 1.2 },
      { position: NODE_POSITIONS[4], color: "#c084fc", type: "icosahedron", floatSpeed: 2.3, rotSpeed: 2.0 },
    ],
    []
  );

  const displayNodes = isMobile ? nodes.slice(0, 3) : nodes;

  return (
    <group>
      {/* ── Central Glowing Orb ── */}
      <Float speed={1.4} rotationIntensity={0.7} floatIntensity={1.3}>
        <Sphere args={[1.2, 64, 64]}>
          <MeshDistortMaterial
            color="#7c3aed"
            distort={0.38}
            speed={2.2}
            roughness={0.05}
            metalness={0.85}
            clearcoat={1}
            clearcoatRoughness={0.05}
            emissive="#3b0764"
            emissiveIntensity={0.5}
          />
        </Sphere>
      </Float>

      {/* ── Floating Nodes ── */}
      {displayNodes.map((node, i) => (
        <FloatingNode key={i} {...node} />
      ))}

      {/* ── Connecting Lines ── */}
      {!isMobile && <ConnectionLines />}

      {/* ── Orbit Rings ── */}
      <OrbitRings />

      {/* ── Particle Cloud ── */}
      <Points positions={particlePositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#a78bfa"
          size={isMobile ? 0.02 : 0.024}
          sizeAttenuation
          depthWrite={false}
          opacity={0.65}
        />
      </Points>

      {/* ── Lighting ── */}
      <ambientLight intensity={0.45} />
      <pointLight position={[5,  5,  5]}  intensity={3.5} color="#c084fc" />
      <pointLight position={[-5,-5, -3]}  intensity={2.5} color="#38bdf8" />
      <pointLight position={[0,  0,  4]}  intensity={1.8} color="#7c3aed" />
    </group>
  );
}

// ─── Public Component ─────────────────────────────────────────────────────────

export default function HeroScene() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  if (!mounted) {
    return <div className="w-full h-full min-h-[380px] md:min-h-[500px]" />;
  }

  return (
    <div className="w-full h-full min-h-[380px] md:min-h-[500px] relative">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, isMobile ? 1 : 1.5]}
      >
        <Scene isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
