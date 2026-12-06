"use client";

/**
 * Hero 3D scene: a refractive glass "W" monogram floating in front of a wall
 * of light. Light bars behind the glass bend and split through it, which is
 * what produces the liquid-glass look. Loaded lazily (see HeroVisual).
 */
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";

/* ---------- procedural "wall of light" texture (no image files needed) ---------- */
function useBackdropTexture() {
  return useMemo(() => {
    const W = 1024, H = 640;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const g = c.getContext("2d")!;

    g.fillStyle = "#04070c";
    g.fillRect(0, 0, W, H);

    // faint technical grid
    g.strokeStyle = "rgba(255,255,255,.07)";
    g.lineWidth = 1;
    for (let x = 0; x <= W; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y <= H; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }

    // subtle vertical bars (mostly white/neutral with restrained logo orange & blue)
    const bars: [number, number, string][] = [
      [150, 22, "232,108,28"], [265, 8, "255,255,255"], [372, 40, "56,116,168"],
      [470, 10, "255,255,255"], [560, 26, "16,54,88"], [655, 8, "255,255,255"],
      [745, 46, "232,108,28"], [850, 14, "255,255,255"], [940, 28, "56,116,168"],
    ];
    for (const [x, w, rgb] of bars) {
      const grad = g.createLinearGradient(x - w * 2.4, 0, x + w * 2.4, 0);
      grad.addColorStop(0, `rgba(${rgb},0)`);
      grad.addColorStop(0.5, `rgba(${rgb},.42)`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.fillRect(x - w * 2.4, 0, w * 4.8, H);
      g.fillStyle = "rgba(255,255,255,.55)";
      g.fillRect(x - w * 0.12, 0, w * 0.24, H);
    }

    // fade the whole wall into transparency (elliptical falloff) so it melts into the page
    g.globalCompositeOperation = "destination-in";
    g.save();
    g.translate(W / 2, H / 2);
    g.scale(W / H, 1); // turn the circle into an ellipse matching the plane's aspect
    const mask = g.createRadialGradient(0, 0, 0, 0, 0, H / 2);
    mask.addColorStop(0, "rgba(0,0,0,1)");
    mask.addColorStop(0.45, "rgba(0,0,0,.8)");
    mask.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = mask;
    g.fillRect(-W, -H, W * 2, H * 2);
    g.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, []);
}

/* ---------- the glass W ---------- */
function GlassW({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const { viewport } = useThree();

  // One continuous tube following a W path; Catmull-Rom rounds the corners.
  const tube = useMemo(() => {
    const pts = [
      [-2.4, 1.2], [-1.2, -1.2], [0, 0.6], [1.2, -1.2], [2.4, 1.2],
    ].map(([x, y]) => new THREE.Vector3(x, y, 0));
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    return new THREE.TubeGeometry(curve, 240, 0.36, 56, false);
  }, []);

  // Scale to the available width (phones are narrow)
  const fit = Math.min(0.86, viewport.width / 6.6);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const { x, y } = state.pointer; // –1…1, stays 0 on touch → idle sway only
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, x * 0.5 + Math.sin(t * 0.45) * 0.22, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -y * 0.28 + Math.sin(t * 0.33) * 0.07, 3, dt);
    g.position.y = Math.sin(t * 0.7) * 0.1;
  });

  const material = (
    <MeshTransmissionMaterial
      transmission={1}
      thickness={1.1}
      roughness={0.04}
      ior={1.3}
      chromaticAberration={mobile ? 0.08 : 0.16}
      anisotropicBlur={0.15}
      distortion={0.35}
      distortionScale={0.35}
      temporalDistortion={0.08}
      samples={mobile ? 4 : 8}
      resolution={mobile ? 384 : 768}
      backside={!mobile}
      backsideThickness={0.6}
      color="#eafffb"
      attenuationColor="#b8fff0"
      attenuationDistance={4}
    />
  );

  return (
    <group ref={group} scale={fit}>
      <mesh geometry={tube}>{material}</mesh>
      {/* rounded end caps */}
      <mesh position={[-2.4, 1.2, 0]}><sphereGeometry args={[0.36, 48, 48]} />{material}</mesh>
      <mesh position={[2.4, 1.2, 0]}><sphereGeometry args={[0.36, 48, 48]} />{material}</mesh>
    </group>
  );
}

function Wall() {
  const map = useBackdropTexture();
  const { viewport } = useThree();
  // Size the wall to the canvas (at its depth) so its faded edge lands exactly on the canvas edge –
  // that way no hard rectangle is ever visible, on any screen size.
  const s = (viewport.width * 1.25) / 11;
  return (
    <mesh position={[0, 0, -2.6]} scale={[s, s, 1]}>
      <planeGeometry args={[11, 6.9]} />
      <meshBasicMaterial map={map} transparent toneMapped={false} />
    </mesh>
  );
}

export default function HeroScene({ active, mobile, onReady }: { active: boolean; mobile: boolean; onReady: () => void }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 9], fov: 32 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      onCreated={() => requestAnimationFrame(() => requestAnimationFrame(onReady))}
      style={{ background: "transparent" }}
    >
      {/* studio lighting built from emissive panels – gives the glass crisp reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={6} color="#ffffff" position={[-5, 3, 3]} scale={[7, 2, 1]} />
        <Lightformer form="rect" intensity={3.2} color="#e86c1c" position={[5, -1, 3]} scale={[2, 7, 1]} />
        <Lightformer form="rect" intensity={2.6} color="#103658" position={[0, -4, 2]} scale={[8, 1.5, 1]} />
        <Lightformer form="ring" intensity={2.4} color="#3874a8" position={[0, 4, -4]} scale={4} />
      </Environment>
      <Wall />
      <GlassW mobile={mobile} />
    </Canvas>
  );
}
