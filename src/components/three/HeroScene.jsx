import { useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Faceted shards echoing the geometric cuts of the SHINEPEB mark.
function Shard({ position, scale = 1, color = '#0b5cff', wire = false, speed = 1, rotation = [0, 0, 0] }) {
  return (
    <Float speed={1.4 * speed} rotationIntensity={0.6} floatIntensity={1.6}>
      <mesh position={position} rotation={rotation} scale={scale}>
        {wire ? <octahedronGeometry args={[1, 0]} /> : <icosahedronGeometry args={[1, 0]} />}
        {wire ? (
          <meshBasicMaterial color={color} wireframe transparent opacity={0.5} />
        ) : (
          <meshPhysicalMaterial
            color={color}
            metalness={0.85}
            roughness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.25}
            flatShading
          />
        )}
      </mesh>
    </Float>
  );
}

function Ring() {
  return (
    <Float speed={0.8} floatIntensity={1.2} rotationIntensity={0.4}>
      <mesh rotation={[Math.PI / 2.4, 0.4, 0]} position={[-3.4, 0.6, -2]}>
        <torusGeometry args={[2.1, 0.035, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
      </mesh>
    </Float>
  );
}

function CameraRig() {
  const { camera, pointer } = useThree();
  useFrame((_, delta) => {
    camera.position.x = THREE.MathUtils.damp(camera.position.x, 8 + pointer.x * 0.7, 2.2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.45, 2.2, delta);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 8, 6]} intensity={1.4} color="#bcd4ff" />
      <directionalLight position={[-6, -2, 4]} intensity={0.5} color="#22d3ee" />
      <pointLight position={[0, -4, 2]} intensity={20} color="#0b5cff" distance={12} />

      <Sparkles count={90} scale={[14, 8, 6]} size={2.2} speed={0.25} color="#7ba3ff" opacity={0.55} />
      <Sparkles count={40} scale={[12, 7, 5]} size={3.5} speed={0.15} color="#22d3ee" opacity={0.35} />

      <Shard position={[2.6, 1.4, -1]} scale={1.15} color="#123a7a" speed={0.9} rotation={[0.4, 0.2, 0.3]} />
      <Shard position={[4.4, -0.6, -2.5]} scale={0.7} color="#0b5cff" speed={1.2} rotation={[0.9, 0.4, 0]} />
      <Shard position={[1.2, -1.9, -3]} scale={0.9} color="#1d5fd6" wire speed={0.7} rotation={[0.2, 0.8, 0.5]} />
      <Shard position={[-0.6, 2.4, -2]} scale={0.55} color="#22d3ee" wire speed={1.1} rotation={[1.1, 0.1, 0.2]} />
      <Shard position={[-2.8, 1.8, -1.5]} scale={1.3} color="#0e2f66" speed={0.8} rotation={[0.3, 0.9, 0.1]} />
      <Shard position={[-4.6, -0.4, -3]} scale={0.6} color="#0b5cff" speed={1.3} rotation={[0.7, 0.2, 0.9]} />
      <Shard position={[-3.2, -2.2, -1]} scale={0.8} color="#16489e" wire speed={0.9} rotation={[0.5, 0.6, 0.4]} />
      <Ring />
    </>
  );
}

export default function HeroScene() {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [8, 0, 11], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <CameraRig />
      <Scene />
    </Canvas>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fn = (e) => setReduced(e.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);
  return reduced;
}

