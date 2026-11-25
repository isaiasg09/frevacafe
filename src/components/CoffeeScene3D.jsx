import { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

function CeramicCup() {
  const groupRef = useRef(null);
  const liquidRef = useRef(null);
  const beansRef = useRef(null);

  const cupGeometry = useMemo(() => {
    const profile = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.46, -0.58),
      new THREE.Vector2(0.56, -0.45),
      new THREE.Vector2(0.68, 0.34),
      new THREE.Vector2(0.7, 0.42),
      new THREE.Vector2(0.63, 0.43),
      new THREE.Vector2(0.57, 0.25),
      new THREE.Vector2(0.45, -0.42),
      new THREE.Vector2(0.0, -0.45),
    ];
    return new THREE.LatheGeometry(profile, 40);
  }, []);

  const saucerGeometry = useMemo(() => {
    const profile = [
      new THREE.Vector2(0.0, -0.66),
      new THREE.Vector2(0.58, -0.66),
      new THREE.Vector2(0.95, -0.57),
      new THREE.Vector2(1.02, -0.53),
      new THREE.Vector2(0.96, -0.51),
      new THREE.Vector2(0.56, -0.59),
      new THREE.Vector2(0.0, -0.59),
    ];
    return new THREE.LatheGeometry(profile, 40);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.24 + t * 0.14;
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.04;
    }
    if (liquidRef.current) {
      liquidRef.current.position.y = 0.26 + Math.sin(t * 1.6) * 0.012;
      liquidRef.current.rotation.z = Math.sin(t * 1.1) * 0.02;
    }
    if (beansRef.current) {
      beansRef.current.rotation.y = -t * 0.35;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.28, -0.4, 0.04]}>
      {/* Pires e Xícara em cerâmica off-white quente */}
      <mesh geometry={saucerGeometry}>
        <meshStandardMaterial color="#E8E4D9" roughness={0.38} metalness={0.04} />
      </mesh>
      <mesh geometry={cupGeometry}>
        <meshStandardMaterial color="#F9F7F2" roughness={0.34} metalness={0.05} />
      </mesh>

      {/* Alça da xícara */}
      <mesh position={[0.69, -0.02, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.24, 0.06, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#F9F7F2" roughness={0.36} metalness={0.05} />
      </mesh>

      {/* Espresso com crema terracota */}
      <mesh ref={liquidRef} position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.58, 36]} />
        <meshStandardMaterial color="#3A281C" roughness={0.18} metalness={0.12} />
      </mesh>
      <mesh position={[0, 0.265, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.57, 36]} />
        <meshStandardMaterial color="#A87F5F" roughness={0.5} metalness={0.02} />
      </mesh>

      {/* Grãos de café flutuantes */}
      <group ref={beansRef}>
        {[
          [1.08, 0.36, 0.32],
          [-1.02, 0.52, -0.22],
          [0.24, 0.78, -0.96],
        ].map(([x, y, z], index) => (
          <mesh
            key={index}
            position={[x, y, z]}
            rotation={[index * 0.7, index * 1.1, 0.4]}
            scale={[0.14, 0.1, 0.19]}
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color="#2C241B" roughness={0.45} metalness={0.08} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function CoffeeScene3D({ fallback = null }) {
  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div className="h-full w-full" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.75, 3.25], fov: 36 }}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <ambientLight intensity={1.15} color="#FFF8EE" />
          <directionalLight position={[3, 4, 3]} intensity={1.6} color="#FFE7CC" />
          <directionalLight position={[-3, 1.5, -2]} intensity={0.65} color="#D6B49E" />
          <CeramicCup />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
