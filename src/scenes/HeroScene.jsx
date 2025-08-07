import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import * as random from 'maath/random/dist/maath-random.esm';

function MovingStars({ isActive }) {
  const ref = useRef();
  const numParticles = 50000;
  const spreadRadius = 200;

  const positions = useMemo(() => {
    const tempPositions = random.inSphere(new Float32Array(numParticles * 3), { radius: spreadRadius });
    return tempPositions;
  }, [numParticles, spreadRadius]);

  useFrame((state, delta) => {
    if (isActive && ref.current) {
      ref.current.position.z += delta * 50;
      if (ref.current.position.z > spreadRadius / 2) {
        ref.current.position.z -= spreadRadius;
      }

      ref.current.rotation.x += delta * 0.005;
      ref.current.rotation.y += delta * 0.008;
    }
  });

  return (
    <group ref={ref}>
      <Points positions={positions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#E0E0E0" // textLight color for most stars
          size={0.1}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function HeroScene({ isActive }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 1], fov: 75 }}
      dpr={[1, 2]}
      linear
      flat
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#1A1A1A', // Explicitly set to primary background color
      }}
    >
      <ambientLight intensity={0.1} />
      {/* Accent light for subtle color variation - more fiery */}
      <pointLight position={[50, 50, 50]} intensity={1.2} color="#FF7F00" /> {/* Increased intensity, Accent color (Orange) */}
      <pointLight position={[-50, -50, -50]} intensity={0.8} color="#008080" /> {/* Slightly increased complementary intensity */}
      <MovingStars isActive={isActive} />
    </Canvas>
  );
}

export default HeroScene;