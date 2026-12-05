import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

class WebGLErrorBoundary extends Component {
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

function InteractiveParticleField({ pointerRef, scrollRef, isMobile, reducedMotion }) {
  const pointsRef = useRef();
  const count = isMobile ? 280 : 650;

  const { positions, colors, basePositions } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#3b82f6'),
      new THREE.Color('#06b6d4'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#38bdf8'),
    ];

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 24;
      const y = (Math.random() - 0.5) * 18;
      const z = (Math.random() - 0.5) * 16 - 2;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col, basePositions: base };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;

    const time = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array;

    const targetX = pointerRef.current.x * 2.2;
    const targetY = pointerRef.current.y * 1.6;

    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      pointerRef.current.x * 0.14 + time * 0.015,
      Math.min(delta * 2.5, 0.1)
    );
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      -pointerRef.current.y * 0.1 + scrollRef.current * 0.00025,
      Math.min(delta * 2.5, 0.1)
    );

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const bx = basePositions[idx];
      const by = basePositions[idx + 1];
      const bz = basePositions[idx + 2];

      const wave = Math.sin(time * 0.45 + bx * 0.35 + by * 0.25) * 0.18;
      const dx = bx - targetX * 2.5;
      const dy = by - targetY * 2.5;
      const distSq = dx * dx + dy * dy;
      const repel = distSq < 9 ? (1 - distSq / 9) * 0.35 : 0;

      arr[idx] = bx + (dx >= 0 ? repel : -repel) * 0.5;
      arr[idx + 1] = by + wave + (dy >= 0 ? repel : -repel) * 0.5;
      arr[idx + 2] = bz + Math.cos(time * 0.3 + i * 0.05) * 0.12;
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.065 : 0.055}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function TechNetwork({ pointerRef, scrollRef, isMobile, reducedMotion }) {
  const groupRef = useRef();
  const nodeCount = isMobile ? 22 : 42;

  const { nodePositions, linePositions } = useMemo(() => {
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 16,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 6 - 3
        )
      );
    }

    const lines = [];
    const maxDist = 4.2;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < maxDist) {
          lines.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lines.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    const nPos = new Float32Array(nodes.length * 3);
    nodes.forEach((n, i) => {
      nPos[i * 3] = n.x;
      nPos[i * 3 + 1] = n.y;
      nPos[i * 3 + 2] = n.z;
    });

    return {
      nodePositions: nPos,
      linePositions: new Float32Array(lines),
    };
  }, [nodeCount]);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointerRef.current.x * 0.22 + Math.sin(t * 0.12) * 0.08,
      Math.min(delta * 2, 0.08)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointerRef.current.y * 0.15,
      Math.min(delta * 2, 0.08)
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      scrollRef.current * 0.0012,
      0.06
    );
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#06b6d4" transparent opacity={0.14} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodePositions.length / 3}
            array={nodePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#38bdf8"
          size={0.1}
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function FloatingGeometries({ pointerRef, scrollRef, reducedMotion }) {
  const icoRef = useRef();
  const octRef = useRef();
  const torusRef = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const scrollOffset = scrollRef.current * 0.0015;

    if (icoRef.current) {
      icoRef.current.rotation.x = THREE.MathUtils.lerp(
        icoRef.current.rotation.x,
        t * 0.18 + py * 0.5,
        Math.min(delta * 2.5, 0.08)
      );
      icoRef.current.rotation.y = THREE.MathUtils.lerp(
        icoRef.current.rotation.y,
        t * 0.24 + px * 0.6,
        Math.min(delta * 2.5, 0.08)
      );
      icoRef.current.position.y = 2.1 + Math.sin(t * 0.7) * 0.35 - scrollOffset * 0.6;
    }

    if (octRef.current) {
      octRef.current.rotation.x = THREE.MathUtils.lerp(
        octRef.current.rotation.x,
        -t * 0.22 + py * 0.45,
        Math.min(delta * 2.5, 0.08)
      );
      octRef.current.rotation.z = THREE.MathUtils.lerp(
        octRef.current.rotation.z,
        t * 0.15 + px * 0.45,
        Math.min(delta * 2.5, 0.08)
      );
      octRef.current.position.y = -2.2 + Math.cos(t * 0.6) * 0.3 + scrollOffset * 0.5;
    }

    if (torusRef.current) {
      torusRef.current.rotation.y = THREE.MathUtils.lerp(
        torusRef.current.rotation.y,
        t * 0.2 + px * 0.5,
        Math.min(delta * 2, 0.08)
      );
      torusRef.current.rotation.x = THREE.MathUtils.lerp(
        torusRef.current.rotation.x,
        0.5 + py * 0.4,
        Math.min(delta * 2, 0.08)
      );
      torusRef.current.position.y = -0.3 + Math.sin(t * 0.5) * 0.25 - scrollOffset * 0.4;
    }
  });

  return (
    <group>
      <mesh ref={icoRef} position={[-6.2, 2.1, -4.5]}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial
          color="#3b82f6"
          wireframe
          transparent
          opacity={0.28}
          emissive="#3b82f6"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh ref={octRef} position={[6.5, -2.2, -5.0]}>
        <octahedronGeometry args={[1.0, 0]} />
        <meshStandardMaterial
          color="#8b5cf6"
          wireframe
          transparent
          opacity={0.3}
          emissive="#8b5cf6"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh ref={torusRef} position={[5.6, 2.5, -6.5]}>
        <torusKnotGeometry args={[0.75, 0.22, 64, 10]} />
        <meshStandardMaterial
          color="#06b6d4"
          wireframe
          transparent
          opacity={0.2}
          emissive="#06b6d4"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

function CameraRig({ pointerRef, scrollRef, reducedMotion }) {
  const { camera } = useThree();

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const targetX = pointerRef.current.x * 0.65;
    const targetY = pointerRef.current.y * 0.45 - scrollRef.current * 0.0008;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, Math.min(delta * 2.2, 0.06));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, Math.min(delta * 2.2, 0.06));
    camera.lookAt(0, -scrollRef.current * 0.0004, 0);
  });

  return null;
}

function Scene({ pointerRef, scrollRef, isMobile, reducedMotion }) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[8, 6, 4]} intensity={1.8} color="#3b82f6" />
      <pointLight position={[-8, -5, 3]} intensity={1.6} color="#06b6d4" />
      <pointLight position={[0, 8, -5]} intensity={1.4} color="#8b5cf6" />

      <CameraRig pointerRef={pointerRef} scrollRef={scrollRef} reducedMotion={reducedMotion} />
      <InteractiveParticleField
        pointerRef={pointerRef}
        scrollRef={scrollRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
      <TechNetwork
        pointerRef={pointerRef}
        scrollRef={scrollRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
      {!isMobile && (
        <FloatingGeometries
          pointerRef={pointerRef}
          scrollRef={scrollRef}
          reducedMotion={reducedMotion}
        />
      )}
    </>
  );
}

export default function ThreeBackground() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handlePointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        pointerRef.current.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        pointerRef.current.y = -((e.touches[0].clientY / window.innerHeight) * 2 - 1);
      }
    };

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const gradientFallback = (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-navy-950">
      <div className="absolute -top-40 -left-40 w-[34rem] h-[34rem] rounded-full bg-blue-600/15 blur-[130px]" />
      <div className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] rounded-full bg-cyan-500/12 blur-[130px]" />
      <div className="absolute -bottom-40 left-1/3 w-[32rem] h-[32rem] rounded-full bg-purple-600/15 blur-[130px]" />
    </div>
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Animated Ambient Gradient Glow Layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-[#050919] to-navy-950" />
      <div className="absolute -top-44 -left-32 w-[30rem] h-[30rem] rounded-full bg-blue-600/15 blur-[120px] animate-pulse-slow" />
      <div className="absolute top-1/2 -right-32 w-[28rem] h-[28rem] rounded-full bg-cyan-500/12 blur-[120px] animate-pulse-slow" />
      <div className="absolute -bottom-44 left-1/3 w-[28rem] h-[28rem] rounded-full bg-purple-600/12 blur-[120px] animate-pulse-slow" />

      <WebGLErrorBoundary fallback={gradientFallback}>
        <Canvas
          camera={{ position: [0, 0, 8.5], fov: 55 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%' }}
        >
          <Scene
            pointerRef={pointerRef}
            scrollRef={scrollRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
