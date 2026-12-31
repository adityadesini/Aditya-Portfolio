"use client";

import { Canvas, type ThreeEvent } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

function SculpturalForm() {
  const [rotation, setRotation] = useState<[number, number, number]>([-0.2, -0.45, 0.12]);
  const reduceMotion = useReducedMotion();

  return (
    <group
      rotation={rotation}
      onPointerMove={reduceMotion ? undefined : (event: ThreeEvent<PointerEvent>) => {
        const x = Math.max(-0.48, Math.min(0.48, event.pointer.y * 0.12));
        const y = Math.max(-0.72, Math.min(0.72, event.pointer.x * 0.15));
        setRotation([-0.2 + x, -0.45 + y, 0.12]);
      }}
    >
      <mesh>
        <torusKnotGeometry args={[0.92, 0.19, 160, 22, 2, 3]} />
        <meshPhysicalMaterial color="#d3e39b" roughness={0.22} metalness={0.08} clearcoat={0.95} clearcoatRoughness={0.16} transmission={0.08} thickness={0.8} />
      </mesh>
      <mesh rotation={[0.9, 0.1, -0.42]} scale={1.28}>
        <torusGeometry args={[1.15, 0.014, 12, 160]} />
        <meshStandardMaterial color="#98a988" metalness={0.55} roughness={0.3} />
      </mesh>
      <mesh position={[-1.15, 0.7, -0.38]} rotation={[0.4, 0.25, -0.15]}>
        <icosahedronGeometry args={[0.26, 1]} />
        <meshPhysicalMaterial color="#cbb9e5" roughness={0.2} metalness={0.05} transmission={0.84} thickness={1.4} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <mesh position={[1.15, -0.76, 0.28]} rotation={[-0.3, 0.5, 0.1]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshPhysicalMaterial color="#9acdc4" roughness={0.16} metalness={0.08} transmission={0.76} thickness={0.9} clearcoat={1} />
      </mesh>
      <mesh position={[1.19, 0.63, 0.18]}>
        <sphereGeometry args={[0.07, 20, 20]} />
        <meshPhysicalMaterial color="#dce8aa" roughness={0.16} metalness={0.12} clearcoat={1} />
      </mesh>
    </group>
  );
}

function ParticleArc() {
  const positions = useMemo(() => {
    const positions = new Float32Array(54);
    for (let index = 0; index < 18; index += 1) {
      const angle = (index / 18) * Math.PI * 1.45 - Math.PI * 0.73;
      const radius = 1.65 + (index % 3) * 0.035;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = Math.sin(angle) * radius * 0.78;
      positions[index * 3 + 2] = -0.55 + (index % 4) * 0.3;
    }
    return positions;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#91a950" size={0.027} transparent opacity={0.62} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export function HeroScene() {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop="demand"
      camera={{ position: [0, 0, 4.6], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={<div className="hero-scene-fallback" aria-hidden="true" />}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 4]} intensity={2.1} color="#fffbed" />
      <pointLight position={[-3, -2, 3]} intensity={4.5} color="#d6ff63" distance={8} />
      <pointLight position={[2, 2, -2]} intensity={3} color="#c9b4e8" distance={7} />
      <ParticleArc />
      <SculpturalForm />
    </Canvas>
  );
}
