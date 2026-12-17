import React, { Component, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function InteractiveWorkstation({ pointerRef, reducedMotion }) {
  const groupRef = useRef();
  const ringRef = useRef();
  const ring2Ref = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      const targetRotY = pointerRef.current.x * 0.45 + Math.sin(t * 0.5) * 0.14;
      const targetRotX = -pointerRef.current.y * 0.28 + 0.18;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(delta * 4, 0.1)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(delta * 4, 0.1)
      );

      if (ringRef.current) {
        ringRef.current.rotation.z = t * 0.35;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.z = -t * 0.25;
      }
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 2.2} rotationIntensity={0.2} floatIntensity={0.45}>
      <group ref={groupRef} scale={1.08} position={[0, -0.15, 0]}>
        {/* Laptop Base */}
        <mesh position={[0, -0.58, 0.25]} rotation={[0.14, 0, 0]}>
          <boxGeometry args={[2.5, 0.1, 1.7]} />
          <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.25} />
        </mesh>

        {/* Keyboard Deck Glowing Strip */}
        <mesh position={[0, -0.52, 0.2]} rotation={[0.14, 0, 0]}>
          <boxGeometry args={[2.15, 0.02, 1.05]} />
          <meshStandardMaterial
            color="#1e293b"
            emissive="#3b82f6"
            emissiveIntensity={0.18}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>

        {/* Trackpad */}
        <mesh position={[0, -0.52, 0.85]} rotation={[0.14, 0, 0]}>
          <boxGeometry args={[0.72, 0.02, 0.4]} />
          <meshStandardMaterial color="#1e293b" emissive="#06b6d4" emissiveIntensity={0.22} />
        </mesh>

        {/* Laptop Lid / Screen Frame */}
        <group position={[0, 0.25, -0.55]} rotation={[-0.18, 0, 0]}>
          <mesh>
            <boxGeometry args={[2.5, 1.65, 0.08]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.22} />
          </mesh>

          {/* Glowing Display Screen */}
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[2.32, 1.48]} />
            <meshStandardMaterial
              color="#071329"
              emissive="#0ea5e9"
              emissiveIntensity={0.35}
              roughness={0.15}
            />
          </mesh>

          {/* Code Lines on Screen */}
          <mesh position={[-0.45, 0.42, 0.052]}>
            <planeGeometry args={[1.1, 0.08]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          <mesh position={[-0.25, 0.22, 0.052]}>
            <planeGeometry args={[1.5, 0.07]} />
            <meshBasicMaterial color="#8b5cf6" />
          </mesh>
          <mesh position={[-0.55, 0.02, 0.052]}>
            <planeGeometry args={[0.9, 0.07]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
          <mesh position={[-0.18, -0.18, 0.052]}>
            <planeGeometry args={[1.62, 0.07]} />
            <meshBasicMaterial color="#60a5fa" />
          </mesh>
          <mesh position={[-0.4, -0.38, 0.052]}>
            <planeGeometry args={[1.2, 0.07]} />
            <meshBasicMaterial color="#a78bfa" />
          </mesh>
        </group>

        {/* Orbital Holo Rings */}
        <mesh ref={ringRef} position={[0, 0.1, 0]} rotation={[1.2, 0.3, 0]}>
          <torusGeometry args={[1.95, 0.016, 16, 80]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.48} />
        </mesh>

        <mesh ref={ring2Ref} position={[0, 0.1, 0]} rotation={[-1.1, -0.4, 0]}>
          <torusGeometry args={[2.22, 0.012, 16, 80]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.38} />
        </mesh>

        {/* Floating Satellite Cubes */}
        <mesh position={[-1.85, 0.9, 0.4]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.65} wireframe />
        </mesh>
        <mesh position={[1.9, -0.35, 0.55]}>
          <icosahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.7} wireframe />
        </mesh>
      </group>
    </Float>
  );
}

export default function Hero3DModel() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onTouch = (e) => {
      if (e.touches && e.touches[0]) {
        pointerRef.current.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        pointerRef.current.y = -((e.touches[0].clientY / window.innerHeight) * 2 - 1);
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchmove', onTouch);
    };
  }, []);

  const fallbackUI = (
    <div className="w-full h-full flex items-center justify-center">
      <div className="glass-card p-6 text-center max-w-xs border-cyan-400/30">
        <div className="font-mono text-sm text-cyan-300 mb-2">&lt;Python / Frappe / ERPNext /&gt;</div>
        <p className="text-xs text-slate-400">Interactive Workstation</p>
      </div>
    </div>
  );

  return (
    <div className="w-full h-[250px] sm:h-[360px] lg:h-[470px] xl:h-[520px] relative">
      <ModelErrorBoundary fallback={fallbackUI}>
        <Canvas
          camera={{ position: [0, 0.4, 5.1], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[4, 6, 4]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-4, 2, 3]} intensity={2.2} color="#3b82f6" />
          <pointLight position={[4, -2, 3]} intensity={2.0} color="#06b6d4" />
          <pointLight position={[0, 3, -3]} intensity={1.6} color="#8b5cf6" />
          <InteractiveWorkstation pointerRef={pointerRef} reducedMotion={reducedMotion} />
        </Canvas>
      </ModelErrorBoundary>
    </div>
  );
}
