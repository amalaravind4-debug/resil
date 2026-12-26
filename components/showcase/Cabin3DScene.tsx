"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

interface Cabin3DSceneProps {
  progress: MotionValue<number>;
  manualYawOffsetRef: React.MutableRefObject<number>;
  manualExplodeOverrideRef: React.MutableRefObject<number | null>;
  wakeRef?: React.MutableRefObject<(() => void) | null>;
  reducedMotion: boolean;
  onUnavailable?: () => void;
}

const INTRO_DURATION_MS = 520;
const INTRO_TURNS = 2; // Exact integer turns so Frame 0 matches t = 0 cleanly (no 180° pop)

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function createMeshBackTexture(): THREE.CanvasTexture {
  const size = 48;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = "rgba(22, 22, 24, 0.92)";
    for (let y = 0; y < size; y += 8) {
      ctx.fillRect(0, y, size, 3);
    }
    for (let x = 0; x < size; x += 6) {
      ctx.fillRect(x, 0, 2, size);
    }
    ctx.fillStyle = "rgba(44, 44, 48, 0.42)";
    for (let y = 4; y < size; y += 8) {
      ctx.fillRect(0, y, size, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  // Scale repeat proportionally from 256×256 -> 48×48 so weave density matches
  tex.repeat.set(3 * (256 / size), 4 * (256 / size));
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Synchronous procedural walnut veneer CanvasTexture (<2ms CPU, 0 network requests).
 * Guarantees warm wood grain from the VERY FIRST rendered frame — never flashes black.
 */
function createWalnutCanvasTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Rich warm walnut base
    const base = ctx.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0, "#7b5636");
    base.addColorStop(0.28, "#8e6440");
    base.addColorStop(0.55, "#7c5534");
    base.addColorStop(0.82, "#8c613c");
    base.addColorStop(1, "#745030");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Subtle organic vertical grain fibers + soft cathedral waves
    for (let x = 0; x < w; x++) {
      const wave =
        Math.sin(x * 0.17) * 0.5 +
        Math.sin(x * 0.46 + 1.4) * 0.3 +
        Math.sin(x * 1.14 + 0.7) * 0.2;
      const alpha = 0.045 + Math.abs(wave) * 0.09;
      ctx.fillStyle = wave > 0 ? `rgba(48, 28, 12, ${alpha.toFixed(3)})` : `rgba(176, 130, 86, ${(alpha * 0.85).toFixed(3)})`;
      ctx.fillRect(x, 0, 1, h);
    }

    // Gentle cathedral arch streaks for real veneer character
    ctx.lineWidth = 1.0;
    for (let i = 0; i < 18; i++) {
      const cx = (i * 19) % w;
      const cy = 45 + ((i * 41) % 170);
      const rx = 9 + (i % 5) * 5;
      const ry = 60 + (i % 4) * 22;
      ctx.strokeStyle = i % 2 === 0 ? "rgba(42, 24, 10, 0.14)" : "rgba(182, 136, 92, 0.1)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Fine vertical pores
    ctx.fillStyle = "rgba(38, 20, 8, 0.12)";
    for (let i = 0; i < 120; i++) {
      const px = (i * 53) % w;
      const py = (i * 97) % h;
      const ph = 4 + (i % 7);
      ctx.fillRect(px, py, 1, ph);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.MirroredRepeatWrapping;
  tex.wrapT = THREE.MirroredRepeatWrapping;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, "rgba(31, 27, 22, 0.24)");
    grad.addColorStop(0.5, "rgba(31, 27, 22, 0.11)");
    grad.addColorStop(1, "rgba(31, 27, 22, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/** Generates a zero-cost warm 4000K radial light glow card behind the LED strip */
function createWarmGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size * 0.14, 2, size / 2, size * 0.34, size * 0.56);
    grad.addColorStop(0, "rgba(255, 226, 168, 0.72)");
    grad.addColorStop(0.32, "rgba(255, 204, 132, 0.34)");
    grad.addColorStop(0.7, "rgba(255, 190, 110, 0.08)");
    grad.addColorStop(1, "rgba(255, 190, 110, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createWoodRoughnessTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#a2a2a2";
    ctx.fillRect(0, 0, 256, 1);
    for (let x = 0; x < 256; x += 2) {
      const wave = Math.sin(x * 0.19) * 14 + Math.sin(x * 0.05) * 10;
      const v = Math.round(148 + wave + (Math.random() - 0.5) * 10);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, 0, 2, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/** Builds a rounded-top curved acoustic side wing with normalized UVs so wood grain stays crisp */
function createWingGeometry(depth: number, height: number, thickness: number): THREE.ExtrudeGeometry {
  const halfD = depth / 2;
  const rFront = 0.16;
  const rBack = 0.04;
  const shape = new THREE.Shape();
  shape.moveTo(-halfD, 0);
  shape.lineTo(halfD, 0);
  shape.lineTo(halfD, height - rFront);
  shape.quadraticCurveTo(halfD, height, halfD - rFront, height);
  shape.lineTo(-halfD + rBack, height);
  shape.quadraticCurveTo(-halfD, height, -halfD, height - rBack);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.0025,
    bevelSize: 0.0025,
    bevelSegments: 1,
    curveSegments: 14,
  });

  // Normalize ExtrudeGeometry meter-based UVs into [0..1] vertical walnut grain orientation
  const uv = geo.attributes.uv;
  if (uv) {
    for (let i = 0; i < uv.count; i++) {
      const u = (uv.getX(i) + halfD) / depth;
      const v = uv.getY(i) / height;
      uv.setXY(i, u, v);
    }
    uv.needsUpdate = true;
  }

  geo.rotateY(-Math.PI / 2);
  geo.translate(thickness / 2, 0, 0);
  return geo;
}

/**
 * Demand-driven, hardened 3D model of the Resilience Reading Room walnut cabin.
 * - Initial mount launches directly into a smooth 0.52s 2-turn intro spin
 *   (no PointLight shader stall, no PMREM stall, no black texture flash)
 * - IntersectionObserver + visibilitychange pause rendering completely off-screen
 * - Only redraws when dirty (intro, scroll, drag, resize, texture swap) -> 0% idle GPU
 */
export default function Cabin3DScene({
  progress,
  manualYawOffsetRef,
  manualExplodeOverrideRef,
  wakeRef,
  reducedMotion,
  onUnavailable,
}: Cabin3DSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef(true);
  const reducedRef = useRef(reducedMotion);
  const unavailableCbRef = useRef(onUnavailable);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);
  useEffect(() => {
    unavailableCbRef.current = onUnavailable;
  }, [onUnavailable]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "default",
      });
    } catch {
      unavailableCbRef.current?.();
      return;
    }

    let cancelled = false;
    const isNarrow = window.innerWidth < 1024;
    desktopRef.current = !isNarrow;
    const desktopInit = !isNarrow;
    renderer.setClearColor(0xeae8e3, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    // Zero per-frame shadow-map pass: uses baked radial contact shadow decal (3x faster!)
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];
    const scene = new THREE.Scene();

    const getDesktopCameraZ = (vw: number) =>
      vw < 1180 ? 5.55 : vw < 1380 ? 5.0 : 4.55;

    const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 30);
    camera.position.set(
      0,
      1.18,
      desktopInit ? getDesktopCameraZ(window.innerWidth) : 4.65
    );
    camera.lookAt(0, 0.96, 0);

    // ─── Lightweight 4-Light Architectural Studio Rig (0ms shadow pass, 0ms PMREM!) ───
    scene.add(new THREE.HemisphereLight(0xfffcf7, 0xcabfaf, 1.38));

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.72);
    keyLight.position.set(-1.6, 6.2, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf6f1e8, 1.05);
    rimLight.position.set(2.8, 3.2, -3.2);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xf4eee4, 0.72);
    fillLight.position.set(2.6, 2.0, 3.0);
    scene.add(fillLight);

    // Zero-cost baked soft contact shadow under the cabin (squashes dynamically with turntable)
    const contactShadowTex = createContactShadowTexture();
    const shadowFloorGeo = new THREE.PlaneGeometry(1.9, 1.55);
    shadowFloorGeo.rotateX(-Math.PI / 2);
    const shadowFloorMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.92,
    });
    const shadowFloor = new THREE.Mesh(shadowFloorGeo, shadowFloorMat);
    shadowFloor.position.set(0, 0.002, 0.14);
    scene.add(shadowFloor);
    disposables.push(contactShadowTex, shadowFloorGeo, shadowFloorMat);

    // ─── Demand-loop wake helper ───
    let wakeLoop: () => void = () => {};

    // ─── Instant Synchronous Materials (0ms network wait — NEVER renders black) ───
    const walnutTex = createWalnutCanvasTexture();
    const roughTex = createWoodRoughnessTexture();
    const meshTex = createMeshBackTexture();
    disposables.push(walnutTex, roughTex, meshTex);

    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnutTex,
      roughnessMap: roughTex,
      color: new THREE.Color(0xdfb88e),
      roughness: 0.64,
      metalness: 0.04,
    });
    const walnutDarkMat = new THREE.MeshStandardMaterial({
      map: walnutTex,
      roughnessMap: roughTex,
      color: new THREE.Color(0xa67f58),
      roughness: 0.72,
      metalness: 0.03,
    });
    const walnutInteriorMat = new THREE.MeshStandardMaterial({
      map: walnutTex,
      roughnessMap: roughTex,
      color: new THREE.Color(0xebc89e),
      roughness: 0.62,
      metalness: 0.03,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xd0d2d4,
      roughness: 0.3,
      metalness: 0.75,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e4e6,
      roughness: 0.2,
      metalness: 0.85,
    });

    // Defer photo fetch until AFTER the 0.52s intro spin finishes; dispose superseded procedural map
    let photoLoadStarted = false;
    let proceduralDisposed = false;
    const startPhotoUpgrade = () => {
      if (cancelled || photoLoadStarted) return;
      photoLoadStarted = true;
      const loader = new THREE.TextureLoader();
      loader.load(
        "/showcase/walnut-grain.jpg",
        (photoTex) => {
          if (cancelled) {
            photoTex.dispose();
            return;
          }
          photoTex.colorSpace = THREE.SRGBColorSpace;
          photoTex.wrapS = THREE.MirroredRepeatWrapping;
          photoTex.wrapT = THREE.MirroredRepeatWrapping;
          photoTex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
          walnutMat.map = photoTex;
          walnutDarkMat.map = photoTex;
          walnutInteriorMat.map = photoTex;
          disposables.push(photoTex);
          if (!proceduralDisposed) {
            proceduralDisposed = true;
            walnutTex.dispose();
          }
          wakeLoop();
        },
        undefined,
        () => {}
      );
    };
    const chairBlackMat = new THREE.MeshStandardMaterial({
      color: 0x1d1d20,
      roughness: 0.56,
      metalness: 0.08,
    });
    const chairFabricMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.86,
      metalness: 0.02,
    });
    const meshBackMat = new THREE.MeshStandardMaterial({
      map: meshTex,
      transparent: true,
      opacity: 0.92,
      roughness: 0.78,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    const ledMat = new THREE.MeshBasicMaterial({
      color: 0xffeacc,
    });
    const paperMat = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.9 });
    const socketMat = new THREE.MeshStandardMaterial({
      color: 0x262523,
      roughness: 0.45,
      metalness: 0.1,
    });
    disposables.push(
      walnutMat,
      walnutDarkMat,
      walnutInteriorMat,
      metalMat,
      chromeMat,
      chairBlackMat,
      chairFabricMat,
      meshBackMat,
      ledMat,
      paperMat,
      socketMat
    );

    const makeBox = (
      w: number,
      h: number,
      d: number,
      mat: THREE.Material,
      castShadow = true,
      receiveShadow = true
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = receiveShadow;
      return mesh;
    };

    const root = new THREE.Group();
    scene.add(root);

    // ─── 1. Rounded-top curved acoustic side wings ───
    const W = 0.88;
    const wingThick = 0.028;
    const wingDepth = 0.62;
    const wingHeight = 1.88;
    const wingGeo = createWingGeometry(wingDepth, wingHeight, wingThick);
    disposables.push(wingGeo);

    const leftWing = new THREE.Mesh(wingGeo, walnutMat);
    leftWing.position.set(-W / 2 - wingThick / 2, 0, 0);
    leftWing.castShadow = true;
    leftWing.receiveShadow = true;
    root.add(leftWing);

    const rightWing = new THREE.Mesh(wingGeo, walnutMat);
    rightWing.position.set(W / 2 + wingThick / 2, 0, 0);
    rightWing.castShadow = true;
    rightWing.receiveShadow = true;
    root.add(rightWing);

    // ─── 2. Solid rear back panel grounded cleanly to floor + joinery rails + wall socket ───
    const backGroup = new THREE.Group();
    const backPanel = makeBox(W, 1.8, 0.024, walnutInteriorMat);
    backPanel.position.set(0, 0.9, -wingDepth / 2 + 0.024);
    backGroup.add(backPanel);

    const rearBandTop = makeBox(W + 0.004, 0.01, 0.006, walnutDarkMat, false, false);
    rearBandTop.position.set(0, 1.32, -wingDepth / 2 + 0.009);
    const rearBandMid = makeBox(W + 0.004, 0.01, 0.006, walnutDarkMat, false, false);
    rearBandMid.position.set(0, 0.74, -wingDepth / 2 + 0.009);
    const rearVerticalCenter = makeBox(0.008, 1.8, 0.004, walnutDarkMat, false, false);
    rearVerticalCenter.position.set(0, 0.9, -wingDepth / 2 + 0.011);
    const outletPlate = makeBox(0.11, 0.056, 0.014, socketMat, false, false);
    outletPlate.position.set(-0.22, 0.84, -wingDepth / 2 + 0.04);
    backGroup.add(rearBandTop, rearBandMid, rearVerticalCenter, outletPlate);
    root.add(backGroup);

    // ─── 3. Desk slab, cable grommet, open blank notebook & pen ───
    const deskGroup = new THREE.Group();
    const deskSlab = makeBox(W, 0.028, 0.52, walnutMat);
    deskSlab.position.set(0, 0.74, -0.02);
    deskGroup.add(deskSlab);

    const grommetGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.006, 20);
    disposables.push(grommetGeo);
    const grommet = new THREE.Mesh(grommetGeo, chairBlackMat);
    grommet.position.set(0.29, 0.756, -0.14);
    deskGroup.add(grommet);

    const nbCover = makeBox(0.22, 0.006, 0.16, walnutDarkMat, false, false);
    nbCover.position.set(-0.08, 0.757, 0.01);
    nbCover.rotation.y = 0.08;
    const nbPages = makeBox(0.208, 0.014, 0.148, paperMat, false, false);
    nbPages.position.set(-0.08, 0.766, 0.01);
    nbPages.rotation.y = 0.08;
    const penGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.13, 8);
    penGeo.rotateZ(Math.PI / 2);
    disposables.push(penGeo);
    const pen = new THREE.Mesh(penGeo, chairBlackMat);
    pen.position.set(0.09, 0.758, 0.04);
    pen.rotation.y = -0.35;
    deskGroup.add(nbCover, nbPages, pen);
    root.add(deskGroup);

    // ─── 4. Book ledge ───
    const bookLedge = makeBox(W, 0.022, 0.18, walnutMat);
    bookLedge.position.set(0, 1.12, -wingDepth / 2 + 0.12);
    root.add(bookLedge);

    // ─── 5. Hollow overhead double-door storage cabinet ───
    const cabGroup = new THREE.Group();
    const cabBaseY = 1.32;
    const cabH = 0.48;
    const cabD = 0.34;
    const cabCenterZ = -wingDepth / 2 + 0.036 + cabD / 2;
    const cabT = 0.022;

    const cabTop = makeBox(W, cabT, cabD, walnutDarkMat);
    cabTop.position.set(0, cabBaseY + cabH - cabT / 2, cabCenterZ);
    const cabBot = makeBox(W, cabT, cabD, walnutDarkMat);
    cabBot.position.set(0, cabBaseY + cabT / 2, cabCenterZ);
    const cabLeft = makeBox(cabT, cabH, cabD, walnutDarkMat);
    cabLeft.position.set(-W / 2 + cabT / 2, cabBaseY + cabH / 2, cabCenterZ);
    const cabRight = makeBox(cabT, cabH, cabD, walnutDarkMat);
    cabRight.position.set(W / 2 - cabT / 2, cabBaseY + cabH / 2, cabCenterZ);
    const cabBack = makeBox(W, cabH, cabT, walnutInteriorMat);
    cabBack.position.set(0, cabBaseY + cabH / 2, cabCenterZ - cabD / 2 + cabT / 2);
    const cabShelf = makeBox(W - cabT * 2, 0.018, cabD - 0.05, walnutInteriorMat, false, false);
    cabShelf.position.set(0, cabBaseY + cabH * 0.48, cabCenterZ - 0.015);
    cabGroup.add(cabTop, cabBot, cabLeft, cabRight, cabBack, cabShelf);

    const ledStrip = makeBox(W - 0.12, 0.012, 0.028, ledMat, false, false);
    ledStrip.position.set(0, cabBaseY - 0.004, cabCenterZ - 0.04);
    cabGroup.add(ledStrip);

    // Zero-shader-cost warm 4000K light wash replacing expensive per-fragment PointLight
    const glowTex = createWarmGlowTexture();
    const glowGeo = new THREE.PlaneGeometry(W - 0.02, 0.52);
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    });
    const glowPlane = new THREE.Mesh(glowGeo, glowMat);
    glowPlane.position.set(0, cabBaseY - 0.25, -wingDepth / 2 + 0.042);
    disposables.push(glowTex, glowGeo, glowMat);
    backGroup.add(glowPlane);

    const doorW = (W - 0.012) / 2;
    const doorH = cabH - 0.008;
    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-W / 2 + 0.004, cabBaseY + cabH / 2, cabCenterZ + cabD / 2 + 0.011);
    const leftDoorMesh = makeBox(doorW, doorH, 0.02, walnutMat);
    leftDoorMesh.position.set(doorW / 2, 0, 0);
    const lockPlate = makeBox(0.018, 0.036, 0.008, metalMat, false, false);
    lockPlate.position.set(doorW - 0.036, -0.05, 0.013);
    leftDoorPivot.add(leftDoorMesh, lockPlate);

    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(W / 2 - 0.004, cabBaseY + cabH / 2, cabCenterZ + cabD / 2 + 0.011);
    const rightDoorMesh = makeBox(doorW, doorH, 0.02, walnutMat);
    rightDoorMesh.position.set(-doorW / 2, 0, 0);
    const latchBase = makeBox(0.034, 0.028, 0.014, metalMat, false, false);
    latchBase.position.set(-doorW + 0.022, -0.05, 0.015);
    rightDoorPivot.add(rightDoorMesh, latchBase);
    cabGroup.add(leftDoorPivot, rightDoorPivot);
    root.add(cabGroup);

    // ─── 6. Mounting screws along joinery axes ───
    const screwGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.044, 6);
    screwGeo.rotateZ(Math.PI / 2);
    const headGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.006, 6);
    headGeo.rotateZ(Math.PI / 2);
    disposables.push(screwGeo, headGeo);

    const screwSpecs: Array<{
      base: [number, number, number];
      delta: [number, number, number];
    }> = [
      { base: [-0.46, 1.72, 0.02], delta: [-0.34, 0.24, 0.1] },
      { base: [-0.46, 1.38, 0.02], delta: [-0.32, 0.12, 0.12] },
      { base: [0.46, 1.72, 0.02], delta: [0.34, 0.24, 0.1] },
      { base: [0.46, 1.38, 0.02], delta: [0.32, 0.12, 0.12] },
      { base: [-0.46, 0.74, 0.08], delta: [-0.38, -0.04, 0.12] },
      { base: [0.46, 0.74, 0.08], delta: [0.38, -0.04, 0.12] },
      { base: [-0.46, 1.12, -0.18], delta: [-0.3, 0.04, 0.06] },
      { base: [0.46, 1.12, -0.18], delta: [0.3, 0.04, 0.06] },
      { base: [-0.14, 0.42, 0.24], delta: [-0.22, -0.12, 0.16] },
      { base: [0.14, 0.42, 0.24], delta: [0.22, -0.12, 0.16] },
    ];
    const screws: THREE.Group[] = screwSpecs.map(({ base }) => {
      const sg = new THREE.Group();
      const shaft = new THREE.Mesh(screwGeo, metalMat);
      const head = new THREE.Mesh(headGeo, metalMat);
      head.position.x = 0.022;
      sg.add(shaft, head);
      sg.position.set(...base);
      sg.visible = false;
      root.add(sg);
      return sg;
    });

    // ─── 7. Ergonomic Black Mesh Spine-Support Chair (no headrest) ───
    const chairGroup = new THREE.Group();
    chairGroup.position.set(0, 0, 0.24);
    root.add(chairGroup);

    const chairBaseGroup = new THREE.Group();
    const hubGeo = new THREE.CylinderGeometry(0.036, 0.044, 0.085, 14);
    disposables.push(hubGeo);
    const hub = new THREE.Mesh(hubGeo, chairBlackMat);
    hub.position.y = 0.092;
    hub.castShadow = true;
    chairBaseGroup.add(hub);

    const legGeo = new THREE.BoxGeometry(0.032, 0.026, 0.29);
    const wheelGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.038, 12);
    wheelGeo.rotateZ(Math.PI / 2);
    const pinGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.04, 8);
    disposables.push(legGeo, wheelGeo, pinGeo);

    for (let i = 0; i < 5; i++) {
      const spokePivot = new THREE.Group();
      spokePivot.rotation.y = (i / 5) * Math.PI * 2 + 0.3;
      const leg = new THREE.Mesh(legGeo, chairBlackMat);
      leg.position.set(0, 0.082, 0.145);
      leg.rotation.x = 0.11;
      leg.castShadow = true;
      const wheel = new THREE.Mesh(wheelGeo, chairBlackMat);
      wheel.position.set(0, 0.026, 0.275);
      wheel.castShadow = true;
      const pin = new THREE.Mesh(pinGeo, metalMat);
      pin.position.set(0, 0.052, 0.275);
      spokePivot.add(leg, wheel, pin);
      chairBaseGroup.add(spokePivot);
    }
    chairGroup.add(chairBaseGroup);

    const liftGroup = new THREE.Group();
    const liftOuterGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.16, 12);
    const liftChromeGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.19, 12);
    disposables.push(liftOuterGeo, liftChromeGeo);
    const liftOuter = new THREE.Mesh(liftOuterGeo, chairBlackMat);
    const liftChrome = new THREE.Mesh(liftChromeGeo, chromeMat);
    liftOuter.position.y = 0.18;
    liftChrome.position.y = 0.32;
    liftGroup.add(liftOuter, liftChrome);
    chairGroup.add(liftGroup);

    const seatGroup = new THREE.Group();
    seatGroup.position.set(0, 0.44, 0);
    const mech = makeBox(0.18, 0.042, 0.18, chairBlackMat);
    mech.position.set(0, -0.045, 0);
    const leverGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.16, 8);
    disposables.push(leverGeo);
    const lever = new THREE.Mesh(leverGeo, chairBlackMat);
    lever.rotation.z = Math.PI / 2;
    lever.position.set(-0.15, -0.048, 0.02);

    const seatShape = new THREE.Shape();
    seatShape.moveTo(-0.22, -0.18);
    seatShape.quadraticCurveTo(0, -0.22, 0.22, -0.18);
    seatShape.quadraticCurveTo(0.24, 0, 0.22, 0.19);
    seatShape.quadraticCurveTo(0, 0.24, -0.22, 0.19);
    seatShape.quadraticCurveTo(-0.24, 0, -0.22, -0.18);
    const seatGeo = new THREE.ExtrudeGeometry(seatShape, {
      depth: 0.056,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 1,
      curveSegments: 10,
    });
    seatGeo.rotateX(Math.PI / 2);
    seatGeo.translate(0, 0.036, 0.01);
    disposables.push(seatGeo);
    const seatMesh = new THREE.Mesh(seatGeo, chairFabricMat);
    seatMesh.castShadow = true;
    seatMesh.receiveShadow = true;

    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.215, -0.01, 0.03),
      new THREE.Vector3(0.258, 0.08, 0.1),
      new THREE.Vector3(0.255, 0.2, 0.06),
      new THREE.Vector3(0.252, 0.21, -0.11),
      new THREE.Vector3(0.238, 0.11, -0.16),
      new THREE.Vector3(0.21, -0.01, -0.13),
    ]);
    const armGeo = new THREE.TubeGeometry(armCurve, 24, 0.016, 8, false);
    disposables.push(armGeo);
    [-1, 1].forEach((side) => {
      const arm = new THREE.Mesh(armGeo, chairBlackMat);
      arm.scale.x = side;
      arm.castShadow = true;
      seatGroup.add(arm);
    });
    seatGroup.add(mech, lever, seatMesh);
    chairGroup.add(seatGroup);

    const backRestGroup = new THREE.Group();
    backRestGroup.position.set(0, 0.72, 0.21);

    const meshPlaneGeo = new THREE.PlaneGeometry(0.41, 0.43, 6, 6);
    const pos = meshPlaneGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const py = pos.getY(i);
      const px = pos.getX(i);
      pos.setZ(i, Math.sin(((py + 0.215) / 0.43) * Math.PI) * -0.028 + px * px * 0.36);
    }
    meshPlaneGeo.computeVertexNormals();
    disposables.push(meshPlaneGeo);
    const meshPlane = new THREE.Mesh(meshPlaneGeo, meshBackMat);
    meshPlane.castShadow = true;
    backRestGroup.add(meshPlane);

    const frameCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.2, -0.21, 0.01),
      new THREE.Vector3(-0.22, 0, -0.015),
      new THREE.Vector3(-0.19, 0.215, 0.02),
      new THREE.Vector3(0, 0.23, 0.03),
      new THREE.Vector3(0.19, 0.215, 0.02),
      new THREE.Vector3(0.22, 0, -0.015),
      new THREE.Vector3(0.2, -0.21, 0.01),
    ]);
    const frameGeo = new THREE.TubeGeometry(frameCurve, 36, 0.016, 8, false);
    disposables.push(frameGeo);
    const frameMesh = new THREE.Mesh(frameGeo, chairBlackMat);
    frameMesh.castShadow = true;
    backRestGroup.add(frameMesh);

    const ribGeo = new THREE.BoxGeometry(0.39, 0.016, 0.01);
    disposables.push(ribGeo);
    [-0.12, -0.05, 0.02, 0.09].forEach((ry) => {
      const rib = new THREE.Mesh(ribGeo, chairBlackMat);
      const lumbarOffset = Math.sin(((ry + 0.215) / 0.43) * Math.PI) * -0.028;
      rib.position.set(0, ry, lumbarOffset + 0.016);
      backRestGroup.add(rib);
    });
    const spine = makeBox(0.068, 0.26, 0.022, chairBlackMat, false, false);
    spine.position.set(0, -0.25, 0.025);
    spine.rotation.x = 0.28;
    backRestGroup.add(spine);
    chairGroup.add(backRestGroup);

    // ─── State for demand-driven loop (0% idle CPU/GPU) ───
    let rafId: number | null = null;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let firstPainted = false;
    let contextLost = false;
    let dampedManualYaw = manualYawOffsetRef.current;
    let currentExplode = 0;
    let lastProgress = -1;
    let lastNow = performance.now();
    let introPending = !reducedRef.current;
    let introStartMs: number | null = null;

    const draw = (now: number) => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (cancelled || contextLost || !isVisible || !isTabActive) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      const p = progress.get();
      const desktop = desktopRef.current;

      // Exact integer INTRO_TURNS ensures Frame 0 pose matches t=0 spin start seamlessly
      let introYaw = introPending ? -Math.PI * 2 * INTRO_TURNS : 0;
      let introPulse = 0;
      let introActive = false;
      if (firstPainted && introPending) {
        introPending = false;
        introStartMs = now;
      }
      if (introStartMs !== null) {
        const elapsed = now - introStartMs;
        if (elapsed < INTRO_DURATION_MS) {
          const t = Math.max(0, elapsed / INTRO_DURATION_MS);
          const eased = 1 - Math.pow(1 - t, 3.6);
          introYaw = (1 - eased) * -Math.PI * 2 * INTRO_TURNS;
          introPulse = Math.sin(t * Math.PI) * 0.1;
          introActive = true;
        } else {
          introStartMs = null;
          introYaw = 0;
          startPhotoUpgrade();
        }
      }

      // Mechanical explode envelope: 0 -> 1 (0.14..0.40), hold (0.40..0.45), rejoin 1 -> 0 (0.45..0.54)
      let targetExplode = 0;
      if (manualExplodeOverrideRef.current !== null) {
        targetExplode = manualExplodeOverrideRef.current;
      } else if (p < 0.45) {
        targetExplode = smoothstep(0.14, 0.4, p);
      } else {
        targetExplode = 1 - smoothstep(0.45, 0.54, p);
      }
      targetExplode = Math.max(targetExplode, introPulse);

      // Direct tracking from Framer Motion spring (no laggy double damping!)
      currentExplode = targetExplode;
      const ex = currentExplode;

      // Horizontal glide across world space (RIGHT -> LEFT) synchronized with full 360° turn
      const vw = window.innerWidth;
      const glideT = smoothstep(0.52, 0.78, p);
      const rightX = desktop ? (vw < 1180 ? 0.94 : vw < 1380 ? 1.04 : 1.12) : 0;
      const leftX = desktop ? (vw < 1180 ? -0.94 : vw < 1380 ? -1.0 : -1.06) : 0;
      root.position.x = rightX + (leftX - rightX) * glideT;
      root.position.y = desktop ? -0.02 : 0.0;

      const spinArc = Math.sin(glideT * Math.PI);
      const landScale = 1 + glideT * 0.06 - spinArc * 0.06;
      root.scale.setScalar(landScale);

      // Follow contact shadow cleanly and squash slightly during explode + spin arc
      shadowFloor.position.x = root.position.x;
      shadowFloor.scale.set(
        (1 + ex * 0.28) * (1 - spinArc * 0.14),
        1,
        1 + ex * 0.16
      );
      shadowFloorMat.opacity = 0.92 - ex * 0.28 - spinArc * 0.12;

      const yawTarget = manualYawOffsetRef.current;
      const yawAlpha = 1 - Math.exp(-16 * dt);
      dampedManualYaw += (yawTarget - dampedManualYaw) * yawAlpha;
      if (Math.abs(yawTarget - dampedManualYaw) < 0.0008) {
        dampedManualYaw = yawTarget;
      }

      const startYaw = -0.24;
      const endYawDelta = Math.PI * 2 + 0.72;
      const baseYaw = startYaw + glideT * endYawDelta;
      root.rotation.y = baseYaw + dampedManualYaw + introYaw;

      glowMat.opacity = 0.7 + glideT * 0.22;

      // Mechanical sub-assembly displacements (tighter wing clearance so laptops never clip!)
      leftWing.position.x = -W / 2 - wingThick / 2 - ex * 0.36;
      rightWing.position.x = W / 2 + wingThick / 2 + ex * 0.36;
      backGroup.position.z = -ex * 0.22;
      deskGroup.position.z = ex * 0.34;
      bookLedge.position.set(0, 1.12 + ex * 0.08, -wingDepth / 2 + 0.12 + ex * 0.22);
      cabGroup.position.y = ex * 0.32;
      cabGroup.position.z = -ex * 0.08;
      leftDoorPivot.rotation.y = -ex * 1.28;
      rightDoorPivot.rotation.y = ex * 1.28;
      chairGroup.position.z = 0.24 + ex * 0.22;
      chairBaseGroup.position.y = -ex * 0.06;
      liftGroup.position.y = -ex * 0.01;
      seatGroup.position.y = 0.44 + ex * 0.09;
      backRestGroup.position.y = 0.72 + ex * 0.18;
      backRestGroup.position.z = 0.21 + ex * 0.16;

      for (let i = 0; i < screws.length; i++) {
        const s = screws[i];
        const { base, delta } = screwSpecs[i];
        s.position.set(
          base[0] + delta[0] * ex,
          base[1] + delta[1] * ex,
          base[2] + delta[2] * ex
        );
        const show = ex > 0.12;
        s.visible = show;
        if (show) {
          s.scale.setScalar(Math.min(1, (ex - 0.12) * 4));
        }
      }

      camera.lookAt(0, desktop ? 0.96 : 0.94, 0);
      renderer.render(scene, camera);

      if (!firstPainted) {
        firstPainted = true;
        if (!introPending && introStartMs === null) {
          startPhotoUpgrade();
        }
      }

      const stillMoving =
        introPending ||
        introActive ||
        Math.abs(p - lastProgress) > 0.0005 ||
        Math.abs(targetExplode - currentExplode) > 0.001 ||
        Math.abs(yawTarget - dampedManualYaw) > 0.0008;
      lastProgress = p;

      if (stillMoving) {
        rafId = requestAnimationFrame(draw);
      }
    };

    wakeLoop = () => {
      if (!cancelled && rafId === null && !contextLost && isVisible && isTabActive) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(draw);
      }
    };

    if (wakeRef) {
      wakeRef.current = wakeLoop;
    }

    let lastW = 0;
    let lastH = 0;
    let lastDpr = 0;
    let lastVw = 0;
    const handleResize = (schedule = true) => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const vw = window.innerWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const dprChanged = dpr !== lastDpr;
      const dimChanged = w !== lastW || h !== lastH;
      const vwChanged = vw !== lastVw;
      if (!dprChanged && !dimChanged && !vwChanged) return;

      lastW = w;
      lastH = h;
      lastDpr = dpr;
      lastVw = vw;

      if (vwChanged) {
        // Match CSS @media (min-width: 1024px) exactly — avoids 6px scrollbar mismatch
        desktopRef.current = vw >= 1024;
        camera.position.z = desktopRef.current ? getDesktopCameraZ(vw) : 4.65;
      }
      if (dimChanged) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      if (dprChanged) {
        renderer.setPixelRatio(dpr);
      }
      if (dimChanged || dprChanged) {
        renderer.setSize(w, h, false);
      }
      if (schedule) wakeLoop();
    };
    const onResize = () => handleResize(true);
    handleResize(false);

    const unsubProgress = progress.on("change", () => wakeLoop());
    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    resizeObs?.observe(container);

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) wakeLoop();
      },
      { rootMargin: "120px" }
    );
    obs.observe(container);

    const onVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive) wakeLoop();
    };
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      unavailableCbRef.current?.();
    };
    const onContextRestored = () => {
      contextLost = false;
      wakeLoop();
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    // Paint Frame 1 synchronously on mount (zero extra blank rAF tick!)
    draw(performance.now());

    return () => {
      cancelled = true;
      if (wakeRef) {
        wakeRef.current = null;
      }
      if (rafId !== null) cancelAnimationFrame(rafId);
      unsubProgress();
      resizeObs?.disconnect();
      obs.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [manualExplodeOverrideRef, manualYawOffsetRef, progress, wakeRef]);

  return <div ref={hostRef} className="h-full w-full" />;
}
