"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export type WatchVariant = "pathranger" | "pacewars";

const STYLE: Record<WatchVariant, { strap: string; glow: string }> = {
  pathranger: { strap: "#3b4230", glow: "#f5a524" },
  pacewars: { strap: "#d7e600", glow: "#ff2a2a" },
};

// Draws a watch face on a canvas: a topo map with a route for PathRanger,
// the "YOUR TURN" baton screen for PaceWars.
function drawFace(variant: WatchVariant): HTMLCanvasElement {
  const size = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const mid = size / 2;
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, size, size);

  if (variant === "pathranger") {
    // contour lines
    for (let k = 0; k < 14; k++) {
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.05) {
        const r = 60 + k * 34 + Math.sin(a * 3 + k * 0.7) * 18 + Math.cos(a * 5 - k) * 10;
        const x = mid + 70 + Math.cos(a) * r;
        const y = mid - 40 + Math.sin(a) * r * 0.85;
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = k % 5 === 0 ? "rgba(214,140,60,0.95)" : "rgba(214,140,60,0.45)";
      ctx.lineWidth = k % 5 === 0 ? 5 : 2.5;
      ctx.stroke();
    }
    // UTM grid
    ctx.strokeStyle = "rgba(90,180,255,0.35)";
    ctx.lineWidth = 2;
    for (let g = 0; g < size; g += 128) {
      ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, g); ctx.lineTo(size, g); ctx.stroke();
    }
    // river
    ctx.strokeStyle = "rgba(60,150,255,0.9)";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(120, 760);
    ctx.bezierCurveTo(300, 700, 380, 860, 560, 820);
    ctx.bezierCurveTo(720, 790, 820, 900, 960, 860);
    ctx.stroke();
    // route
    ctx.strokeStyle = "#e7ff00";
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.setLineDash([2, 22]);
    ctx.beginPath();
    ctx.moveTo(200, 720);
    ctx.lineTo(330, 560);
    ctx.lineTo(420, 600);
    ctx.lineTo(540, 420);
    ctx.lineTo(700, 330);
    ctx.stroke();
    ctx.setLineDash([]);
    // position arrow
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(540, 380); ctx.lineTo(570, 460); ctx.lineTo(540, 440); ctx.lineTo(510, 460);
    ctx.closePath(); ctx.fill();
    // labels
    ctx.fillStyle = "rgba(0,0,0,0.65)";
    ctx.fillRect(250, 150, 524, 90);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 54px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("1:25 000", mid, 215);
    ctx.fillStyle = "rgba(0,0,0,0.65)";
    ctx.fillRect(220, 880, 584, 70);
    ctx.fillStyle = "#e7ff00";
    ctx.font = "bold 40px monospace";
    ctx.fillText("47N RD 22732 60384", mid, 930);
  } else {
    const grd = ctx.createRadialGradient(mid, mid, 50, mid, mid, mid);
    grd.addColorStop(0, "#ff2a2a");
    grd.addColorStop(1, "#b30000");
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.arc(mid, mid, mid, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(mid, mid, mid - 70, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "bold 50px sans-serif";
    ctx.fillText("TAUFAN  ·  LEG 2/4", mid, 300);
    ctx.font = "900 170px sans-serif";
    ctx.fillText("YOUR", mid, 500);
    ctx.fillText("TURN", mid, 670);
    ctx.font = "bold 80px sans-serif";
    ctx.fillText("›››", mid, 790);
    ctx.font = "40px sans-serif";
    ctx.fillText("Just run: the timer starts by itself", mid, 870);
  }
  return c;
}

function Watch({ variant, reduced }: { variant: WatchVariant; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const style = STYLE[variant];
  const face = useMemo(() => {
    const t = new THREE.CanvasTexture(drawFace(variant));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [variant]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g || reduced) return;
    const ty = pointer.x * 0.6 + Math.sin(state.clock.elapsedTime * 0.5) * 0.35;
    const tx = -pointer.y * 0.4 + 0.05;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ty, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 3, delta);
  });

  return (
    <group ref={group} rotation={[0.05, -0.35, 0]}>
      {/* straps */}
      {[1, -1].map((s) => (
        <group key={s}>
          <RoundedBox args={[1.25, 1.4, 0.18]} radius={0.08} position={[0, s * 1.85, -0.18]}>
            <meshStandardMaterial color={style.strap} roughness={0.75} />
          </RoundedBox>
          {[0, 1, 2].map((k) => (
            <mesh key={k} position={[0, s * (1.45 + k * 0.32), -0.08]}>
              <boxGeometry args={[0.9, 0.05, 0.02]} />
              <meshStandardMaterial color="#000" transparent opacity={0.25} />
            </mesh>
          ))}
        </group>
      ))}
      {/* case */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.45, 1.5, 0.42, 96]} />
        <meshStandardMaterial color="#2a2c2f" metalness={0.85} roughness={0.28} />
      </mesh>
      {/* bezel */}
      <mesh position={[0, 0, 0.22]}>
        <torusGeometry args={[1.36, 0.1, 24, 120]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* glow ring */}
      <mesh position={[0, 0, 0.225]}>
        <ringGeometry args={[1.22, 1.27, 120]} />
        <meshBasicMaterial color={style.glow} toneMapped={false} />
      </mesh>
      {/* screen */}
      <mesh position={[0, 0, 0.23]}>
        <circleGeometry args={[1.22, 96]} />
        <meshBasicMaterial map={face} toneMapped={false} />
      </mesh>
      {/* glass */}
      <mesh position={[0, 0, 0.26]}>
        <circleGeometry args={[1.26, 96]} />
        <meshPhysicalMaterial transparent opacity={0.12} roughness={0} metalness={0} clearcoat={1} />
      </mesh>
      {/* buttons */}
      {[
        [1.5, 0.55],
        [1.5, -0.55],
        [-1.5, 0.6],
        [-1.5, 0],
        [-1.5, -0.6],
      ].map(([x, y]) => (
        <mesh key={`${x}${y}`} position={[x, y, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.09, 0.18, 24]} />
          <meshStandardMaterial color="#3a3d40" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

export default function WatchScene({
  variant,
  reduced = false,
}: {
  variant: WatchVariant;
  reduced?: boolean;
}) {
  const f = reduced ? 0 : 1;
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 9], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} />
      <directionalLight position={[-4, -1, 2]} intensity={0.8} color="#a8c0ff" />
      <pointLight position={[0, 0, 2.5]} intensity={1.5} color="#ffffff" distance={6} />
      <Float speed={1.8 * f} rotationIntensity={0.3 * f} floatIntensity={0.7 * f}>
        <Watch variant={variant} reduced={reduced} />
      </Float>
    </Canvas>
  );
}
