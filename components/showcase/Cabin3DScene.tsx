"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { MotionValue } from "framer-motion";

interface Cabin3DSceneProps {
  progress: MotionValue<number>;
  manualYawOffsetRef: React.MutableRefObject<number>;
  manualExplodeOverrideRef: React.MutableRefObject<number | null>;
  wakeRef?: React.MutableRefObject<(() => void) | null>;
  reducedMotion: boolean;
  onUnavailable?: () => void;
}

const INTRO_DURATION_MS = 720;
const INTRO_TURNS = 2; // Exact integer turns so Frame 0 matches t = 0 cleanly (no 180° pop)

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Ultra-fast integer bitwise 2D hash (10× faster than Math.sin, <3ms procedural texture build) */
function hash2(x: number, y: number): number {
  let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function noise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

/**
 * High-craft synchronous procedural American walnut veneer synthesizer (<3ms CPU).
 * Generates paired Albedo (sRGB) + Bump/Roughness (linear NoColorSpace) in a single pass
 * using direct Uint8ClampedArray writes — zero network fetch, zero swap pop.
 */
function createWalnutTextureSet(): {
  albedo: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const w = 192;
  const h = 384;

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = w;
  albedoCanvas.height = h;
  const aCtx = albedoCanvas.getContext("2d")!;
  const aImg = aCtx.createImageData(w, h);
  const aBuf = aImg.data;

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext("2d")!;
  const rImg = rCtx.createImageData(w, h);
  const rBuf = rImg.data;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext("2d")!;
  const bImg = bCtx.createImageData(w, h);
  const bBuf = bImg.data;

  // Rich architectural satin American walnut palette (faithful to real Resilience cabins)
  const lightR = 164;
  const lightG = 122;
  const lightB = 82;
  const darkR = 104;
  const darkG = 72;
  const darkB = 44;

  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const nx = x / w;

      // Elongated fine vertical crown-cut veneer domain (graceful sweeping wood grain, zero zebra clutter)
      const sx = nx * 3.4;
      const sy = ny * 0.82;

      const n1 = noise2D(sx * 1.1 + 1.3, sy * 1.2 + 0.7);
      const n2 = noise2D(sx * 2.6 + 5.1, sy * 2.2 + 2.4);
      const n3 = noise2D(sx * 10.0 + 3.7, sy * 1.6 + 8.2);

      // Broad sweeping cathedral heartwood curve
      const cx = (nx - 0.54) * 2.15 + (n1 - 0.5) * 0.62 + (n2 - 0.5) * 0.22;
      const cy = (ny - 0.48) * 0.52 + (n1 - 0.5) * 0.24;
      const dist = Math.sqrt(cx * cx + cy * cy * 0.34);

      // Subtle, soft-edged annual growth rings blended with linear vertical satin fibers
      const ringPhase = dist * 4.4 + n1 * 1.35 + n2 * 0.42;
      const ringFrac = ringPhase - Math.floor(ringPhase);
      const ringDark = Math.pow(Math.sin(ringFrac * Math.PI), 2.1);

      // Fine vertical straight fibers & micro walnut pores
      const fiber = noise2D(nx * 68.0, ny * 4.2);
      const microStreak = noise2D(nx * 140.0 + 3.1, ny * 8.5 + 1.9);
      const poreNoise = noise2D(nx * 125.0 + 11.2, ny * 20.0 + 4.8);
      const pore = poreNoise > 0.81 ? (poreNoise - 0.81) * 2.8 : 0;

      // Broad organic heartwood/sapwood tone wash across veneer flitch
      const toneShift = (n1 - 0.5) * 0.24 + (n3 - 0.5) * 0.08;
      const grainT = Math.min(
        1,
        Math.max(
          0,
          0.26 +
            ringDark * 0.32 +
            (fiber - 0.5) * 0.24 +
            (microStreak - 0.5) * 0.1 +
            toneShift
        )
      );

      let r = lightR + (darkR - lightR) * grainT - pore * 30;
      let g = lightG + (darkG - lightG) * grainT - pore * 24;
      let b = lightB + (darkB - lightB) * grainT - pore * 18;

      r = Math.min(255, Math.max(0, r));
      g = Math.min(255, Math.max(0, g));
      b = Math.min(255, Math.max(0, b));

      const idx = (y * w + x) * 4;
      aBuf[idx] = r;
      aBuf[idx + 1] = g;
      aBuf[idx + 2] = b;
      aBuf[idx + 3] = 255;

      // Satin lacquer roughness: smooth veneer ~0.48, open pores ~0.70
      const roughVal = Math.min(
        215,
        Math.max(102, Math.round(122 + ringDark * 18 + pore * 55 + (fiber - 0.5) * 14))
      );
      rBuf[idx] = roughVal;
      rBuf[idx + 1] = roughVal;
      rBuf[idx + 2] = roughVal;
      rBuf[idx + 3] = 255;

      // Subtle micro-grain bump for satin raking highlights
      const bumpVal = Math.min(
        255,
        Math.max(0, Math.round(140 - ringDark * 20 - pore * 82 + (fiber - 0.5) * 22))
      );
      bBuf[idx] = bumpVal;
      bBuf[idx + 1] = bumpVal;
      bBuf[idx + 2] = bumpVal;
      bBuf[idx + 3] = 255;
    }
  }

  aCtx.putImageData(aImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.wrapS = THREE.MirroredRepeatWrapping;
  albedo.wrapT = THREE.MirroredRepeatWrapping;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.colorSpace = THREE.NoColorSpace;
  roughness.wrapS = THREE.MirroredRepeatWrapping;
  roughness.wrapT = THREE.MirroredRepeatWrapping;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.colorSpace = THREE.NoColorSpace;
  bump.wrapS = THREE.MirroredRepeatWrapping;
  bump.wrapT = THREE.MirroredRepeatWrapping;

  return { albedo, roughness, bump };
}

/** Crisp hexagonal/diamond breathable ergonomic chair mesh texture */
function createHoneycombMeshTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, size, size);

  // Dark woven nylon grid with realistic breathing apertures
  ctx.fillStyle = "rgba(20, 20, 23, 0.96)";
  ctx.fillRect(0, 0, size, size);

  // Cut staggered breathable diamond/oval openings
  ctx.globalCompositeOperation = "destination-out";
  const stepX = 8;
  const stepY = 8;
  for (let row = 0; row < size / stepY; row++) {
    for (let col = 0; col < size / stepX; col++) {
      const cx = col * stepX + (row % 2 === 0 ? 4 : 0);
      const cy = row * stepY + 4;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 2.35, 2.0, 0, 0, Math.PI * 2);
      ctx.fill();
      if (row % 2 === 1 && col === 0) {
        ctx.beginPath();
        ctx.ellipse(size, cy, 2.35, 2.0, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Subtle woven fiber highlight
  ctx.globalCompositeOperation = "source-atop";
  ctx.strokeStyle = "rgba(72, 72, 78, 0.35)";
  ctx.lineWidth = 1;
  for (let y = 0; y < size; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y + 1);
    ctx.lineTo(size, y + 1);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 8.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Fine woven charcoal upholstery micro-bump texture for ergonomic seat cushion */
function createFabricBumpTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const weave = ((x + y) & 2) === 0 ? 156 : 104;
      ctx.fillStyle = `rgb(${weave},${weave},${weave})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(12, 12);
  return tex;
}

/**
 * Baked interior back-wall architectural shadow map:
 * - Deep cozy warm shadow under the desk slab (footwell)
 * - Soft horizontal drop-shadow directly beneath the book ledge
 * - Subtle corner ambient occlusion along left/right wing seams and under cabinet
 */
function createBackInteriorShadowTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);

  // Back panel spans y = 0..1.80m -> cy = 0 is y=1.80, cy = h is y=0.00
  const yToCy = (y: number) => (1 - y / 1.8) * h;

  // 1. Deep warm espresso under-desk footwell shadow (y = 0..0.74)
  const deskCy = yToCy(0.74);
  const footGrad = ctx.createLinearGradient(0, deskCy, 0, h);
  footGrad.addColorStop(0.0, "rgba(18, 10, 4, 0.72)");
  footGrad.addColorStop(0.14, "rgba(22, 12, 5, 0.56)");
  footGrad.addColorStop(0.55, "rgba(24, 14, 6, 0.42)");
  footGrad.addColorStop(1.0, "rgba(20, 12, 5, 0.50)");
  ctx.fillStyle = footGrad;
  ctx.fillRect(0, deskCy, w, h - deskCy);

  // 2. Soft drop shadow directly under book ledge (y = 1.11 down to 0.96)
  const ledgeCy = yToCy(1.11);
  const ledgeGrad = ctx.createLinearGradient(0, ledgeCy, 0, yToCy(0.95));
  ledgeGrad.addColorStop(0.0, "rgba(22, 12, 4, 0.58)");
  ledgeGrad.addColorStop(0.28, "rgba(26, 15, 6, 0.30)");
  ledgeGrad.addColorStop(1.0, "rgba(26, 15, 6, 0.0)");
  ctx.fillStyle = ledgeGrad;
  ctx.fillRect(0, ledgeCy, w, yToCy(0.95) - ledgeCy);

  // 3. Soft crevice AO right under overhead cabinet (y = 1.32)
  const cabCy = yToCy(1.32);
  const cabGrad = ctx.createLinearGradient(0, cabCy, 0, yToCy(1.26));
  cabGrad.addColorStop(0.0, "rgba(24, 14, 6, 0.36)");
  cabGrad.addColorStop(1.0, "rgba(24, 14, 6, 0.0)");
  ctx.fillStyle = cabGrad;
  ctx.fillRect(0, cabCy, w, yToCy(1.26) - cabCy);

  // 4. Soft vertical corner occlusion against left & right side wings
  const leftAO = ctx.createLinearGradient(0, 0, w * 0.14, 0);
  leftAO.addColorStop(0, "rgba(20, 11, 4, 0.42)");
  leftAO.addColorStop(1, "rgba(20, 11, 4, 0)");
  ctx.fillStyle = leftAO;
  ctx.fillRect(0, cabCy, w * 0.14, h - cabCy);

  const rightAO = ctx.createLinearGradient(w, 0, w * 0.86, 0);
  rightAO.addColorStop(0, "rgba(20, 11, 4, 0.42)");
  rightAO.addColorStop(1, "rgba(20, 11, 4, 0)");
  ctx.fillStyle = rightAO;
  ctx.fillRect(w * 0.86, cabCy, w * 0.14, h - cabCy);

  // 5. Soft shadow right above desktop rear corner
  const deskCornerGrad = ctx.createLinearGradient(0, yToCy(0.81), 0, deskCy);
  deskCornerGrad.addColorStop(0, "rgba(22, 12, 5, 0)");
  deskCornerGrad.addColorStop(1, "rgba(22, 12, 5, 0.28)");
  ctx.fillStyle = deskCornerGrad;
  ctx.fillRect(0, yToCy(0.81), w, deskCy - yToCy(0.81));

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/**
 * Baked 4000K golden LED light spill on interior back wall (AdditiveBlending):
 * Bright warm glow directly under LED bar, tapering softly below the book ledge onto desk alcove.
 */
function createBackLedWashTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);

  const yToCy = (y: number) => (1 - y / 1.8) * h;

  // Bright warm golden wash between LED bar (1.31) and book ledge (1.12)
  const upperGrad = ctx.createRadialGradient(
    w * 0.5,
    yToCy(1.30),
    w * 0.04,
    w * 0.5,
    yToCy(1.22),
    w * 0.68
  );
  upperGrad.addColorStop(0.0, "rgba(255, 228, 168, 0.52)");
  upperGrad.addColorStop(0.42, "rgba(255, 206, 130, 0.30)");
  upperGrad.addColorStop(0.82, "rgba(255, 186, 98, 0.08)");
  upperGrad.addColorStop(1.0, "rgba(255, 186, 98, 0.0)");
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, yToCy(1.32), w, yToCy(1.12) - yToCy(1.32));
  ctx.clip();
  ctx.fillStyle = upperGrad;
  ctx.fillRect(0, yToCy(1.32), w, yToCy(1.12) - yToCy(1.32));
  ctx.restore();

  // Gentle secondary warm spill below book ledge down toward desk surface (1.06 -> 0.74)
  const lowerGrad = ctx.createRadialGradient(
    w * 0.5,
    yToCy(0.95),
    w * 0.04,
    w * 0.5,
    yToCy(0.90),
    w * 0.62
  );
  lowerGrad.addColorStop(0.0, "rgba(255, 206, 132, 0.22)");
  lowerGrad.addColorStop(0.55, "rgba(255, 188, 102, 0.09)");
  lowerGrad.addColorStop(1.0, "rgba(255, 188, 102, 0.0)");
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, yToCy(1.10), w, yToCy(0.74) - yToCy(1.10));
  ctx.clip();
  ctx.fillStyle = lowerGrad;
  ctx.fillRect(0, yToCy(1.10), w, yToCy(0.74) - yToCy(1.10));
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/**
 * Baked inner side-wing architectural shadow + iconic warm 4000K golden sconce wash:
 * U = 0 (back z=-0.31) -> 1 (front z=+0.31); V = 1 (top y=1.88) -> 0 (floor y=0).
 */
function createWingInnerOverlays(): {
  shadowTex: THREE.CanvasTexture;
  glowTex: THREE.CanvasTexture;
} {
  const w = 128;
  const h = 256;
  // Overlay mesh covers y = 0..1.76m (below curved top bevel)
  const yToCy = (y: number) => (1 - y / 1.76) * h;

  // Shadow map
  const sCanvas = document.createElement("canvas");
  sCanvas.width = w;
  sCanvas.height = h;
  const sCtx = sCanvas.getContext("2d")!;
  sCtx.clearRect(0, 0, w, h);

  // Under-desk footwell shadow (deep near back, softly lightening toward open front edge)
  const deskCy = yToCy(0.74);
  const footV = sCtx.createLinearGradient(0, deskCy, 0, h);
  footV.addColorStop(0.0, "rgba(18, 10, 4, 0.68)");
  footV.addColorStop(0.22, "rgba(22, 12, 5, 0.48)");
  footV.addColorStop(1.0, "rgba(22, 12, 5, 0.36)");
  sCtx.fillStyle = footV;
  sCtx.fillRect(0, deskCy, w * 0.92, h - deskCy);

  // Soft back-corner shadow running behind desk & footwell
  const backCorner = sCtx.createLinearGradient(0, 0, w * 0.24, 0);
  backCorner.addColorStop(0.0, "rgba(18, 10, 4, 0.44)");
  backCorner.addColorStop(1.0, "rgba(18, 10, 4, 0.0)");
  sCtx.fillStyle = backCorner;
  sCtx.fillRect(0, yToCy(1.32), w * 0.24, h - yToCy(1.32));

  // Shadow along cabinet side contact zone (upper rear)
  const cabShadow = sCtx.createLinearGradient(w * 0.56, 0, w * 0.72, 0);
  cabShadow.addColorStop(0.0, "rgba(20, 11, 4, 0.26)");
  cabShadow.addColorStop(1.0, "rgba(20, 11, 4, 0.0)");
  sCtx.fillStyle = cabShadow;
  sCtx.fillRect(w * 0.56, yToCy(1.80), w * 0.16, yToCy(1.32) - yToCy(1.80));

  // Soft ledge shadow
  const ledgeCy = yToCy(1.11);
  const ledgeShadow = sCtx.createLinearGradient(0, ledgeCy, 0, yToCy(0.98));
  ledgeShadow.addColorStop(0.0, "rgba(22, 12, 5, 0.42)");
  ledgeShadow.addColorStop(1.0, "rgba(22, 12, 5, 0.0)");
  sCtx.fillStyle = ledgeShadow;
  sCtx.fillRect(0, ledgeCy, w * 0.36, yToCy(0.98) - ledgeCy);

  // Golden 4000K sconce cone on inner wing (exact signature from real Resilience cabin!)
  const gCanvas = document.createElement("canvas");
  gCanvas.width = w;
  gCanvas.height = h;
  const gCtx = gCanvas.getContext("2d")!;
  gCtx.clearRect(0, 0, w, h);

  const ledCy = yToCy(1.31);
  const cone = gCtx.createRadialGradient(
    w * 0.42,
    ledCy + 6,
    4,
    w * 0.48,
    yToCy(1.14),
    w * 0.85
  );
  cone.addColorStop(0.0, "rgba(255, 228, 166, 0.48)");
  cone.addColorStop(0.38, "rgba(255, 204, 126, 0.25)");
  cone.addColorStop(0.75, "rgba(255, 184, 96, 0.08)");
  cone.addColorStop(1.0, "rgba(255, 184, 96, 0.0)");

  gCtx.save();
  gCtx.beginPath();
  gCtx.rect(0, yToCy(1.32), w, yToCy(0.74) - yToCy(1.32));
  gCtx.clip();
  gCtx.fillStyle = cone;
  gCtx.fillRect(0, yToCy(1.32), w, yToCy(0.74) - yToCy(1.32));
  gCtx.restore();

  const shadowTex = new THREE.CanvasTexture(sCanvas);
  shadowTex.colorSpace = THREE.SRGBColorSpace;
  shadowTex.generateMipmaps = false;
  shadowTex.minFilter = THREE.LinearFilter;

  const glowTex = new THREE.CanvasTexture(gCanvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  glowTex.generateMipmaps = false;
  glowTex.minFilter = THREE.LinearFilter;

  return { shadowTex, glowTex };
}

/** Soft baked studio shadow + warm center glow for desktop surface */
function createDeskTopOverlayTexture(): {
  shadowTex: THREE.CanvasTexture;
  glowTex: THREE.CanvasTexture;
} {
  const size = 128;
  const sCanvas = document.createElement("canvas");
  sCanvas.width = size;
  sCanvas.height = size;
  const sCtx = sCanvas.getContext("2d")!;
  sCtx.clearRect(0, 0, size, size);

  // Back wall & wing perimeter crevices
  const backGrad = sCtx.createLinearGradient(0, 0, 0, size * 0.24);
  backGrad.addColorStop(0, "rgba(20, 11, 4, 0.36)");
  backGrad.addColorStop(1, "rgba(20, 11, 4, 0)");
  sCtx.fillStyle = backGrad;
  sCtx.fillRect(0, 0, size, size * 0.24);

  const leftGrad = sCtx.createLinearGradient(0, 0, size * 0.14, 0);
  leftGrad.addColorStop(0, "rgba(20, 11, 4, 0.34)");
  leftGrad.addColorStop(1, "rgba(20, 11, 4, 0)");
  sCtx.fillStyle = leftGrad;
  sCtx.fillRect(0, 0, size * 0.14, size);

  const rightGrad = sCtx.createLinearGradient(size, 0, size * 0.86, 0);
  rightGrad.addColorStop(0, "rgba(20, 11, 4, 0.34)");
  rightGrad.addColorStop(1, "rgba(20, 11, 4, 0)");
  sCtx.fillStyle = rightGrad;
  sCtx.fillRect(size * 0.86, 0, size * 0.14, size);

  // Soft notebook contact shadow on desk
  const nbShadow = sCtx.createRadialGradient(
    size * 0.38,
    size * 0.54,
    size * 0.04,
    size * 0.38,
    size * 0.54,
    size * 0.2
  );
  nbShadow.addColorStop(0, "rgba(18, 10, 4, 0.26)");
  nbShadow.addColorStop(1, "rgba(18, 10, 4, 0)");
  sCtx.fillStyle = nbShadow;
  sCtx.fillRect(0, 0, size, size);

  // Warm 4000K center pool on desk
  const gCanvas = document.createElement("canvas");
  gCanvas.width = size;
  gCanvas.height = size;
  const gCtx = gCanvas.getContext("2d")!;
  gCtx.clearRect(0, 0, size, size);
  const deskGlow = gCtx.createRadialGradient(
    size * 0.5,
    size * 0.44,
    size * 0.04,
    size * 0.5,
    size * 0.46,
    size * 0.48
  );
  deskGlow.addColorStop(0, "rgba(255, 214, 146, 0.22)");
  deskGlow.addColorStop(0.6, "rgba(255, 198, 118, 0.09)");
  deskGlow.addColorStop(1, "rgba(255, 198, 118, 0)");
  gCtx.fillStyle = deskGlow;
  gCtx.fillRect(0, 0, size, size);

  const shadowTex = new THREE.CanvasTexture(sCanvas);
  shadowTex.colorSpace = THREE.SRGBColorSpace;
  shadowTex.generateMipmaps = false;
  shadowTex.minFilter = THREE.LinearFilter;

  const glowTex = new THREE.CanvasTexture(gCanvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  glowTex.generateMipmaps = false;
  glowTex.minFilter = THREE.LinearFilter;

  return { shadowTex, glowTex };
}

/**
 * Refined architectural rear panel texture (seen during the 180° 360° turntable spin):
 * Clean flush recessed joinery reveals + subtle cabinet/desk/lower panel shading + flush cam caps.
 */
function createRearPanelOverlayTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);

  const yToCy = (y: number) => (1 - y / 1.8) * h;

  // Delicate outer perimeter edge shading
  const topEdge = ctx.createLinearGradient(0, 0, 0, 18);
  topEdge.addColorStop(0, "rgba(24, 14, 6, 0.22)");
  topEdge.addColorStop(1, "rgba(24, 14, 6, 0)");
  ctx.fillStyle = topEdge;
  ctx.fillRect(0, 0, w, 18);

  const botEdge = ctx.createLinearGradient(0, h - 26, 0, h);
  botEdge.addColorStop(0, "rgba(24, 14, 6, 0)");
  botEdge.addColorStop(1, "rgba(24, 14, 6, 0.30)");
  ctx.fillStyle = botEdge;
  ctx.fillRect(0, h - 26, w, 26);

  // Subtle architectural horizontal shadow-reveal grooves (matching internal structural tiers)
  for (const y of [1.32, 0.74]) {
    const cy = Math.round(yToCy(y));
    ctx.fillStyle = "rgba(20, 11, 4, 0.56)";
    ctx.fillRect(0, cy - 1, w, 2);
    ctx.fillStyle = "rgba(235, 204, 165, 0.14)";
    ctx.fillRect(0, cy + 1, w, 1);
  }

  // Subtle book-matched center vertical hairline seam
  ctx.fillStyle = "rgba(22, 12, 5, 0.34)";
  ctx.fillRect(Math.floor(w / 2) - 1, 0, 2, h);

  // Tiny flush brushed-metal structural cam-lock dots near edges
  for (const y of [1.66, 1.38, 1.12, 0.74, 0.22]) {
    const cy = Math.round(yToCy(y));
    for (const cx of [14, w - 14]) {
      ctx.fillStyle = "rgba(30, 18, 9, 0.45)";
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(182, 166, 148, 0.55)";
      ctx.beginPath();
      ctx.arc(cx, cy, 2.0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/** Realistic Indian 3-pin modular desk power socket + rocker switch face */
function createPowerSocketTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 72;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Matte graphite faceplate
  ctx.fillStyle = "#2b2a28";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#484540";
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  // Left: 3-pin circular socket module
  ctx.fillStyle = "#22211f";
  ctx.fillRect(14, 12, 54, 48);
  ctx.strokeStyle = "#3a3835";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(14, 12, 54, 48);

  // Earth (top) + Live & Neutral pin holes
  ctx.fillStyle = "#0e0e0d";
  ctx.beginPath();
  ctx.arc(41, 24, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(29, 44, 3.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(53, 44, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Right: Modular rocker switch
  ctx.fillStyle = "#353330";
  ctx.fillRect(82, 15, 28, 42);
  ctx.strokeStyle = "#4f4c47";
  ctx.lineWidth = 1;
  ctx.strokeRect(82, 15, 28, 42);
  ctx.fillStyle = "#46433e";
  ctx.fillRect(85, 36, 22, 18);

  // Subtle green power status indicator dot
  ctx.fillStyle = "#72be59";
  ctx.beginPath();
  ctx.arc(96, 23, 2.2, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/** Crisp outer-wing Resilience cabin number plaque (e.g. "079", matching real booths) */
function createCabinNumberTexture(label = "079"): THREE.CanvasTexture {
  const w = 64;
  const h = 88;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#f4f1ea";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(31, 27, 22, 0.18)";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);

  ctx.fillStyle = "#2f6619";
  ctx.fillRect(10, 12, w - 20, 3);

  ctx.fillStyle = "#2a241e";
  ctx.font = "600 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, w / 2, h * 0.56);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/** Soft studio floor contact shadow for a vertical wing panel footprint */
function createWingFloorShadowTexture(): THREE.CanvasTexture {
  const w = 64;
  const h = 128;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, h * 0.48);
  grad.addColorStop(0.0, "rgba(28, 22, 16, 0.36)");
  grad.addColorStop(0.35, "rgba(28, 22, 16, 0.16)");
  grad.addColorStop(1.0, "rgba(28, 22, 16, 0.0)");
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(0.55, 1.0);
  ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/** Soft 5-caster + ambient studio floor shadow directly beneath the swivel chair */
function createChairFloorShadowTexture(): THREE.CanvasTexture {
  const size = 192;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, size, size);

  // Broad soft booth & chair penumbra
  const broad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.05,
    size / 2,
    size / 2,
    size * 0.48
  );
  broad.addColorStop(0.0, "rgba(26, 21, 16, 0.24)");
  broad.addColorStop(0.52, "rgba(26, 21, 16, 0.10)");
  broad.addColorStop(1.0, "rgba(26, 21, 16, 0.0)");
  ctx.fillStyle = broad;
  ctx.fillRect(0, 0, size, size);

  // Tight caster contact spots around 5-star perimeter
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2 + 0.3;
    const cx = size / 2 + Math.sin(angle) * size * 0.22;
    const cy = size / 2 + Math.cos(angle) * size * 0.22;
    const dot = ctx.createRadialGradient(cx, cy, 1, cx, cy, size * 0.085);
    dot.addColorStop(0.0, "rgba(20, 16, 12, 0.34)");
    dot.addColorStop(1.0, "rgba(20, 16, 12, 0.0)");
    ctx.fillStyle = dot;
    ctx.fillRect(cx - size * 0.1, cy - size * 0.1, size * 0.2, size * 0.2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/**
 * Normalizes box-projected UVs on RoundedBoxGeometry so walnut grain has uniform real-world
 * physical scale (no stretching across slabs) and flows along the natural lumber axis.
 */
function applyWorldWoodUVs(
  geo: THREE.BufferGeometry,
  horizontalGrain = false,
  offsetU = 0,
  offsetV = 0
): void {
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;
  if (!pos || !norm || !uv) return;

  const scaleU = 1 / 0.58;
  const scaleV = 1 / 1.18;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ax = Math.abs(norm.getX(i));
    const ay = Math.abs(norm.getY(i));
    const az = Math.abs(norm.getZ(i));

    let u = 0;
    let v = 0;
    if (ay >= ax && ay >= az) {
      // Top/Bottom faces (desk slab, shelves): grain runs along X width
      u = horizontalGrain ? z * scaleU : x * scaleU;
      v = horizontalGrain ? x * scaleV : z * scaleV;
    } else if (az >= ax && az >= ay) {
      // Front/Back faces (locker doors, back panel, front slab edges)
      u = horizontalGrain ? y * scaleU : x * scaleU;
      v = horizontalGrain ? x * scaleV : y * scaleV;
    } else {
      // Left/Right side faces
      u = z * scaleU;
      v = y * scaleV;
    }
    uv.setXY(i, u + offsetU, v + offsetV);
  }
  uv.needsUpdate = true;
}

/** Builds a rounded-top curved acoustic side wing with clean normalized vertical wood UVs */
function createWingGeometry(depth: number, height: number, thickness: number): THREE.ExtrudeGeometry {
  const halfD = depth / 2;
  const rFront = 0.16;
  const rBack = 0.036;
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
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 2,
    curveSegments: 16,
  });

  // Normalize ExtrudeGeometry meter-based UVs into [0..1] vertical walnut grain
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

/** Ergonomic chair backrest lumbar S-curve + horizontal lateral wrap toward the student (-Z) */
function backSurfaceZ(px: number, py: number): number {
  const t = Math.min(1, Math.max(0, (py + 0.23) / 0.46));
  const lumbar = -0.024 * Math.sin(Math.pow(t, 0.78) * Math.PI);
  const recline = (t - 0.5) * 0.03;
  const wrap = -(px * px) * 0.34;
  return lumbar + recline + wrap;
}

/**
 * Builds a sculpted injection-molded ergonomic polymer backrest outer shell
 * (wide beveled rim, rounded shoulders, tapered waist, solid lower lumbar skirt, curved in 3D).
 */
function createSculptedBackFrameGeometry(): THREE.ExtrudeGeometry {
  const addSubdividedRoundedRect = (
    path: THREE.Shape | THREE.Path,
    topHalfW: number,
    botHalfW: number,
    topY: number,
    botY: number,
    r: number,
    cw: boolean
  ) => {
    const pts: Array<[number, number]> = [];
    // Bottom edge (subdivided for smooth lateral wrap)
    const segs = 8;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      pts.push([-botHalfW + r + t * (2 * botHalfW - 2 * r), botY]);
    }
    // Bottom-right corner
    for (let i = 1; i <= 4; i++) {
      const a = -Math.PI / 2 + (i / 4) * (Math.PI / 2);
      pts.push([botHalfW - r + Math.cos(a) * r, botY + r + Math.sin(a) * r]);
    }
    // Right edge (subdivided for smooth vertical S-curve)
    for (let i = 1; i <= segs; i++) {
      const t = i / segs;
      const y = botY + r + t * (topY - botY - 2 * r);
      const halfW = botHalfW + (topHalfW - botHalfW) * t;
      pts.push([halfW, y]);
    }
    // Top-right corner
    for (let i = 1; i <= 4; i++) {
      const a = (i / 4) * (Math.PI / 2);
      pts.push([topHalfW - r + Math.cos(a) * r, topY - r + Math.sin(a) * r]);
    }
    // Top edge
    for (let i = 1; i <= segs; i++) {
      const t = i / segs;
      pts.push([topHalfW - r - t * (2 * topHalfW - 2 * r), topY]);
    }
    // Top-left corner
    for (let i = 1; i <= 4; i++) {
      const a = Math.PI / 2 + (i / 4) * (Math.PI / 2);
      pts.push([-topHalfW + r + Math.cos(a) * r, topY - r + Math.sin(a) * r]);
    }
    // Left edge
    for (let i = 1; i <= segs; i++) {
      const t = i / segs;
      const y = topY - r - t * (topY - botY - 2 * r);
      const halfW = topHalfW - (topHalfW - botHalfW) * t;
      pts.push([-halfW, y]);
    }
    // Bottom-left corner
    for (let i = 1; i < 4; i++) {
      const a = Math.PI + (i / 4) * (Math.PI / 2);
      pts.push([-botHalfW + r + Math.cos(a) * r, botY + r + Math.sin(a) * r]);
    }

    if (cw) pts.reverse();
    path.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      path.lineTo(pts[i][0], pts[i][1]);
    }
    path.closePath();
  };

  const outer = new THREE.Shape();
  addSubdividedRoundedRect(outer, 0.228, 0.204, 0.23, -0.23, 0.042, false);

  // Inner breathable cutout (leaves 29mm sculpted side/top rim & 82mm solid lower skirt!)
  const hole = new THREE.Path();
  addSubdividedRoundedRect(hole, 0.197, 0.175, 0.20, -0.146, 0.026, true);
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.02,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geo.translate(0, 0, -0.01);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const pz = pos.getZ(i);
    pos.setZ(i, pz + backSurfaceZ(px, py));
  }
  geo.computeVertexNormals();
  return geo;
}

/** Builds one sculpted arched cast-nylon 5-star chair base blade (shared 5×) */
function createArchedBaseSpokeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0.03, 0.068);
  shape.quadraticCurveTo(0.145, 0.074, 0.258, 0.056);
  shape.lineTo(0.28, 0.056);
  shape.lineTo(0.28, 0.077);
  shape.quadraticCurveTo(0.155, 0.105, 0.03, 0.114);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.004,
    bevelSegments: 2,
    curveSegments: 12,
  });
  // Rotate so 2D +X becomes +Z spoke axis and thickness aligns along X
  geo.rotateY(-Math.PI / 2);
  geo.translate(0.011, 0, 0);
  return geo;
}

/** Builds a sculpted ergonomic contoured waterfall seat cushion (front faces -Z) */
function createWaterfallSeatGeometry(): THREE.BufferGeometry {
  const geo = new RoundedBoxGeometry(0.47, 0.066, 0.45, 5, 0.024);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    // Subtle taper toward rear (+Z) for sleek ergonomic silhouette
    const rearT = smoothstep(0.0, 0.225, z);
    const taperedX = x * (1 - rearT * 0.055);

    // Waterfall front knee drop toward -Z (desk side)
    const frontT = smoothstep(-0.08, -0.225, z);
    const waterfallDrop = -frontT * frontT * 0.026;

    // Gentle saddle dish in center + subtle lateral thigh bolsters on top surface
    let saddle = 0;
    if (y > 0) {
      const nx = x / 0.235;
      const nz = (z - 0.02) / 0.225;
      saddle = -0.0085 * Math.exp(-(nx * nx * 2.1 + nz * nz * 2.4)) + nx * nx * 0.006;
    }

    pos.setXYZ(i, taperedX, y + waterfallDrop + saddle, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Builds a sculpted contoured polymer armrest loop with flared ergonomic profile */
function createErgonomicArmLoopGeometry(): THREE.ExtrudeGeometry {
  // Side profile in (z, y) plane; -Z is toward desk, +Z is toward backrest
  const outer = new THREE.Shape();
  outer.moveTo(-0.135, -0.018);
  outer.quadraticCurveTo(-0.165, 0.085, -0.145, 0.195);
  outer.quadraticCurveTo(-0.135, 0.214, -0.095, 0.214);
  outer.lineTo(0.075, 0.21);
  outer.quadraticCurveTo(0.118, 0.205, 0.128, 0.145);
  outer.quadraticCurveTo(0.136, 0.065, 0.095, -0.018);
  outer.closePath();

  const inner = new THREE.Path();
  inner.moveTo(-0.102, 0.01);
  inner.quadraticCurveTo(-0.125, 0.085, -0.112, 0.172);
  inner.quadraticCurveTo(-0.105, 0.184, -0.08, 0.184);
  inner.lineTo(0.068, 0.18);
  inner.quadraticCurveTo(0.095, 0.176, 0.102, 0.132);
  inner.quadraticCurveTo(0.106, 0.068, 0.066, 0.01);
  inner.closePath();
  outer.holes.push(inner);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.02,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.004,
    bevelSegments: 2,
    curveSegments: 12,
  });
  // Rotate so 2D +X maps to +Z
  geo.rotateY(-Math.PI / 2);
  geo.translate(0.01, 0, 0);

  // Subtle outward ergonomic flare as arm rises from seat pan to elbow pad
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const py = pos.getY(i);
    const flare = smoothstep(-0.02, 0.2, py) * 0.044;
    pos.setX(i, pos.getX(i) + 0.212 + flare);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Demand-driven, photorealistic, high-FPS 3D model of the Resilience Reading Room walnut cabin.
 * - Milled RoundedBoxGeometry carpentry with consistent world-scale walnut grain & micro-bump
 * - Baked dynamic interior AO + 4000K golden LED light washes that respond smoothly during explode
 * - Sculpted ergonomic spine-support mesh chair (waterfall cushion, ribbed lumbar back, arched 5-star base, twin-wheel hooded casters)
 * - Zero PMREMGenerator/RoomEnvironment stall, zero shadowMap pass, zero PointLight shaders, 0% idle GPU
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
    // AgX preserves natural walnut tones and warm 4000K highlights without orange oversaturation
    renderer.toneMapping = THREE.AgXToneMapping;
    renderer.toneMappingExposure = 1.04;
    // Zero per-frame shadow-map pass: uses crisp baked studio shadows (3x faster!)
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];
    const scene = new THREE.Scene();

    // Zero scene.environment (avoids Three.js internal WebGLCubeUVMaps / PMREM Frame-1 shader stall!)
    const getDesktopCameraZ = (vw: number, aspect = 16 / 9) => {
      const base = vw < 1180 ? 5.45 : vw < 1380 ? 5.0 : 4.75;
      // Guarantee generous headroom on compact/squarish or ultra-wide viewports
      return aspect < 1.5 ? base + 0.35 : aspect > 2.0 ? base + 0.25 : base;
    };

    const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 30);
    camera.position.set(
      0,
      1.12,
      desktopInit ? getDesktopCameraZ(window.innerWidth) : 4.75
    );
    camera.lookAt(0, 0.95, 0);

    // ─── Fast 4-Directional Architectural Studio Rig (instant Frame-1 compile, gleaming speculars) ───
    scene.add(new THREE.HemisphereLight(0xfffdf8, 0xc7bbb0, 1.32));

    const keyLight = new THREE.DirectionalLight(0xfff9ef, 1.72);
    keyLight.position.set(-1.9, 5.8, 3.6);
    scene.add(keyLight);

    const overheadSoftbox = new THREE.DirectionalLight(0xfffbf4, 0.78);
    overheadSoftbox.position.set(0.5, 5.2, 2.4);
    scene.add(overheadSoftbox);

    const rimLight = new THREE.DirectionalLight(0xf3eee6, 1.24);
    rimLight.position.set(3.0, 3.4, -3.4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xf7f2ea, 0.68);
    fillLight.position.set(2.4, 1.8, 2.8);
    scene.add(fillLight);

    // ─── Demand-loop wake helper ───
    let wakeLoop: () => void = () => {};

    // ─── Synchronous Photorealistic Material Library (<5ms CPU, 0 network requests) ───
    const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const walnutSet = createWalnutTextureSet();
    walnutSet.albedo.anisotropy = maxAniso;
    walnutSet.roughness.anisotropy = maxAniso;
    walnutSet.bump.anisotropy = maxAniso;

    const meshTex = createHoneycombMeshTexture();
    meshTex.anisotropy = maxAniso;
    const fabricBump = createFabricBumpTexture();
    const backShadowTex = createBackInteriorShadowTexture();
    const backLedTex = createBackLedWashTexture();
    const wingOverlays = createWingInnerOverlays();
    const deskOverlays = createDeskTopOverlayTexture();
    const rearOverlayTex = createRearPanelOverlayTexture();
    const socketTex = createPowerSocketTexture();
    const cabinNumTex = createCabinNumberTexture("079");
    const wingFloorShadowTex = createWingFloorShadowTexture();
    const chairFloorShadowTex = createChairFloorShadowTexture();

    disposables.push(
      walnutSet.albedo,
      walnutSet.roughness,
      walnutSet.bump,
      meshTex,
      fabricBump,
      backShadowTex,
      backLedTex,
      wingOverlays.shadowTex,
      wingOverlays.glowTex,
      deskOverlays.shadowTex,
      deskOverlays.glowTex,
      rearOverlayTex,
      socketTex,
      cabinNumTex,
      wingFloorShadowTex,
      chairFloorShadowTex
    );

    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnutSet.albedo,
      roughnessMap: walnutSet.roughness,
      bumpMap: walnutSet.bump,
      bumpScale: 0.0022,
      color: new THREE.Color(0xe6d3bc),
      roughness: 0.88,
      metalness: 0.03,
    });
    const walnutCarcassMat = new THREE.MeshStandardMaterial({
      map: walnutSet.albedo,
      roughnessMap: walnutSet.roughness,
      bumpMap: walnutSet.bump,
      bumpScale: 0.0018,
      color: new THREE.Color(0xcab296),
      roughness: 0.92,
      metalness: 0.02,
    });
    const walnutInteriorMat = new THREE.MeshStandardMaterial({
      map: walnutSet.albedo,
      roughnessMap: walnutSet.roughness,
      bumpMap: walnutSet.bump,
      bumpScale: 0.002,
      color: new THREE.Color(0xf0dec6),
      roughness: 0.84,
      metalness: 0.02,
    });
    const brushedSteelMat = new THREE.MeshStandardMaterial({
      color: 0xd8dade,
      roughness: 0.32,
      metalness: 0.62,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe6e8ec,
      roughness: 0.2,
      metalness: 0.72,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4ae6a,
      roughness: 0.3,
      metalness: 0.66,
    });
    const chairPolymerMat = new THREE.MeshStandardMaterial({
      color: 0x202024,
      roughness: 0.44,
      metalness: 0.08,
    });
    const chairPadMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1e,
      roughness: 0.56,
      metalness: 0.05,
    });
    const chairSteelMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.38,
      metalness: 0.42,
    });
    const chairFabricMat = new THREE.MeshStandardMaterial({
      color: 0x1c1c20,
      bumpMap: fabricBump,
      bumpScale: 0.003,
      roughness: 0.88,
      metalness: 0.02,
    });
    const meshBackMat = new THREE.MeshStandardMaterial({
      map: meshTex,
      transparent: true,
      alphaTest: 0.08,
      opacity: 0.94,
      roughness: 0.72,
      metalness: 0.06,
      side: THREE.DoubleSide,
    });
    const ledDiffuserMat = new THREE.MeshBasicMaterial({
      color: 0xfff5e0,
    });
    const ledHousingMat = new THREE.MeshStandardMaterial({
      color: 0xc7c6c2,
      roughness: 0.34,
      metalness: 0.72,
    });
    const cableCordMat = new THREE.MeshStandardMaterial({
      color: 0xd8d3c9,
      roughness: 0.7,
      metalness: 0.02,
    });
    const notebookCoverMat = new THREE.MeshStandardMaterial({
      color: 0xe9e1d2,
      roughness: 0.82,
      metalness: 0.02,
    });
    const paperMat = new THREE.MeshStandardMaterial({
      color: 0xf7f3e9,
      roughness: 0.92,
      metalness: 0.0,
    });
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0x2f6619,
      roughness: 0.76,
      metalness: 0.02,
    });
    const socketFaceMat = new THREE.MeshStandardMaterial({
      map: socketTex,
      roughness: 0.44,
      metalness: 0.08,
    });
    const socketBodyMat = new THREE.MeshStandardMaterial({
      color: 0x242321,
      roughness: 0.46,
      metalness: 0.1,
    });
    const plaqueMat = new THREE.MeshStandardMaterial({
      map: cabinNumTex,
      roughness: 0.55,
      metalness: 0.04,
    });

    // Dynamic assembly-responsive baked shadow & 4000K glow overlay materials
    const backShadowMat = new THREE.MeshBasicMaterial({
      map: backShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.96,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const backLedMat = new THREE.MeshBasicMaterial({
      map: backLedTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.92,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const wingInnerShadowMat = new THREE.MeshBasicMaterial({
      map: wingOverlays.shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.95,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const wingInnerGlowMat = new THREE.MeshBasicMaterial({
      map: wingOverlays.glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.92,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const deskShadowMat = new THREE.MeshBasicMaterial({
      map: deskOverlays.shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.92,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const deskGlowMat = new THREE.MeshBasicMaterial({
      map: deskOverlays.glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.88,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const rearOverlayMat = new THREE.MeshBasicMaterial({
      map: rearOverlayTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.94,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const wingFloorShadowMat = new THREE.MeshBasicMaterial({
      map: wingFloorShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
    });
    const chairFloorShadowMat = new THREE.MeshBasicMaterial({
      map: chairFloorShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.95,
    });

    disposables.push(
      walnutMat,
      walnutCarcassMat,
      walnutInteriorMat,
      brushedSteelMat,
      chromeMat,
      brassMat,
      chairPolymerMat,
      chairPadMat,
      chairSteelMat,
      chairFabricMat,
      meshBackMat,
      ledDiffuserMat,
      ledHousingMat,
      cableCordMat,
      notebookCoverMat,
      paperMat,
      ribbonMat,
      socketFaceMat,
      socketBodyMat,
      plaqueMat,
      backShadowMat,
      backLedMat,
      wingInnerShadowMat,
      wingInnerGlowMat,
      deskShadowMat,
      deskGlowMat,
      rearOverlayMat,
      wingFloorShadowMat,
      chairFloorShadowMat
    );

    const makeWoodSlab = (
      w: number,
      h: number,
      d: number,
      mat: THREE.Material,
      horizontalGrain = false,
      offsetU = 0,
      offsetV = 0,
      bevel = 0.0032
    ) => {
      const geo = new RoundedBoxGeometry(w, h, d, 1, bevel);
      applyWorldWoodUVs(geo, horizontalGrain, offsetU, offsetV);
      disposables.push(geo);
      return new THREE.Mesh(geo, mat);
    };

    const root = new THREE.Group();
    scene.add(root);

    // ─── Multi-Part Grounded Studio Floor Shadows (wings move independently on explode!) ───
    const wingShadowGeo = new THREE.PlaneGeometry(0.18, 0.78);
    wingShadowGeo.rotateX(-Math.PI / 2);
    const leftWingShadow = new THREE.Mesh(wingShadowGeo, wingFloorShadowMat);
    const rightWingShadow = new THREE.Mesh(wingShadowGeo, wingFloorShadowMat);
    leftWingShadow.position.set(-0.454, 0.002, 0.0);
    rightWingShadow.position.set(0.454, 0.002, 0.0);

    const chairShadowGeo = new THREE.PlaneGeometry(1.18, 1.18);
    chairShadowGeo.rotateX(-Math.PI / 2);
    const chairShadow = new THREE.Mesh(chairShadowGeo, chairFloorShadowMat);
    chairShadow.position.set(0, 0.0025, 0.24);
    root.add(leftWingShadow, rightWingShadow, chairShadow);
    disposables.push(wingShadowGeo, chairShadowGeo);

    // ─── 1. Rounded-top curved acoustic side wings + inner 4000K sconce light & footwell AO ───
    const W = 0.88;
    const wingThick = 0.028;
    const wingDepth = 0.62;
    const wingHeight = 1.88;
    const wingGeo = createWingGeometry(wingDepth, wingHeight, wingThick);
    disposables.push(wingGeo);

    // Right inner face (-X, rotation.y = -PI/2) naturally maps u=0 -> -Z (back) and u=1 -> +Z (front).
    // Left inner face (+X, rotation.y = +PI/2) maps u=0 -> +Z (front), so left needs horizontally flipped UVs!
    const rightInnerOverlayGeo = new THREE.PlaneGeometry(wingDepth - 0.014, wingHeight - 0.12);
    const leftInnerOverlayGeo = new THREE.PlaneGeometry(wingDepth - 0.014, wingHeight - 0.12);
    const lUv = leftInnerOverlayGeo.attributes.uv;
    for (let i = 0; i < lUv.count; i++) {
      lUv.setX(i, 1 - lUv.getX(i));
    }
    lUv.needsUpdate = true;
    disposables.push(rightInnerOverlayGeo, leftInnerOverlayGeo);

    const leftWingGroup = new THREE.Group();
    leftWingGroup.position.set(-W / 2 - wingThick / 2, 0, 0);
    const leftWingMesh = new THREE.Mesh(wingGeo, walnutMat);
    leftWingGroup.add(leftWingMesh);

    // Inner face (+X) baked shadow & golden LED wash on left wing (u=0 back -> u=1 front)
    const leftInnerShadow = new THREE.Mesh(leftInnerOverlayGeo, wingInnerShadowMat);
    leftInnerShadow.rotation.y = Math.PI / 2;
    leftInnerShadow.position.set(wingThick / 2 + 0.001, (wingHeight - 0.12) / 2, 0);
    const leftInnerGlow = new THREE.Mesh(leftInnerOverlayGeo, wingInnerGlowMat);
    leftInnerGlow.rotation.y = Math.PI / 2;
    leftInnerGlow.position.set(wingThick / 2 + 0.0015, (wingHeight - 0.12) / 2, 0);
    leftWingGroup.add(leftInnerShadow, leftInnerGlow);

    // Subtle Resilience cabin number plaque on upper outer face of left wing
    const plaqueGeo = new THREE.PlaneGeometry(0.044, 0.062);
    disposables.push(plaqueGeo);
    const cabinPlaque = new THREE.Mesh(plaqueGeo, plaqueMat);
    cabinPlaque.rotation.y = -Math.PI / 2;
    cabinPlaque.position.set(-wingThick / 2 - 0.0015, 1.66, 0.2);
    leftWingGroup.add(cabinPlaque);
    root.add(leftWingGroup);

    const rightWingGroup = new THREE.Group();
    rightWingGroup.position.set(W / 2 + wingThick / 2, 0, 0);
    const rightWingMesh = new THREE.Mesh(wingGeo, walnutMat);
    rightWingGroup.add(rightWingMesh);

    // Inner face (-X) baked shadow & golden LED wash on right wing (u=0 back -> u=1 front)
    const rightInnerShadow = new THREE.Mesh(rightInnerOverlayGeo, wingInnerShadowMat);
    rightInnerShadow.rotation.y = -Math.PI / 2;
    rightInnerShadow.position.set(-wingThick / 2 - 0.001, (wingHeight - 0.12) / 2, 0);
    const rightInnerGlow = new THREE.Mesh(rightInnerOverlayGeo, wingInnerGlowMat);
    rightInnerGlow.rotation.y = -Math.PI / 2;
    rightInnerGlow.position.set(-wingThick / 2 - 0.0015, (wingHeight - 0.12) / 2, 0);
    rightWingGroup.add(rightInnerShadow, rightInnerGlow);
    root.add(rightWingGroup);

    // ─── 2. Solid beveled rear panel (grounded to floor; NO board under chair!) ───
    const backGroup = new THREE.Group();
    const backZ = -wingDepth / 2 + 0.024;
    const backPanel = makeWoodSlab(W, 1.8, 0.024, walnutInteriorMat, false, 0.17, 0.05, 0.0025);
    backPanel.position.set(0, 0.9, backZ);
    backGroup.add(backPanel);

    // Interior baked shadow + 4000K golden wash planes flush on front of back panel
    const backOverlayGeo = new THREE.PlaneGeometry(W - 0.004, 1.796);
    disposables.push(backOverlayGeo);

    const backShadowPlane = new THREE.Mesh(backOverlayGeo, backShadowMat);
    backShadowPlane.position.set(0, 0.9, backZ + 0.0128);
    const backLedPlane = new THREE.Mesh(backOverlayGeo, backLedMat);
    backLedPlane.position.set(0, 0.9, backZ + 0.0133);
    backGroup.add(backShadowPlane, backLedPlane);

    // Refined architectural flush joinery overlay on exterior rear (-Z, seen at 180° spin)
    const rearOverlayPlane = new THREE.Mesh(backOverlayGeo, rearOverlayMat);
    rearOverlayPlane.rotation.y = Math.PI;
    rearOverlayPlane.position.set(0, 0.9, backZ - 0.0128);
    backGroup.add(rearOverlayPlane);

    // Modular Indian 3-pin power socket & switch plate on lower-left back wall above desk
    const socketGeo = new RoundedBoxGeometry(0.114, 0.064, 0.012, 2, 0.0025);
    disposables.push(socketGeo);
    const socketPlate = new THREE.Mesh(socketGeo, [
      socketBodyMat,
      socketBodyMat,
      socketBodyMat,
      socketBodyMat,
      socketFaceMat,
      socketBodyMat,
    ]);
    socketPlate.position.set(-0.22, 0.845, backZ + 0.018);
    backGroup.add(socketPlate);
    root.add(backGroup);

    // ─── 3. Milled Desk Slab, Recessed Grommet, Linen Notebook & Brass-Accent Pen ───
    const deskGroup = new THREE.Group();
    const deskSlab = makeWoodSlab(W - 0.002, 0.028, 0.52, walnutMat, true, 0.08, 0.22, 0.0035);
    deskSlab.position.set(0, 0.74, -0.02);
    deskGroup.add(deskSlab);

    const deskTopOverlayGeo = new THREE.PlaneGeometry(W - 0.01, 0.51);
    deskTopOverlayGeo.rotateX(-Math.PI / 2);
    disposables.push(deskTopOverlayGeo);
    const deskShadowPlane = new THREE.Mesh(deskTopOverlayGeo, deskShadowMat);
    deskShadowPlane.position.set(0, 0.7546, -0.02);
    const deskGlowPlane = new THREE.Mesh(deskTopOverlayGeo, deskGlowMat);
    deskGlowPlane.position.set(0, 0.755, -0.02);
    deskGroup.add(deskShadowPlane, deskGlowPlane);

    // Recessed circular cable grommet (bezel ring + dark inner well + cable notch)
    const grommetRimGeo = new THREE.TorusGeometry(0.027, 0.0042, 10, 24);
    grommetRimGeo.rotateX(Math.PI / 2);
    const grommetWellGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.004, 20);
    const grommetSlotGeo = new THREE.BoxGeometry(0.018, 0.005, 0.012);
    disposables.push(grommetRimGeo, grommetWellGeo, grommetSlotGeo);
    const grommetRim = new THREE.Mesh(grommetRimGeo, chairPolymerMat);
    grommetRim.position.set(0.295, 0.755, -0.145);
    const grommetWell = new THREE.Mesh(grommetWellGeo, chairSteelMat);
    grommetWell.position.set(0.295, 0.7535, -0.145);
    const grommetSlot = new THREE.Mesh(grommetSlotGeo, socketBodyMat);
    grommetSlot.position.set(0.295, 0.7552, -0.136);
    deskGroup.add(grommetRim, grommetWell, grommetSlot);

    // Linen hardcover study notebook with Resilience olive-green ribbon bookmark & pen
    const nbGroup = new THREE.Group();
    nbGroup.position.set(-0.1, 0.754, 0.0);
    nbGroup.rotation.y = 0.09;
    const nbBotGeo = new RoundedBoxGeometry(0.22, 0.004, 0.162, 1, 0.0015);
    const nbPagesGeo = new RoundedBoxGeometry(0.208, 0.012, 0.15, 1, 0.001);
    const nbTopGeo = new RoundedBoxGeometry(0.22, 0.004, 0.162, 1, 0.0015);
    const nbSpineGeo = new RoundedBoxGeometry(0.01, 0.02, 0.162, 1, 0.003);
    const nbRibbonGeo = new THREE.BoxGeometry(0.006, 0.0015, 0.044);
    disposables.push(nbBotGeo, nbPagesGeo, nbTopGeo, nbSpineGeo, nbRibbonGeo);
    const nbBot = new THREE.Mesh(nbBotGeo, notebookCoverMat);
    nbBot.position.y = 0.002;
    const nbPages = new THREE.Mesh(nbPagesGeo, paperMat);
    nbPages.position.set(0.003, 0.01, 0);
    const nbTop = new THREE.Mesh(nbTopGeo, notebookCoverMat);
    nbTop.position.y = 0.018;
    const nbSpine = new THREE.Mesh(nbSpineGeo, notebookCoverMat);
    nbSpine.position.set(-0.106, 0.01, 0);
    const nbRibbon = new THREE.Mesh(nbRibbonGeo, ribbonMat);
    nbRibbon.position.set(0.015, 0.003, 0.088);
    nbRibbon.rotation.y = 0.16;
    nbGroup.add(nbBot, nbPages, nbTop, nbSpine, nbRibbon);
    deskGroup.add(nbGroup);

    // Sleek matte-charcoal & brushed-brass study pen
    const penGroup = new THREE.Group();
    penGroup.position.set(0.085, 0.758, 0.032);
    penGroup.rotation.y = -0.34;
    const penBarrelGeo = new THREE.CylinderGeometry(0.0042, 0.004, 0.112, 10);
    penBarrelGeo.rotateZ(Math.PI / 2);
    const penTipGeo = new THREE.ConeGeometry(0.004, 0.02, 10);
    penTipGeo.rotateZ(-Math.PI / 2);
    const penRingGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.006, 10);
    penRingGeo.rotateZ(Math.PI / 2);
    disposables.push(penBarrelGeo, penTipGeo, penRingGeo);
    const penBarrel = new THREE.Mesh(penBarrelGeo, chairPolymerMat);
    const penTip = new THREE.Mesh(penTipGeo, brassMat);
    penTip.position.x = 0.066;
    const penRing = new THREE.Mesh(penRingGeo, brassMat);
    penRing.position.x = -0.012;
    penGroup.add(penBarrel, penTip, penRing);
    deskGroup.add(penGroup);
    root.add(deskGroup);

    // ─── 4. Beveled Book Ledge + Underside L-Brackets ───
    const bookLedgeGroup = new THREE.Group();
    bookLedgeGroup.position.set(0, 1.12, -wingDepth / 2 + 0.125);
    const bookLedgeSlab = makeWoodSlab(W - 0.002, 0.022, 0.18, walnutMat, true, 0.31, 0.44, 0.003);
    bookLedgeGroup.add(bookLedgeSlab);

    const bracketVGeo = new THREE.BoxGeometry(0.012, 0.026, 0.004);
    const bracketHGeo = new THREE.BoxGeometry(0.012, 0.004, 0.028);
    disposables.push(bracketVGeo, bracketHGeo);
    [-0.385, 0.385].forEach((bx) => {
      const bv = new THREE.Mesh(bracketVGeo, brushedSteelMat);
      bv.position.set(bx, -0.022, -0.084);
      const bh = new THREE.Mesh(bracketHGeo, brushedSteelMat);
      bh.position.set(bx, -0.012, -0.072);
      bookLedgeGroup.add(bv, bh);
    });
    root.add(bookLedgeGroup);

    // ─── 5. Hollow Overhead Double-Door Locker + Euro Cup Hinges + Padlock Hasp + LED Bar ───
    const cabGroup = new THREE.Group();
    const cabBaseY = 1.32;
    const cabH = 0.48;
    const cabD = 0.34;
    const cabCenterZ = -wingDepth / 2 + 0.036 + cabD / 2;
    const cabT = 0.022;

    const cabTop = makeWoodSlab(W, cabT, cabD, walnutCarcassMat, true, 0.12, 0.08, 0.0025);
    cabTop.position.set(0, cabBaseY + cabH - cabT / 2, cabCenterZ);
    const cabBot = makeWoodSlab(W, cabT, cabD, walnutCarcassMat, true, 0.24, 0.35, 0.0025);
    cabBot.position.set(0, cabBaseY + cabT / 2, cabCenterZ);
    const cabLeft = makeWoodSlab(cabT, cabH, cabD, walnutCarcassMat, false, 0.4, 0.1, 0.002);
    cabLeft.position.set(-W / 2 + cabT / 2, cabBaseY + cabH / 2, cabCenterZ);
    const cabRight = makeWoodSlab(cabT, cabH, cabD, walnutCarcassMat, false, 0.55, 0.25, 0.002);
    cabRight.position.set(W / 2 - cabT / 2, cabBaseY + cabH / 2, cabCenterZ);
    const cabBack = makeWoodSlab(W - cabT * 2, cabH - cabT * 2, cabT, walnutCarcassMat, false, 0.3, 0.5, 0.0015);
    cabBack.position.set(0, cabBaseY + cabH / 2, cabCenterZ - cabD / 2 + cabT / 2);
    const cabShelf = makeWoodSlab(W - cabT * 2, 0.018, cabD - 0.045, walnutInteriorMat, true, 0.19, 0.61, 0.002);
    cabShelf.position.set(0, cabBaseY + cabH * 0.5, cabCenterZ - 0.012);
    cabGroup.add(cabTop, cabBot, cabLeft, cabRight, cabBack, cabShelf);

    // 4× Concealed European cup hinges visible inside open locker during explode
    const hingePlateGeo = new THREE.BoxGeometry(0.005, 0.046, 0.026);
    const hingeArmGeo = new THREE.BoxGeometry(0.022, 0.014, 0.028);
    const hingeBarrelGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.032, 8);
    disposables.push(hingePlateGeo, hingeArmGeo, hingeBarrelGeo);
    [-1, 1].forEach((side) => {
      [cabBaseY + 0.105, cabBaseY + 0.375].forEach((hy) => {
        const hg = new THREE.Group();
        const plate = new THREE.Mesh(hingePlateGeo, chromeMat);
        plate.position.set(side * (W / 2 - cabT - 0.003), hy, cabCenterZ + cabD / 2 - 0.032);
        const arm = new THREE.Mesh(hingeArmGeo, brushedSteelMat);
        arm.position.set(side * (W / 2 - cabT - 0.012), hy, cabCenterZ + cabD / 2 - 0.016);
        const barrel = new THREE.Mesh(hingeBarrelGeo, chromeMat);
        barrel.position.set(side * (W / 2 - cabT - 0.004), hy, cabCenterZ + cabD / 2 - 0.004);
        hg.add(plate, arm, barrel);
        cabGroup.add(hg);
      });
    });

    // Recessed extruded aluminum 4000K LED bar housing + frosted diffuser + tucked power cord
    const ledHousingGeo = new RoundedBoxGeometry(W - 0.1, 0.014, 0.028, 1, 0.002);
    const ledDiffuserGeo = new THREE.BoxGeometry(W - 0.115, 0.005, 0.018);
    disposables.push(ledHousingGeo, ledDiffuserGeo);
    const ledHousing = new THREE.Mesh(ledHousingGeo, ledHousingMat);
    ledHousing.position.set(0, cabBaseY - 0.005, cabCenterZ + 0.035);
    const ledStrip = new THREE.Mesh(ledDiffuserGeo, ledDiffuserMat);
    ledStrip.position.set(0, cabBaseY - 0.0105, cabCenterZ + 0.035);

    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3((W - 0.1) / 2, cabBaseY - 0.005, cabCenterZ + 0.035),
      new THREE.Vector3(W / 2 - 0.022, cabBaseY - 0.014, cabCenterZ + 0.015),
      new THREE.Vector3(W / 2 - 0.01, cabBaseY - 0.008, cabCenterZ - 0.06),
    ]);
    const cordGeo = new THREE.TubeGeometry(cordCurve, 10, 0.0024, 6, false);
    disposables.push(cordGeo);
    const ledCord = new THREE.Mesh(cordGeo, cableCordMat);
    cabGroup.add(ledHousing, ledStrip, ledCord);

    // Double doors with crisp 4mm center reveal + authentic brushed-stainless padlock hasp
    const doorGap = 0.004;
    const doorW = (W - doorGap - 0.006) / 2;
    const doorH = cabH - 0.006;

    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-W / 2 + 0.003, cabBaseY + cabH / 2, cabCenterZ + cabD / 2 + 0.011);
    const leftDoorMesh = makeWoodSlab(doorW, doorH, 0.021, walnutMat, false, 0.04, 0.12, 0.003);
    leftDoorMesh.position.set(doorW / 2, 0, 0);

    // Left door strike escutcheon + keyhole slot
    const escutcheonGeo = new RoundedBoxGeometry(0.018, 0.034, 0.006, 1, 0.002);
    const keyholeGeo = new THREE.BoxGeometry(0.004, 0.014, 0.003);
    disposables.push(escutcheonGeo, keyholeGeo);
    const leftEscutcheon = new THREE.Mesh(escutcheonGeo, brushedSteelMat);
    leftEscutcheon.position.set(doorW - 0.028, -0.056, 0.012);
    const keyhole = new THREE.Mesh(keyholeGeo, socketBodyMat);
    keyhole.position.set(doorW - 0.028, -0.056, 0.0145);
    leftDoorPivot.add(leftDoorMesh, leftEscutcheon, keyhole);

    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(W / 2 - 0.003, cabBaseY + cabH / 2, cabCenterZ + cabD / 2 + 0.011);
    const rightDoorMesh = makeWoodSlab(doorW, doorH, 0.021, walnutMat, false, 0.56, 0.34, 0.003);
    rightDoorMesh.position.set(-doorW / 2, 0, 0);

    // Right door brushed stainless padlock hasp (baseplate + cylindrical sliding bolt + staple loop)
    const latchPlateGeo = new RoundedBoxGeometry(0.044, 0.03, 0.006, 1, 0.002);
    const latchBoltGeo = new THREE.CylinderGeometry(0.0065, 0.0065, 0.036, 12);
    latchBoltGeo.rotateZ(Math.PI / 2);
    const latchLoopGeo = new THREE.TorusGeometry(0.009, 0.0026, 8, 14, Math.PI);
    disposables.push(latchPlateGeo, latchBoltGeo, latchLoopGeo);
    const latchPlate = new THREE.Mesh(latchPlateGeo, brushedSteelMat);
    latchPlate.position.set(-doorW + 0.03, -0.056, 0.012);
    const latchBolt = new THREE.Mesh(latchBoltGeo, chromeMat);
    latchBolt.position.set(-doorW + 0.024, -0.056, 0.0175);
    const latchLoop = new THREE.Mesh(latchLoopGeo, chromeMat);
    latchLoop.position.set(-doorW + 0.012, -0.056, 0.015);
    latchLoop.rotation.y = Math.PI / 2;
    rightDoorPivot.add(rightDoorMesh, latchPlate, latchBolt, latchLoop);

    cabGroup.add(leftDoorPivot, rightDoorPivot);
    root.add(cabGroup);

    // ─── 6. Countersunk Brushed-Steel Allen Furniture Fasteners (hidden until ex > 0.12) ───
    const screwShaftGeo = new THREE.CylinderGeometry(0.0036, 0.0036, 0.042, 8);
    screwShaftGeo.rotateZ(Math.PI / 2);
    const screwCapGeo = new THREE.CylinderGeometry(0.0085, 0.005, 0.007, 10);
    screwCapGeo.rotateZ(Math.PI / 2);
    const screwHexGeo = new THREE.CylinderGeometry(0.0036, 0.0036, 0.003, 6);
    screwHexGeo.rotateZ(Math.PI / 2);
    disposables.push(screwShaftGeo, screwCapGeo, screwHexGeo);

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
      const sideSign = base[0] < 0 ? -1 : 1;
      const shaft = new THREE.Mesh(screwShaftGeo, brushedSteelMat);
      const cap = new THREE.Mesh(screwCapGeo, chromeMat);
      cap.position.x = sideSign * 0.021;
      cap.scale.x = sideSign;
      const hex = new THREE.Mesh(screwHexGeo, socketBodyMat);
      hex.position.x = sideSign * 0.024;
      sg.add(shaft, cap, hex);
      sg.position.set(...base);
      sg.visible = false;
      root.add(sg);
      return sg;
    });

    // ─── 7. Sculpted Ergonomic Mesh Spine-Support Chair (NO headrest, NO board under chair!) ───
    const chairGroup = new THREE.Group();
    chairGroup.position.set(0, 0, 0.24);
    root.add(chairGroup);

    // 7a. Sculpted 5-Star Arched Cast-Nylon Base + Twin-Wheel Hooded Casters
    const chairBaseGroup = new THREE.Group();
    const hubPts = [
      new THREE.Vector2(0.032, 0.052),
      new THREE.Vector2(0.045, 0.056),
      new THREE.Vector2(0.048, 0.086),
      new THREE.Vector2(0.042, 0.114),
      new THREE.Vector2(0.032, 0.123),
      new THREE.Vector2(0.028, 0.123),
    ];
    const hubGeo = new THREE.LatheGeometry(hubPts, 18);
    const spokeGeo = createArchedBaseSpokeGeometry();
    const socketCapGeo = new THREE.CylinderGeometry(0.017, 0.019, 0.028, 12);
    const wheelGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.013, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelAxleGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.036, 10);
    wheelAxleGeo.rotateZ(Math.PI / 2);
    const casterHoodGeo = new THREE.CylinderGeometry(
      0.0275,
      0.0275,
      0.042,
      14,
      1,
      false,
      -Math.PI * 0.15,
      Math.PI * 1.3
    );
    casterHoodGeo.rotateZ(Math.PI / 2);
    const stemPinGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.022, 8);
    disposables.push(
      hubGeo,
      spokeGeo,
      socketCapGeo,
      wheelGeo,
      wheelAxleGeo,
      casterHoodGeo,
      stemPinGeo
    );

    const hub = new THREE.Mesh(hubGeo, chairPolymerMat);
    chairBaseGroup.add(hub);

    for (let i = 0; i < 5; i++) {
      const spokePivot = new THREE.Group();
      spokePivot.rotation.y = (i / 5) * Math.PI * 2 + 0.3;

      const blade = new THREE.Mesh(spokeGeo, chairPolymerMat);
      const cap = new THREE.Mesh(socketCapGeo, chairPolymerMat);
      cap.position.set(0, 0.068, 0.273);

      const pin = new THREE.Mesh(stemPinGeo, brushedSteelMat);
      pin.position.set(0, 0.052, 0.273);

      const hood = new THREE.Mesh(casterHoodGeo, chairPolymerMat);
      hood.position.set(0, 0.027, 0.273);

      const axle = new THREE.Mesh(wheelAxleGeo, chairSteelMat);
      axle.position.set(0, 0.025, 0.273);

      const wheelL = new THREE.Mesh(wheelGeo, chairPadMat);
      wheelL.position.set(-0.014, 0.025, 0.273);
      const wheelR = new THREE.Mesh(wheelGeo, chairPadMat);
      wheelR.position.set(0.014, 0.025, 0.273);

      spokePivot.add(blade, cap, pin, hood, axle, wheelL, wheelR);
      chairBaseGroup.add(spokePivot);
    }
    chairGroup.add(chairBaseGroup);

    // 7b. 3-Stage Stepped Telescopic Gas Lift + Gleaming Chrome Piston
    const liftGroup = new THREE.Group();
    const shroud1Geo = new THREE.CylinderGeometry(0.0285, 0.031, 0.082, 16);
    const shroud2Geo = new THREE.CylinderGeometry(0.0245, 0.0265, 0.072, 16);
    const shroud3Geo = new THREE.CylinderGeometry(0.0205, 0.022, 0.062, 16);
    const liftChromeGeo = new THREE.CylinderGeometry(0.0135, 0.0135, 0.14, 16);
    disposables.push(shroud1Geo, shroud2Geo, shroud3Geo, liftChromeGeo);

    const shroud1 = new THREE.Mesh(shroud1Geo, chairPolymerMat);
    shroud1.position.y = 0.145;
    const shroud2 = new THREE.Mesh(shroud2Geo, chairPolymerMat);
    shroud2.position.y = 0.205;
    const shroud3 = new THREE.Mesh(shroud3Geo, chairPolymerMat);
    shroud3.position.y = 0.258;
    const liftChrome = new THREE.Mesh(liftChromeGeo, chromeMat);
    liftChrome.position.y = 0.34;
    liftGroup.add(shroud1, shroud2, shroud3, liftChrome);
    chairGroup.add(liftGroup);

    // 7c. Sculpted Waterfall Seat Cushion + Under-Seat Pan + Tilt Box + Wide Padded Armrests
    const seatGroup = new THREE.Group();
    seatGroup.position.set(0, 0.44, 0);

    const tiltBoxGeo = new RoundedBoxGeometry(0.16, 0.044, 0.195, 2, 0.006);
    const tensionKnobGeo = new THREE.CylinderGeometry(0.023, 0.019, 0.044, 14);
    const leverRodGeo = new THREE.CylinderGeometry(0.0042, 0.0042, 0.165, 8);
    leverRodGeo.rotateZ(Math.PI / 2);
    const leverPaddleGeo = new RoundedBoxGeometry(0.052, 0.011, 0.028, 2, 0.004);
    const seatPanGeo = new RoundedBoxGeometry(0.44, 0.022, 0.42, 2, 0.01);
    const seatCushionGeo = createWaterfallSeatGeometry();
    const armLoopGeo = createErgonomicArmLoopGeometry();
    const armPadGeo = new RoundedBoxGeometry(0.044, 0.016, 0.23, 2, 0.007);
    disposables.push(
      tiltBoxGeo,
      tensionKnobGeo,
      leverRodGeo,
      leverPaddleGeo,
      seatPanGeo,
      seatCushionGeo,
      armLoopGeo,
      armPadGeo
    );

    const tiltBox = new THREE.Mesh(tiltBoxGeo, chairSteelMat);
    tiltBox.position.set(0, -0.048, -0.01);
    const tensionKnob = new THREE.Mesh(tensionKnobGeo, chairPolymerMat);
    tensionKnob.position.set(0, -0.074, -0.068);
    tensionKnob.rotation.x = 0.24;
    const leverRod = new THREE.Mesh(leverRodGeo, chairSteelMat);
    leverRod.position.set(0.115, -0.054, 0.012);
    const leverPaddle = new THREE.Mesh(leverPaddleGeo, chairPolymerMat);
    leverPaddle.position.set(0.195, -0.054, 0.012);
    leverPaddle.rotation.y = -0.18;

    const seatPan = new THREE.Mesh(seatPanGeo, chairPolymerMat);
    seatPan.position.set(0, -0.019, 0.008);
    const seatMesh = new THREE.Mesh(seatCushionGeo, chairFabricMat);
    seatMesh.position.set(0, 0.008, 0.0);

    [-1, 1].forEach((side) => {
      const armLoop = new THREE.Mesh(armLoopGeo, chairPolymerMat);
      armLoop.scale.x = side;
      const armPad = new THREE.Mesh(armPadGeo, chairPadMat);
      armPad.position.set(side * 0.258, 0.214, -0.022);
      seatGroup.add(armLoop, armPad);
    });
    seatGroup.add(tiltBox, tensionKnob, leverRod, leverPaddle, seatPan, seatMesh);
    chairGroup.add(seatGroup);

    // 7d. Sculpted Ergonomic Ribbed Mesh Backrest (matching real Resilience chair!)
    const backRestGroup = new THREE.Group();
    backRestGroup.position.set(0, 0.72, 0.21);

    const backFrameGeo = createSculptedBackFrameGeometry();
    disposables.push(backFrameGeo);
    const backFrame = new THREE.Mesh(backFrameGeo, chairPolymerMat);
    backRestGroup.add(backFrame);

    // Tiny recessed brushed-silver brand badge accent on lower polymer skirt
    const badgeGeo = new RoundedBoxGeometry(0.024, 0.0065, 0.003, 1, 0.001);
    disposables.push(badgeGeo);
    const badgeMesh = new THREE.Mesh(badgeGeo, brushedSteelMat);
    badgeMesh.position.set(0, -0.188, backSurfaceZ(0, -0.188) + 0.0135);
    backRestGroup.add(badgeMesh);

    // Curved breathable dark honeycomb mesh inside cutout
    const meshPlaneGeo = new THREE.PlaneGeometry(0.4, 0.36, 12, 12);
    const mPos = meshPlaneGeo.attributes.position;
    for (let i = 0; i < mPos.count; i++) {
      const px = mPos.getX(i);
      const py = mPos.getY(i);
      mPos.setZ(i, backSurfaceZ(px, py + 0.028) - 0.002);
    }
    meshPlaneGeo.computeVertexNormals();
    disposables.push(meshPlaneGeo);
    const meshPlane = new THREE.Mesh(meshPlaneGeo, meshBackMat);
    meshPlane.position.y = 0.028;
    backRestGroup.add(meshPlane);

    // 9 Sleek Curved Horizontal Lumbar Louver Ribs across backrest rear
    const baseRibGeo = new THREE.BoxGeometry(0.39, 0.0115, 0.0085, 12, 1, 1);
    const rPos = baseRibGeo.attributes.position;
    for (let i = 0; i < rPos.count; i++) {
      const rx = rPos.getX(i);
      rPos.setZ(i, rPos.getZ(i) - rx * rx * 0.34);
    }
    baseRibGeo.computeVertexNormals();
    disposables.push(baseRibGeo);

    const ribHeights = [-0.132, -0.102, -0.072, -0.042, -0.012, 0.018, 0.048, 0.088, 0.134];
    ribHeights.forEach((ry) => {
      const t = (ry + 0.23) / 0.46;
      const widthScale = (0.36 + t * 0.048) / 0.39;
      const rib = new THREE.Mesh(baseRibGeo, chairPolymerMat);
      rib.scale.x = widthScale;
      rib.position.set(0, ry, backSurfaceZ(0, ry) + 0.0085);
      backRestGroup.add(rib);
    });

    // Sculpted Curved Lower Spine Arch + Twin Side Hip Brackets anchoring into tilt mechanism
    const spineShape = new THREE.Shape();
    spineShape.moveTo(0.012, -0.165);
    spineShape.quadraticCurveTo(0.022, -0.255, -0.025, -0.305);
    spineShape.lineTo(-0.185, -0.325);
    spineShape.lineTo(-0.185, -0.302);
    spineShape.lineTo(-0.036, -0.285);
    spineShape.quadraticCurveTo(-0.006, -0.24, -0.012, -0.165);
    spineShape.closePath();
    const spineGeo = new THREE.ExtrudeGeometry(spineShape, {
      depth: 0.068,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 2,
      curveSegments: 10,
    });
    spineGeo.rotateY(-Math.PI / 2);
    spineGeo.translate(0.034, 0, 0);
    disposables.push(spineGeo);
    const spineMesh = new THREE.Mesh(spineGeo, chairPolymerMat);
    backRestGroup.add(spineMesh);

    // Twin sleek outer side hip struts linking backrest waist down to seat shell
    const strutCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.194, -0.155, backSurfaceZ(0.194, -0.155) + 0.005),
      new THREE.Vector3(0.206, -0.235, -0.01),
      new THREE.Vector3(0.188, -0.295, -0.095),
    ]);
    const strutGeo = new THREE.TubeGeometry(strutCurve, 14, 0.013, 8, false);
    disposables.push(strutGeo);
    [-1, 1].forEach((side) => {
      const strut = new THREE.Mesh(strutGeo, chairPolymerMat);
      strut.scale.x = side;
      backRestGroup.add(strut);
    });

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
    let introActive = false;
    let introElapsedMs = 0;

    const draw = (now: number) => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (cancelled || contextLost || !isVisible || !isTabActive) return;

      const rawDtMs = Math.max(1, now - lastNow);
      const dt = Math.min(0.05, rawDtMs / 1000);
      lastNow = now;
      const p = progress.get();
      const desktop = desktopRef.current;

      // Frame-drop-proof 2-turn intro spin:
      // Frame 1 paints the assembled pose synchronously (zero blank flash).
      // From Frame 2 onward, introElapsedMs advances by clamped frame steps (<= 28ms),
      // so initial WebGL shader compilation or hydration can NEVER swallow the spin!
      let introYaw = 0;
      let introPulse = 0;
      if (firstPainted && introPending) {
        introPending = false;
        introActive = true;
        introElapsedMs = 0;
      } else if (introActive) {
        introElapsedMs += Math.min(rawDtMs, 28);
        if (introElapsedMs < INTRO_DURATION_MS) {
          const t = introElapsedMs / INTRO_DURATION_MS;
          const eased = 1 - Math.pow(1 - t, 2.35);
          introYaw = (1 - eased) * -Math.PI * 2 * INTRO_TURNS;
          introPulse = Math.sin(t * Math.PI) * 0.08;
        } else {
          introActive = false;
          introYaw = 0;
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

      // Horizontal glide across world space (RIGHT -> LEFT) synchronized with full 360° turn.
      // During explode (ex > 0), gently step inward & scale down so the raised locker, curved wing
      // tops, opened doors, and Allen fasteners stay framed with generous breathing room on every viewport.
      const vw = window.innerWidth;
      const glideT = smoothstep(0.52, 0.78, p);
      const rightBase = desktop ? (vw < 1180 ? 0.9 : vw < 1380 ? 0.98 : 1.04) : 0;
      const rightX = desktop ? rightBase - ex * 0.16 : 0;
      const leftX = desktop ? (vw < 1180 ? -0.92 : vw < 1380 ? -0.98 : -1.04) : 0;
      root.position.x = rightX + (leftX - rightX) * glideT;
      root.position.y = (desktop ? 0.02 : 0.02) + ex * 0.06;

      const spinArc = Math.sin(glideT * Math.PI);
      const exScale = 1 - ex * 0.16;
      const landScale = (1 + glideT * 0.05 - spinArc * 0.06) * exScale;
      root.scale.setScalar(landScale);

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

      // Assembly-responsive lighting: shadows & LED spill fade cleanly to zero on detached wings
      // so exploded panels read as pure solid walnut slabs with zero rectangular light patch
      const enclosedFactor = Math.max(0.12, 1 - ex * 0.88);
      const wingEnclosed = Math.max(0, 1 - ex * 1.4);
      const ledBoost = 1 + glideT * 0.14;
      backShadowMat.opacity = 0.96 * enclosedFactor;
      wingInnerShadowMat.opacity = 0.95 * wingEnclosed;
      deskShadowMat.opacity = 0.92 * enclosedFactor;
      backLedMat.opacity = 0.92 * enclosedFactor * ledBoost;
      wingInnerGlowMat.opacity = 0.92 * wingEnclosed * ledBoost;
      deskGlowMat.opacity = 0.88 * enclosedFactor * ledBoost;

      // Balanced mechanical sub-assembly displacements (crisp separation, zero viewport clipping)
      const wingX = W / 2 + wingThick / 2 + ex * 0.28;
      leftWingGroup.position.x = -wingX;
      rightWingGroup.position.x = wingX;
      leftWingShadow.position.x = -wingX;
      rightWingShadow.position.x = wingX;
      wingFloorShadowMat.opacity = 0.9 * (1 - ex * 0.25) * (1 - spinArc * 0.15);

      backGroup.position.z = -ex * 0.2;
      deskGroup.position.z = ex * 0.28;
      bookLedgeGroup.position.set(0, 1.12 + ex * 0.06, -wingDepth / 2 + 0.125 + ex * 0.2);
      cabGroup.position.y = ex * 0.22;
      cabGroup.position.z = -ex * 0.06;
      leftDoorPivot.rotation.y = -ex * 1.18;
      rightDoorPivot.rotation.y = ex * 1.18;

      chairGroup.position.z = 0.24 + ex * 0.18;
      chairShadow.position.z = chairGroup.position.z;
      chairShadow.scale.setScalar(1 - spinArc * 0.1);
      chairFloorShadowMat.opacity = 0.95 * (1 - ex * 0.25) * (1 - spinArc * 0.12);

      chairBaseGroup.position.y = -ex * 0.03;
      liftGroup.position.y = 0;
      seatGroup.position.y = 0.44 + ex * 0.08;
      backRestGroup.position.y = 0.72 + ex * 0.15;
      backRestGroup.position.z = 0.21 + ex * 0.14;

      for (let i = 0; i < screws.length; i++) {
        const s = screws[i];
        const { base, delta } = screwSpecs[i];
        s.position.set(
          base[0] + delta[0] * 0.82 * ex,
          base[1] + delta[1] * 0.76 * ex,
          base[2] + delta[2] * ex
        );
        const show = ex > 0.12;
        s.visible = show;
        if (show) {
          s.scale.setScalar(Math.min(1, (ex - 0.12) * 4));
        }
      }

      camera.lookAt(0, desktop ? 0.95 : 0.94, 0);
      renderer.render(scene, camera);

      if (!firstPainted) {
        firstPainted = true;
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

      if (vwChanged || dimChanged) {
        // Match CSS @media (min-width: 1024px) exactly — avoids 6px scrollbar mismatch
        desktopRef.current = vw >= 1024;
        const aspect = w / h;
        camera.position.z = desktopRef.current ? getDesktopCameraZ(vw, aspect) : 4.75;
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
      scene.environment = null;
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
