"use client";

import { Canvas, useFrame, useThree, type ThreeElements } from "@react-three/fiber";
import { Edges, Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { PIECES } from "@/components/Logo";

const ACCENT = "#e7ff00";
const LINE = "#6a6a6a"; // neutral grey for wireframes

// Centre of the official mark's bounding box in its 1080x1080 artboard.
const CX = 214.5 + 651.5 / 2;
const CY = 43.5 + 733.9 / 2;
const SCALE = 0.0055;

type Piece = {
  geometry: THREE.ExtrudeGeometry;
  accent: boolean;
  dir: THREE.Vector3; // direction the piece flies out along
};

function useLogoPieces(): Piece[] {
  return useMemo(() => {
    const loader = new SVGLoader();
    return PIECES.map((piece) => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path d="${piece.d}"/></svg>`;
      const shapes = loader.parse(svg).paths.flatMap((p) => SVGLoader.createShapes(p));
      const geometry = new THREE.ExtrudeGeometry(shapes, {
        depth: 70,
        bevelEnabled: true,
        bevelThickness: 10,
        bevelSize: 6,
        bevelSegments: 4,
        curveSegments: 18,
      });
      geometry.computeBoundingBox();
      const c = new THREE.Vector3();
      geometry.boundingBox!.getCenter(c);
      const dir = new THREE.Vector3(c.x - CX, -(c.y - CY), 0).normalize();
      dir.z = 0.6;
      return { geometry, accent: piece.tone === "accent", dir };
    });
  }, []);
}

// The four puzzle pieces of the NXTBRN brain: they fly in and lock together,
// then drift apart a little as the visitor scrolls, and the whole brain
// turns toward the pointer.
function LogoBrain({ reduced }: { reduced: boolean }) {
  const pieces = useLogoPieces();
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Group | null)[]>([]);
  const assemble = useRef(reduced ? 1 : 0);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    assemble.current = Math.min(1, assemble.current + delta * 0.55);
    const t = 1 - Math.pow(1 - assemble.current, 3);
    // 0 while the canvas is in view, rising to 1 as it scrolls off the top.
    const rect = state.gl.domElement.getBoundingClientRect();
    const scroll = THREE.MathUtils.clamp(-rect.top / (rect.height * 0.8), 0, 1);
    const spread = (1 - t) * 3.2 + scroll * 0.9;

    meshes.current.forEach((mesh, i) => {
      if (!mesh) return;
      const { dir } = pieces[i];
      const wobble = reduced ? 0 : Math.sin(state.clock.elapsedTime * 1.2 + i) * 0.025;
      mesh.position.set(dir.x * spread, dir.y * spread, dir.z * spread + wobble);
      mesh.rotation.z = (1 - t) * (i % 2 ? 1.2 : -1.2);
    });

    if (reduced) return;
    const targetY = pointer.x * 0.55 + Math.sin(state.clock.elapsedTime * 0.35) * 0.25;
    const targetX = -pointer.y * 0.35 + scroll * 0.5;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 3, delta);
  });

  return (
    <group ref={group}>
      {pieces.map((piece, i) => (
        <group key={i} ref={(m) => { meshes.current[i] = m; }}>
          <mesh
            geometry={piece.geometry}
            scale={[SCALE, -SCALE, SCALE]}
            position={[-CX * SCALE, CY * SCALE, -0.22]}
            castShadow
          >
            {piece.accent ? (
              <meshStandardMaterial
                color={ACCENT}
                emissive={ACCENT}
                emissiveIntensity={0}
                metalness={0.2}
                roughness={0.45}
              />
            ) : (
              <meshStandardMaterial color="#4a4a4a" metalness={0.45} roughness={0.32} />
            )}
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Neon wireframe devices orbiting the brain: what NXTBRN builds for.
function Phone(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <RoundedBox args={[0.62, 1.22, 0.07]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color="#111" metalness={0.6} roughness={0.3} transparent opacity={0.85} />
        <Edges color={LINE} threshold={20} />
      </RoundedBox>
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[0.5, 1.02]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.04} />
      </mesh>
      {[0.3, 0.12, -0.06].map((y, i) => (
        <mesh key={y} position={[-0.06 + i * 0.02, y, 0.045]}>
          <planeGeometry args={[0.3 - i * 0.05, 0.05]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function Watch(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.12, 48]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.25} />
        <Edges color={LINE} threshold={30} />
      </mesh>
      <mesh position={[0, 0, 0.065]}>
        <ringGeometry args={[0.28, 0.33, 48, 1, 0, Math.PI * 1.4]} />
        <meshBasicMaterial color="#9a9a9a" side={THREE.DoubleSide} />
      </mesh>
      {[0.62, -0.62].map((y) => (
        <mesh key={y} position={[0, y, -0.02]}>
          <boxGeometry args={[0.36, 0.5, 0.06]} />
          <meshStandardMaterial color="#222" roughness={0.8} />
          <Edges color={LINE} />
        </mesh>
      ))}
    </group>
  );
}

function Laptop(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh position={[0, -0.02, 0.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[1.3, 0.85, 0.04]} />
        <meshStandardMaterial color="#151515" metalness={0.7} roughness={0.3} />
        <Edges color={LINE} />
      </mesh>
      <group position={[0, 0.4, -0.12]} rotation={[-0.15, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.3, 0.85, 0.03]} />
          <meshStandardMaterial color="#151515" metalness={0.7} roughness={0.3} />
          <Edges color={LINE} />
        </mesh>
        {[0.25, 0.12, -0.01, -0.14].map((y, i) => (
          <mesh key={y} position={[-0.3 + (i % 2) * 0.1, y, 0.02]}>
            <planeGeometry args={[0.5 - (i % 3) * 0.1, 0.04]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// A loose constellation of nodes and links: the network every app lives on.
function Network({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const { points, lines } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 140; i++) {
      const r = 4.5 + rand() * 4;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      pts.push(new THREE.Vector3(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th) - 2));
    }
    const seg: number[] = [];
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        if (pts[i].distanceTo(pts[j]) < 1.6) seg.push(...pts[i].toArray(), ...pts[j].toArray());
    const pGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { points: pGeo, lines: lGeo };
  }, []);

  useFrame((_, delta) => {
    if (ref.current && !reduced) ref.current.rotation.y += delta * 0.03;
  });

  return (
    <group ref={ref}>
      <points geometry={points}>
        <pointsMaterial color="#8a8a8a" size={0.04} sizeAttenuation transparent opacity={0.7} />
      </points>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.05} />
      </lineSegments>
    </group>
  );
}

function Orbit({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current && !reduced) ref.current.rotation.y += delta * 0.12;
  });
  const float = reduced ? 0 : 1;
  return (
    <group ref={ref}>
      <Float speed={2 * float} rotationIntensity={0.6 * float} floatIntensity={0.8 * float}>
        <Phone position={[2.9, 0.9, 0.4]} rotation={[0.1, -0.5, 0.15]} />
      </Float>
      <Float speed={1.6 * float} rotationIntensity={0.8 * float} floatIntensity={1 * float}>
        <Watch position={[-2.8, -0.9, 0.8]} rotation={[0.2, 0.6, -0.2]} scale={0.95} />
      </Float>
      <Float speed={1.3 * float} rotationIntensity={0.4 * float} floatIntensity={0.6 * float}>
        <Laptop position={[-0.4, 1.4, -3.1]} rotation={[0.3, 0.5, 0]} scale={0.9} />
      </Float>
    </group>
  );
}

// Pulls the camera back on narrow, tall canvases so the brain always fits.
function ResponsiveCamera() {
  useFrame(({ camera, size }) => {
    const aspect = size.width / size.height;
    const z = aspect < 1.1 ? 7.6 * (1.1 / aspect) * 0.92 : 7.6;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, z, 0.2);
  });
  return null;
}

export default function HeroScene({ reduced = false }: { reduced?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} />
      <directionalLight position={[-5, -2, 3]} intensity={0.6} color="#9fb4ff" />
      <pointLight position={[0, 0, 3]} intensity={2} color="#ffffff" distance={8} />
      <directionalLight position={[0, 3, -5]} intensity={1.6} color="#ffffff" />
      <ResponsiveCamera />
      <LogoBrain reduced={reduced} />
      <Orbit reduced={reduced} />
      <Network reduced={reduced} />
    </Canvas>
  );
}
