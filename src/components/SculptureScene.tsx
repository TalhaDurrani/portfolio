"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef } from "react";
import type { MutableRefObject, ReactNode } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
type Props = { progress: MutableRefObject<number>; onFailure: () => void };
class Boundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function Sculpture({ progress, onFailure }: Props) {
  const { gl, scene, invalidate, setDpr } = useThree();
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const frameCost = useRef(0);
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.14, -0.18);
    shape.quadraticCurveTo(-0.18, -0.18, -0.18, -0.14);
    shape.lineTo(-0.18, 0.14);
    shape.quadraticCurveTo(-0.18, 0.18, -0.14, 0.18);
    shape.lineTo(0.14, 0.18);
    shape.quadraticCurveTo(0.18, 0.18, 0.18, 0.14);
    shape.lineTo(0.18, -0.14);
    shape.quadraticCurveTo(0.18, -0.18, 0.14, -0.18);
    shape.closePath();
    const points = Array.from({ length: 33 }, (_, i) => {
      const t = (i / 32) * Math.PI * 2;
      return new THREE.Vector3(
        Math.cos(t) * 1.35,
        Math.sin(t) * 1.65,
        Math.sin(t * 2) * 0.42,
      );
    });
    const curve = new THREE.CatmullRomCurve3(points, true);
    return new THREE.ExtrudeGeometry(shape, {
      steps: 180,
      bevelEnabled: false,
      extrudePath: curve,
    });
  }, []);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04);
    scene.environment = env.texture;
    room.dispose();
    pmrem.dispose();
    const parent = gl.domElement.parentElement;
    const move = (e: PointerEvent) => {
      if (document.hidden) return;
      const rect = gl.domElement.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      target.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 0.12,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 0.12,
      };
      invalidate();
    };
    const update = () => {
      if (!document.hidden) invalidate();
    };
    const lost = (e: Event) => {
      e.preventDefault();
      onFailure();
    };
    parent?.addEventListener("pointermove", move);
    window.addEventListener("sculpture-progress", update);
    gl.domElement.addEventListener("webglcontextlost", lost);
    invalidate();
    return () => {
      parent?.removeEventListener("pointermove", move);
      window.removeEventListener("sculpture-progress", update);
      gl.domElement.removeEventListener("webglcontextlost", lost);
      scene.environment = null;
      env.dispose();
      geometry.dispose();
    };
  }, [gl, scene, invalidate, onFailure, geometry]);
  useFrame((_, delta) => {
    if (!group.current || document.hidden) return;
    group.current.rotation.set(
      0.15 + target.current.y,
      -0.45 + target.current.x + progress.current * 0.3,
      -0.52,
    );
    group.current.position.x = progress.current * 0.35;
    frameCost.current = delta > 0.035 ? frameCost.current + 1 : 0;
    if (frameCost.current > 45) setDpr(1);
  });
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={4} color="#b9f5ff" />
      <directionalLight position={[-4, -2, 3]} intensity={3} color="#aba4ff" />
      <group ref={group}>
        <mesh geometry={geometry}>
          <meshPhysicalMaterial
            color="#a9e9ed"
            transmission={0.97}
            thickness={0.7}
            roughness={0.09}
            ior={1.45}
            metalness={0.05}
            envMapIntensity={2.4}
          />
        </mesh>
        <mesh
          geometry={geometry}
          scale={[0.85, 0.85, 0.85]}
          position={[0.02, 0, -0.2]}
        >
          <meshStandardMaterial
            color="#b5c4d2"
            metalness={1}
            roughness={0.18}
          />
        </mesh>
      </group>
    </>
  );
}
export default function SculptureScene(props: Props) {
  return (
    <Boundary onFailure={props.onFailure}>
      <div className="scene" aria-hidden="true">
        <Canvas
          frameloop="demand"
          dpr={[
            1,
            typeof window !== "undefined" && window.innerWidth < 1024 ? 1 : 1.5,
          ]}
          camera={{ position: [0, 0, 5.7], fov: 42 }}
          gl={{ alpha: true, antialias: true }}
          fallback={null}
        >
          <Sculpture {...props} />
        </Canvas>
      </div>
    </Boundary>
  );
}
