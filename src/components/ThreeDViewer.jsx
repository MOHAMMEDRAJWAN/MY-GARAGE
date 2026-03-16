import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Center, Grid } from '@react-three/drei';

function ModelViewer({ url, activeAccessories }) {
  // In a real scenario, we would use useGLTF(url) here.
  // We'll simulate it with basic shapes for now since we don't have user uploads yet.
  
  return (
    <group position={[0, -1, 0]}>
      {/* Base Bike Graphic Placeholder */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2.5, 0.8, 0.6]} />
        <meshStandardMaterial color="#f04e23" />
      </mesh>
      
      {/* Wheels */}
      <mesh position={[-0.8, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[0.8, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      {/* Accessories Simulation */}
      {activeAccessories.includes('acc-exhaust') && (
        <mesh position={[0.5, 0.2, 0.35]}>
          <cylinderGeometry args={[0.08, 0.1, 0.8, 16]} />
          <meshStandardMaterial color="#silver" metalness={0.8} roughness={0.2} />
        </mesh>
      )}
      {activeAccessories.includes('acc-windshield') && (
        <mesh position={[-1, 1.2, 0]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[0.05, 0.4, 0.5]} />
          <meshStandardMaterial color="rgba(255,255,255,0.3)" transparent opacity={0.5} />
        </mesh>
      )}
    </group>
  );
}

export default function ThreeDViewer({ modelUrl, activeAccessories }) {
  return (
    <Canvas shadows camera={{ position: [4, 2, 4], fov: 45 }}>
      <color attach="background" args={['#1a1d24']} />
      <fog attach="fog" args={['#1a1d24', 5, 20]} />
      
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />

      <Suspense fallback={null}>
        <Center>
          <ModelViewer url={modelUrl} activeAccessories={activeAccessories} />
        </Center>
      </Suspense>

      <Grid args={[10, 10]} cellColor="#333" sectionColor="#444" fadeDistance={20} fadeStrength={1.5} />
      <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2} enablePan={false} />
    </Canvas>
  );
}
