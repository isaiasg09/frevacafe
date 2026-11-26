import { Component, useEffect, useMemo, useRef } from "react";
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
      return null;
    }
    return this.props.children;
  }
}

function createLeafGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.55);
  shape.bezierCurveTo(0.28, -0.32, 0.34, 0.18, 0, 0.58);
  shape.bezierCurveTo(-0.34, 0.18, -0.28, -0.32, 0, -0.55);
  return new THREE.ShapeGeometry(shape, 18);
}

const BOTANICAL_NODES = [
  // Margem direita superior -> Hero / Espaço
  { x: 3.45, baseY: 1.75, z: -0.6, scale: 0.72, rotZ: 0.42, color: "#748370", kind: "leaf", speed: 0.9 },
  { x: 3.95, baseY: 1.15, z: -1.1, scale: 0.52, rotZ: -0.35, color: "#9CAF97", kind: "leaf", speed: 1.1 },
  { x: 3.65, baseY: 0.55, z: -0.4, scale: 0.16, rotZ: 0.8, color: "#5C4634", kind: "bean", speed: 0.8 },
  // Margem esquerda média -> Menu / Experiência
  { x: -3.55, baseY: 0.25, z: -0.5, scale: 0.68, rotZ: -0.52, color: "#748370", kind: "leaf", speed: 1.0 },
  { x: -3.9, baseY: -0.55, z: -1.0, scale: 0.48, rotZ: 0.28, color: "#4A5946", kind: "leaf", speed: 0.85 },
  { x: -3.35, baseY: -1.15, z: -0.3, scale: 0.15, rotZ: -0.6, color: "#A87F5F", kind: "bean", speed: 1.15 },
  // Margem direita inferior -> Delivery / Localização
  { x: 3.6, baseY: -1.65, z: -0.8, scale: 0.65, rotZ: 0.32, color: "#748370", kind: "leaf", speed: 0.95 },
  { x: -3.7, baseY: -2.2, z: -0.7, scale: 0.58, rotZ: -0.22, color: "#9CAF97", kind: "leaf", speed: 1.05 },
];

function BotanicalField({ scrollProgressRef }) {
  const groupRef = useRef(null);
  const itemRefs = useRef([]);
  const smoothedScroll = useRef(0);

  const leafGeometry = useMemo(() => createLeafGeometry(), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const target = scrollProgressRef.current;
    smoothedScroll.current += (target - smoothedScroll.current) * Math.min(1, delta * 5.5);
    const s = smoothedScroll.current;

    if (groupRef.current) {
      // Deslocamento vertical contínuo sincronizado com o scroll inteiro da página
      groupRef.current.position.y = s * 3.1 - 0.8;
    }

    itemRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = BOTANICAL_NODES[idx];
      const phase = t * 0.45 * cfg.speed + idx * 1.3;
      mesh.rotation.y = Math.sin(phase) * 0.28 + s * Math.PI * 0.85 * (idx % 2 === 0 ? 1 : -1);
      mesh.rotation.x = Math.cos(phase * 0.8) * 0.18 + s * 0.45;
      mesh.position.y = cfg.baseY + Math.sin(phase) * 0.08;
    });
  });

  return (
    <group ref={groupRef}>
      {BOTANICAL_NODES.map((node, idx) =>
        node.kind === "leaf" ? (
          <mesh
            key={idx}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            geometry={leafGeometry}
            position={[node.x, node.baseY, node.z]}
            rotation={[0.2, 0.15, node.rotZ]}
            scale={node.scale}
          >
            <meshStandardMaterial
              color={node.color}
              roughness={0.55}
              metalness={0.04}
              transparent
              opacity={0.42}
              side={THREE.DoubleSide}
            />
          </mesh>
        ) : (
          <mesh
            key={idx}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            position={[node.x, node.baseY, node.z]}
            rotation={[0.5, 0.4, node.rotZ]}
            scale={[node.scale, node.scale * 0.72, node.scale * 1.35]}
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial
              color={node.color}
              roughness={0.45}
              metalness={0.08}
              transparent
              opacity={0.5}
            />
          </mesh>
        )
      )}
    </group>
  );
}

export default function BotanicalScrollScene3D() {
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <CanvasErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.8], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <ambientLight intensity={1.2} color="#FFFBF5" />
          <directionalLight position={[4, 5, 4]} intensity={1.1} color="#F7EFE4" />
          <directionalLight position={[-4, -2, 2]} intensity={0.55} color="#DCE3D9" />
          <BotanicalField scrollProgressRef={scrollProgressRef} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
