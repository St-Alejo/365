'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Fondo cósmico full-width del hero: SOLO estrellas, sin Tierra ni interacción
 * (la Tierra vive en su propio canvas a la derecha para poder arrastrarla).
 * 3 capas de starfield a distintas profundidades + glow nebuloso al fondo.
 */

function SpinningStars({
  count,
  radius,
  depth,
  factor,
  fadeSpeed,
  spin,
}: {
  count: number;
  radius: number;
  depth: number;
  factor: number;
  fadeSpeed: number;
  spin: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * spin;
  });
  return (
    <group ref={ref}>
      <Stars radius={radius} depth={depth} count={count} factor={factor} fade speed={fadeSpeed} />
    </group>
  );
}

function NebulaGlow() {
  // Esfera gigante detrás con material de gradiente sutil para dar profundidad.
  return (
    <mesh position={[-3, 1, -15]}>
      <sphereGeometry args={[8, 32, 32]} />
      <meshBasicMaterial color="#1e1b4b" transparent opacity={0.35} />
    </mesh>
  );
}

function NebulaGlow2() {
  return (
    <mesh position={[6, -2, -12]}>
      <sphereGeometry args={[6, 32, 32]} />
      <meshBasicMaterial color="#0c2a52" transparent opacity={0.3} />
    </mesh>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 55 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, alpha: false }}
      dpr={[1, 2]}
    >
      <color attach="background" args={['#020617']} />
      <ambientLight intensity={0.05} />

      <Suspense fallback={null}>
        <NebulaGlow />
        <NebulaGlow2 />
        <SpinningStars count={4000} radius={120} depth={80} factor={6} fadeSpeed={0.2} spin={0.005} />
        <SpinningStars count={3500} radius={80} depth={60} factor={3} fadeSpeed={0.4} spin={0.01} />
        <SpinningStars count={2500} radius={50} depth={40} factor={2} fadeSpeed={0.6} spin={0.018} />
      </Suspense>
    </Canvas>
  );
}
