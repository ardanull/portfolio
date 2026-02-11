"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import { useReducedMotion, useScroll } from "framer-motion";
import * as THREE from "three";

type SculptProps = {
  highlightRef: React.RefObject<THREE.PointLight | null>;
};

function Sculpt({ highlightRef }: SculptProps) {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const group = groupRef.current;
    const knot = knotRef.current;
    const light = highlightRef.current;
    if (!group || !knot) return;
    if (prefersReducedMotion) {
      group.rotation.x = 0.15;
      group.rotation.y = 0.35;
      group.position.y = 0;
      knot.rotation.z = 0.2;
      if (light) {
        light.position.set(1.5, 1.4, 2);
      }
      return;
    }
    const { mouse } = state;
    pointer.current.x = THREE.MathUtils.lerp(pointer.current.x, mouse.x, 0.08);
    pointer.current.y = THREE.MathUtils.lerp(pointer.current.y, mouse.y, 0.08);
    const scroll = scrollYProgress.get();
    group.rotation.x = pointer.current.y * 0.5 + scroll * 0.5;
    group.rotation.y = pointer.current.x * 0.7 + scroll * 0.35;
    group.position.y = scroll * -0.6 + pointer.current.y * 0.2;
    group.position.x = pointer.current.x * 0.25;
    knot.rotation.z = state.clock.elapsedTime * 0.25 + pointer.current.x * 0.4;
    if (light) {
      light.position.set(pointer.current.x * 2.2, 1.6 + pointer.current.y, 2);
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.55}>
      <group ref={groupRef} scale={1.4}>
        <mesh ref={knotRef} scale={1.05}>
          <torusKnotGeometry args={[0.55, 0.18, 220, 28]} />
          <meshPhysicalMaterial
            color="#d6dcff"
            roughness={0.1}
            metalness={0.18}
            transmission={0.9}
            thickness={0.9}
            ior={1.45}
            clearcoat={0.8}
            clearcoatRoughness={0.2}
            envMapIntensity={1.6}
          />
        </mesh>
        <mesh position={[0, -0.2, -0.5]} scale={1.25}>
          <sphereGeometry args={[0.6, 96, 96]} />
          <meshPhysicalMaterial
            color="#7de3d6"
            roughness={0.2}
            metalness={0.05}
            transmission={0.75}
            thickness={0.7}
            ior={1.35}
            clearcoat={0.6}
            envMapIntensity={1.2}
          />
        </mesh>
        <mesh position={[-0.7, 0.6, -0.2]} scale={0.28}>
          <sphereGeometry args={[0.6, 48, 48]} />
          <meshStandardMaterial color="#a7baff" emissive="#a7baff" emissiveIntensity={1.1} />
        </mesh>
        <mesh rotation={[Math.PI / 2.8, 0, 0]} scale={1.9}>
          <torusGeometry args={[0.75, 0.03, 16, 120]} />
          <meshStandardMaterial color="#7de3d6" emissive="#7de3d6" emissiveIntensity={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroCanvas() {
  const prefersReducedMotion = useReducedMotion();
  const highlightRef = useRef<THREE.PointLight>(null);
  const dpr = useMemo(() => {
    if (prefersReducedMotion) return 1;
    if (typeof window === "undefined") return 1.5;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    return memory <= 4 ? 1 : 1.5;
  }, [prefersReducedMotion]);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 3.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 3, 2]} intensity={1.4} />
        <directionalLight position={[-4, -2, 1]} intensity={0.6} />
        <pointLight ref={highlightRef} position={[0, 2, 2]} intensity={0.7} color="#7de3d6" />
        <Sculpt highlightRef={highlightRef} />
        <Environment preset="studio" />
      </Suspense>
    </Canvas>
  );
}
