import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, Icosahedron, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

const ELECTRIC = '#2f5be0';
const GLOW = '#4f7bf0';

/* Rotating wireframe globe with a glowing core */
function Globe() {
  const wire = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (wire.current) wire.current.rotation.y += dt * 0.12;
  });
  return (
    <group>
      {/* glowing core */}
      <Sphere args={[1.18, 48, 48]}>
        <meshStandardMaterial color="#0a1430" emissive={ELECTRIC} emissiveIntensity={0.25} roughness={0.6} metalness={0.3} />
      </Sphere>
      {/* wireframe shell */}
      <group ref={wire}>
        <Icosahedron args={[1.32, 4]}>
          <meshBasicMaterial color={ELECTRIC} wireframe transparent opacity={0.35} />
        </Icosahedron>
      </group>
      {/* atmosphere */}
      <Sphere args={[1.5, 32, 32]}>
        <meshBasicMaterial color={GLOW} transparent opacity={0.06} side={THREE.BackSide} />
      </Sphere>
    </group>
  );
}

/* Rocket flying an elliptical orbit around the globe */
function Rocket() {
  const grp = useRef<THREE.Group>(null);
  const rx = 2.7;
  const rz = 1.5;
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.5;
    if (!grp.current) return;
    const x = Math.cos(t) * rx;
    const z = Math.sin(t) * rz;
    const y = Math.sin(t * 1.0) * 0.35;
    grp.current.position.set(x, y, z);
    // face direction of travel
    const nx = -Math.sin(t) * rx;
    const nz = Math.cos(t) * rz;
    grp.current.rotation.y = Math.atan2(nx, nz);
    grp.current.rotation.z = Math.sin(t) * 0.2;
  });
  return (
    <group ref={grp}>
      <group rotation={[Math.PI / 2, 0, 0]} scale={0.42}>
        {/* body */}
        <mesh>
          <capsuleGeometry args={[0.32, 0.7, 8, 16]} />
          <meshStandardMaterial color="#eef3ff" metalness={0.5} roughness={0.3} />
        </mesh>
        {/* nose */}
        <mesh position={[0, 0.72, 0]}>
          <coneGeometry args={[0.32, 0.5, 16]} />
          <meshStandardMaterial color={ELECTRIC} metalness={0.6} roughness={0.3} />
        </mesh>
        {/* window */}
        <mesh position={[0, 0.18, 0.3]}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color={GLOW} emissive={GLOW} emissiveIntensity={0.6} />
        </mesh>
        {/* exhaust */}
        <mesh position={[0, -0.65, 0]}>
          <coneGeometry args={[0.2, 0.5, 12]} />
          <meshBasicMaterial color="#ff8a3c" transparent opacity={0.85} />
        </mesh>
      </group>
    </group>
  );
}

/* Floating capital tokens drifting in space */
function Tokens() {
  const tokens = useMemo(
    () => [
      { pos: [-3.2, 1.6, -1.5], s: 0.5, speed: 1.2 },
      { pos: [3.4, -1.4, -1], s: 0.42, speed: 1.6 },
      { pos: [-2.6, -1.8, 0.5], s: 0.36, speed: 1.0 },
      { pos: [2.9, 1.9, 0.2], s: 0.46, speed: 1.4 },
    ],
    [],
  );
  return (
    <>
      {tokens.map((t, i) => (
        <Float key={i} speed={t.speed} rotationIntensity={1.4} floatIntensity={1.2}>
          <mesh position={t.pos as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[t.s, t.s, t.s * 0.18, 32]} />
            <meshStandardMaterial color={ELECTRIC} emissive={ELECTRIC} emissiveIntensity={0.35} metalness={0.8} roughness={0.25} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

/* Subtle cursor parallax on the whole rig */
function Rig({ children }: { children: React.ReactNode }) {
  const grp = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!grp.current) return;
    const { x, y } = state.pointer;
    grp.current.rotation.y += (x * 0.3 - grp.current.rotation.y) * 0.04;
    grp.current.rotation.x += (-y * 0.2 - grp.current.rotation.x) * 0.04;
  });
  return <group ref={grp}>{children}</group>;
}

export default function Scene3D() {
  const reduced = useReducedMotion();
  return (
    <Canvas
      className="absolute inset-0"
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      frameloop={reduced ? 'demand' : 'always'}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color={GLOW} />
      <pointLight position={[-5, -3, 2]} intensity={0.6} color={ELECTRIC} />
      <Suspense fallback={null}>
        <Stars radius={60} depth={40} count={2600} factor={4} saturation={0} fade speed={0.6} />
        <Rig>
          <Globe />
          <Rocket />
          <Tokens />
        </Rig>
      </Suspense>
    </Canvas>
  );
}
