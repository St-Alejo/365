'use client';

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Tierra 3D adaptada de SaraRasoulian/3D-Earth (vanilla Three.js) a React Three Fiber.
 * Capas: superficie · luces nocturnas · nubes · halo atmosférico Fresnel.
 * Texturas: /public/textures/earth/ (NASA Visible Earth + Planet Pixel Emporium).
 */

const FRESNEL_VERT = /* glsl */ `
  uniform float fresnelBias;
  uniform float fresnelScale;
  uniform float fresnelPower;

  varying float vReflectionFactor;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vec3 worldNormal = normalize(mat3(modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz) * normal);
    vec3 I = worldPosition.xyz - cameraPosition;
    vReflectionFactor = fresnelBias + fresnelScale * pow(1.0 + dot(normalize(I), worldNormal), fresnelPower);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRESNEL_FRAG = /* glsl */ `
  uniform vec3 color1;
  uniform vec3 color2;

  varying float vReflectionFactor;

  void main() {
    float f = clamp(vReflectionFactor, 0.0, 1.0);
    gl_FragColor = vec4(mix(color2, color1, vec3(f)), f);
  }
`;

function FresnelMaterial() {
  const uniforms = useMemo(
    () => ({
      fresnelBias: { value: 0.1 },
      fresnelScale: { value: 1.0 },
      fresnelPower: { value: 4.0 },
      color1: { value: new THREE.Color(0x0088ff) },
      color2: { value: new THREE.Color(0x000000) },
    }),
    []
  );

  return (
    <shaderMaterial
      transparent
      blending={THREE.AdditiveBlending}
      uniforms={uniforms}
      vertexShader={FRESNEL_VERT}
      fragmentShader={FRESNEL_FRAG}
    />
  );
}

type EarthGroupProps = { position?: [number, number, number]; scale?: number };

export function EarthGroup({ position = [0, 0, 0], scale = 1 }: EarthGroupProps) {
  const earthRef = useRef<THREE.Mesh>(null);
  const lightsRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const [earthMap, lightsMap, cloudsMap] = useLoader(THREE.TextureLoader, [
    '/textures/earth/earthmap.jpg',
    '/textures/earth/earth_lights.png',
    '/textures/earth/cloud_combined.jpg',
  ]);

  useMemo(() => {
    earthMap.colorSpace = THREE.SRGBColorSpace;
    lightsMap.colorSpace = THREE.SRGBColorSpace;
    cloudsMap.colorSpace = THREE.SRGBColorSpace;
  }, [earthMap, lightsMap, cloudsMap]);

  const geom = useMemo(() => new THREE.IcosahedronGeometry(1, 14), []);

  useFrame(() => {
    if (earthRef.current) earthRef.current.rotation.y += 0.0019;
    if (lightsRef.current) lightsRef.current.rotation.y += 0.0019;
    if (cloudsRef.current) cloudsRef.current.rotation.y += 0.0026;
    if (glowRef.current) glowRef.current.rotation.y += 0.002;
  });

  return (
    <group position={position} scale={scale} rotation={[0, 0, (-23.4 * Math.PI) / 180]}>
      <mesh ref={earthRef} geometry={geom}>
        <meshPhongMaterial map={earthMap} />
      </mesh>
      <mesh ref={lightsRef} geometry={geom}>
        <meshBasicMaterial map={lightsMap} blending={THREE.AdditiveBlending} transparent />
      </mesh>
      <mesh ref={cloudsRef} geometry={geom} scale={1.003}>
        <meshStandardMaterial
          map={cloudsMap}
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={glowRef} geometry={geom} scale={1.01}>
        <FresnelMaterial />
      </mesh>
    </group>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <icosahedronGeometry args={[1, 4]} />
      <meshStandardMaterial color="#0a2d6f" emissive="#0a1a3a" emissiveIntensity={0.5} />
    </mesh>
  );
}

/**
 * Globe standalone (canvas pequeño, centrado). Mantiene la API previa.
 */
export function Globe() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      dpr={[1, 2]}
    >
      <directionalLight position={[-2.2, 0.7, 1.6]} intensity={2.0} />
      <Suspense fallback={<LoadingFallback />}>
        <EarthGroup />
        <Stars radius={60} depth={60} count={5000} factor={3} fade speed={0.5} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
  );
}
