"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef } from "react";

function ContactSculpture({ reduceMotion }: { reduceMotion: boolean }) {
  const { scene } = useThree();
  const target = useRef({ x: 0, y: -0.12 });
  const particles = useMemo(() => {
    const positions = new Float32Array(33 * 3);
    for (let index = 0; index < 33; index += 1) {
      const angle = (index / 33) * Math.PI * 1.65 - Math.PI * 0.82;
      const radius = 1.62 + (index % 4) * 0.045;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = Math.sin(angle) * radius * 0.66;
      positions[index * 3 + 2] = -0.42 + (index % 5) * 0.19;
    }
    return positions;
  }, []);

  useFrame((_, delta) => {
    if (reduceMotion) return;
    const sculpture = scene.getObjectByName("contact-sculpture");
    const orbit = scene.getObjectByName("contact-orbit");
    if (sculpture) {
      sculpture.rotation.x += (target.current.x - sculpture.rotation.x) * Math.min(1, delta * 2.5);
      sculpture.rotation.y += (target.current.y - sculpture.rotation.y) * Math.min(1, delta * 2.5);
      sculpture.position.y = Math.sin(performance.now() * 0.00045) * 0.035;
    }
    if (orbit) orbit.rotation.z += delta * 0.055;
  });

  function movePointer(event: ThreeEvent<PointerEvent>) {
    if (reduceMotion) return;
    target.current = { x: event.pointer.y * 0.16, y: event.pointer.x * 0.2 - 0.12 };
  }

  return (
    <group onPointerMove={movePointer} onPointerLeave={() => { target.current = { x: 0, y: -0.12 }; }}>
      <points position={[0, 0, -0.15]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#869b52" size={0.022} transparent opacity={0.62} sizeAttenuation depthWrite={false} />
      </points>
      <group name="contact-sculpture" rotation={[-0.12, -0.12, 0.04]}>
        <mesh rotation={[0.35, -0.42, 0.22]}>
          <dodecahedronGeometry args={[0.67, 1]} />
          <meshPhysicalMaterial color="#d9e8bb" roughness={0.12} metalness={0.12} transmission={0.82} thickness={1.15} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
        <mesh scale={0.28}>
          <icosahedronGeometry args={[0.58, 1]} />
          <meshPhysicalMaterial color="#d6ff63" emissive="#617c20" emissiveIntensity={0.22} roughness={0.18} metalness={0.3} clearcoat={1} />
        </mesh>
        <mesh rotation={[0.82, 0.1, -0.53]}>
          <torusGeometry args={[1.17, 0.018, 16, 128]} />
          <meshStandardMaterial color="#a8b2a5" metalness={0.88} roughness={0.2} />
        </mesh>
        <mesh rotation={[-0.55, 0.72, 0.68]}>
          <torusGeometry args={[1.38, 0.012, 12, 128]} />
          <meshStandardMaterial color="#b8a5d2" metalness={0.7} roughness={0.27} />
        </mesh>
        <group name="contact-orbit">
          <mesh position={[1.28, 0.12, 0.18]}>
            <sphereGeometry args={[0.105, 20, 20]} />
            <meshPhysicalMaterial color="#d6ff63" roughness={0.13} metalness={0.25} clearcoat={1} />
          </mesh>
          <mesh position={[-0.78, 1.02, -0.2]}>
            <icosahedronGeometry args={[0.14, 1]} />
            <meshPhysicalMaterial color="#cbb9e5" roughness={0.16} metalness={0.05} transmission={0.72} thickness={0.8} clearcoat={1} />
          </mesh>
          <mesh position={[-0.98, -0.62, 0.3]}>
            <sphereGeometry args={[0.075, 18, 18]} />
            <meshPhysicalMaterial color="#9acdc4" roughness={0.14} metalness={0.34} clearcoat={1} />
          </mesh>
        </group>
        <group position={[0.95, -0.76, 0.24]} rotation={[0, 0.1, -0.18]}>
          <mesh position={[0, -0.18, 0]}>
            <boxGeometry args={[0.66, 0.012, 0.09]} />
            <meshStandardMaterial color="#9ca69d" metalness={0.7} roughness={0.32} />
          </mesh>
          {[0.2, 0.36, 0.27, 0.52].map((height, index) => (
            <mesh key={index} position={[-0.24 + index * 0.16, -0.18 + height / 2, 0]}>
              <boxGeometry args={[0.075, height, 0.07]} />
              <meshPhysicalMaterial color={index === 3 ? "#d6ff63" : "#b8c3b1"} metalness={0.32} roughness={0.23} clearcoat={0.7} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

export function ContactScene({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.35]}
      frameloop={reduceMotion ? "demand" : "always"}
      camera={{ position: [0, 0, 4.6], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={<div className="contact-artwork-fallback absolute inset-0" aria-hidden="true" />}
    >
      <ambientLight intensity={1.25} />
      <directionalLight position={[3.5, 4, 4]} intensity={2.4} color="#fff8e9" />
      <pointLight position={[-3, -1.8, 2.5]} intensity={3.2} color="#d6ff63" distance={7} />
      <pointLight position={[2, 1.8, -2]} intensity={2.2} color="#c9b4e8" distance={7} />
      <ContactSculpture reduceMotion={reduceMotion} />
    </Canvas>
  );
}
