import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { MotionValue } from 'motion';

function ArchitecturalStructure({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<any>(null);
  const { viewport } = useThree();

  // Create an abstract brutalist/minimalist structure
  const geometry = useMemo(() => {
    const geo = new THREE.BoxGeometry(1, 1, 1, 4, 4, 4);
    return geo;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      const scroll = scrollProgress.get();
      // Rotate based on time and scroll
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1 + scroll * Math.PI * 2;
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.05 + scroll * Math.PI;
      groupRef.current.position.y = THREE.MathUtils.lerp(0, viewport.height * 0.5, scroll);
    }
  });

  return (
    <group ref={groupRef} scale={viewport.width / 4}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh geometry={geometry}>
          <MeshDistortMaterial 
            ref={materialRef}
            color="#222222"
            envMapIntensity={1}
            clearcoat={1}
            clearcoatRoughness={0.1}
            metalness={0.8}
            roughness={0.2}
            distort={0.2}
            speed={1}
          />
        </mesh>
        
        {/* Wireframe overlay for architectural feel */}
        <mesh geometry={geometry}>
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.2} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Scene({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full bg-ink"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} />
      
      <ArchitecturalStructure scrollProgress={scrollProgress} />
      
      <Environment preset="city" />
    </Canvas>
  );
}
