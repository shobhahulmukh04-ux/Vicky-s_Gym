import * as THREE from 'three';
import {
  LOADOUT_PRESETS,
  PLATE_SPECS,
  type LoadoutPreset,
  type PlateSpec,
  type PlateWeightKg,
} from '@/lib/forge';

interface AnimatedPlate {
  group: THREE.Group;
  side: -1 | 1;
  targetX: number;
  targetScale: number;
  visible: boolean;
}

export interface OlympicBarbellRig {
  root: THREE.Group;
  setPreset: (preset: LoadoutPreset) => void;
  setExploded: (exploded: boolean) => void;
  update: (dt: number) => boolean;
  dispose: () => void;
}

/** Procedural diamond-knurling bump texture for the Olympic barbell shaft */
function createKnurlTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);

    // Draw knurled grip sections (center + left + right) with clean IPF smooth rings
    const drawKnurlBand = (yStart: number, yEnd: number) => {
      ctx.strokeStyle = '#d4d4d4';
      ctx.lineWidth = 1.4;
      for (let x = -h; x < w + h; x += 6) {
        ctx.beginPath();
        ctx.moveTo(x, yStart);
        ctx.lineTo(x + (yEnd - yStart), yEnd);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x, yEnd);
        ctx.lineTo(x + (yEnd - yStart), yStart);
        ctx.stroke();
      }
      ctx.strokeStyle = '#383838';
      ctx.lineWidth = 0.8;
      for (let x = -h + 3; x < w + h; x += 6) {
        ctx.beginPath();
        ctx.moveTo(x, yStart);
        ctx.lineTo(x + (yEnd - yStart), yEnd);
        ctx.stroke();
      }
    };

    // Along shaft length (V axis)
    drawKnurlBand(8, 42);
    drawKnurlBand(45, 55);
    drawKnurlBand(59, 69); // Center knurl
    drawKnurlBand(73, 83);
    drawKnurlBand(86, 120);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(6, 1);
  return tex;
}

/** Procedural ribbed chrome sleeve texture */
function createSleeveGrooveTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#909090';
    ctx.fillRect(0, 0, 128, 256);
    for (let y = 0; y < 256; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? '#d8d8d8' : '#585858';
      ctx.fillRect(0, y, 128, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 5);
  return tex;
}

/** Draw crisp curved lettering along an upper or lower circular arc */
function drawArcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  centerAngle: number,
  letterSpacingRad: number,
  bottomArc = false
) {
  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth = widths.reduce((sum, w) => sum + w, 0);
  const totalArc = totalWidth / radius + Math.max(0, chars.length - 1) * letterSpacingRad;

  let angle = bottomArc ? centerAngle + totalArc / 2 : centerAngle - totalArc / 2;

  for (let i = 0; i < chars.length; i++) {
    const charArc = widths[i] / radius;
    const midAngle = bottomArc ? angle - charArc / 2 : angle + charArc / 2;

    ctx.save();
    ctx.translate(cx + Math.cos(midAngle) * radius, cy + Math.sin(midAngle) * radius);
    ctx.rotate(bottomArc ? midAngle - Math.PI / 2 : midAngle + Math.PI / 2);
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();

    angle = bottomArc
      ? angle - charArc - letterSpacingRad
      : angle + charArc + letterSpacingRad;
  }
}

/** Procedural competition weight plate embossed face texture (1024px, zero rim clipping) */
function createPlateFaceTexture(spec: PlateSpec): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    // Base cast-iron tone matching calibrated IPF plate color
    ctx.fillStyle = spec.hexColor;
    ctx.fillRect(0, 0, size, size);

    // Subtle radial brushed metallic sheen across recessed dish
    const grad = ctx.createRadialGradient(cx, cy, size * 0.12, cx, cy, size * 0.5);
    grad.addColorStop(0, 'rgba(255,255,255,0.12)');
    grad.addColorStop(0.32, 'rgba(0,0,0,0.12)');
    grad.addColorStop(0.76, 'rgba(255,255,255,0.05)');
    grad.addColorStop(0.92, 'rgba(0,0,0,0.22)');
    grad.addColorStop(1, 'rgba(0,0,0,0.38)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Precision outer dish machined groove rings
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.455, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(0,0,0,0.34)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.435, 0, Math.PI * 2);
    ctx.stroke();

    // Fine inner calibration ring
    ctx.strokeStyle =
      spec.weightKg === 15 || spec.weightKg === 5
        ? 'rgba(17,17,17,0.24)'
        : 'rgba(255,255,255,0.20)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.215, 0, Math.PI * 2);
    ctx.stroke();

    // Inner machined steel collar ring
    ctx.fillStyle = '#C4C0B8';
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.168, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#383633';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.168, 0, Math.PI * 2);
    ctx.stroke();

    // Precision hex bolts around steel hub
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bx = cx + Math.cos(a) * (size * 0.128);
      const by = cy + Math.sin(a) * (size * 0.128);
      ctx.fillStyle = '#4B4944';
      ctx.beginPath();
      ctx.arc(bx, by, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.beginPath();
      ctx.arc(bx - 2, by - 2, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center bore dark ring
    ctx.fillStyle = '#0D0B0C';
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.075, 0, Math.PI * 2);
    ctx.fill();

    // Crisp embossed curved brand lettering (upper arc) & calibrated weight (lower arc)
    ctx.fillStyle = spec.accentHex;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Top primary wordmark — safely inside 0.345 * size radius (zero rim clipping)
    ctx.font = '800 72px "Barlow Condensed", "Helvetica Neue", Arial, sans-serif';
    drawArcText(ctx, 'SYRO', cx, cy, size * 0.335, -Math.PI / 2, 0.042, false);

    // Secondary calibration micro-arc right below SYRO
    ctx.save();
    ctx.globalAlpha = 0.86;
    ctx.font = '600 22px "JetBrains Mono", monospace';
    drawArcText(ctx, 'CALIBRATED · MUMBAI', cx, cy, size * 0.258, -Math.PI / 2, 0.014, false);
    ctx.restore();

    // Bottom calibrated weight callout (large, bold, safely inside dish bounds)
    ctx.font = '800 94px "Barlow Condensed", "Helvetica Neue", Arial, sans-serif';
    ctx.fillText(spec.label, cx, cy + size * 0.31);

    // Subtle precision side weight stamps (9 o'clock & 3 o'clock)
    ctx.font = '700 40px "JetBrains Mono", monospace';
    ctx.fillText(`${spec.weightKg}`, cx - size * 0.315, cy);
    ctx.fillText(`${spec.weightKg}`, cx + size * 0.315, cy);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Procedural smoked-oak center plank texture for the lifting platform */
function createPlatformOakTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#3C2B1E';
    ctx.fillRect(0, 0, 512, 512);

    // Plank strips
    const plankCount = 8;
    const plankW = 512 / plankCount;
    for (let i = 0; i < plankCount; i++) {
      const shade = 48 + ((i * 19) % 24);
      ctx.fillStyle = `rgb(${shade + 16}, ${shade + 2}, ${shade - 10})`;
      ctx.fillRect(i * plankW + 1, 0, plankW - 2, 512);

      // Subtle wood grain streaks
      ctx.strokeStyle = 'rgba(18, 12, 8, 0.22)';
      ctx.lineWidth = 1;
      for (let g = 0; g < 14; g++) {
        const gx = i * plankW + 4 + ((g * 7 + i * 3) % (plankW - 8));
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.bezierCurveTo(gx + 3, 170, gx - 3, 340, gx, 512);
        ctx.stroke();
      }
    }

    // Center dark hairline stencil emblem
    ctx.strokeStyle = 'rgba(244, 241, 234, 0.14)';
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 44, 424, 424);

    ctx.fillStyle = 'rgba(246, 245, 242, 0.26)';
    ctx.textAlign = 'center';
    ctx.font = '700 30px "Barlow Condensed", Arial, sans-serif';
    ctx.fillText('SYRO INNOVATIVE FITNESS', 256, 448);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Procedural black vulcanized rubber side mat texture with fine speckles */
function createRubberMatTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#141413';
    ctx.fillRect(0, 0, 256, 256);

    // Deterministic speckles (no flickering randomness)
    let seed = 2026049;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let i = 0; i < 650; i++) {
      const x = rand() * 256;
      const y = rand() * 256;
      const r = 0.7 + rand() * 1.4;
      const isEmber = rand() > 0.91;
      ctx.fillStyle = isEmber ? 'rgba(232, 76, 30, 0.34)' : 'rgba(246, 245, 242, 0.08)';
      ctx.fillRect(x, y, r, r);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Procedural soft radial contact shadow plane texture */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 256);
    const drawBlob = (cx: number, cy: number, rx: number, ry: number, alpha: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      grad.addColorStop(0, `rgba(0, 0, 0, ${alpha})`);
      grad.addColorStop(0.55, `rgba(0, 0, 0, ${alpha * 0.45})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    // Center shaft shadow + left/right plate stack & rack cradle shadows
    drawBlob(256, 128, 220, 42, 0.62);
    drawBlob(112, 128, 86, 66, 0.78);
    drawBlob(400, 128, 86, 66, 0.78);
  }
  return new THREE.CanvasTexture(canvas);
}

/** Build beveled competition plate geometry using LatheGeometry */
function createCompetitionPlateMesh(
  spec: PlateSpec,
  faceTex: THREE.CanvasTexture,
  geometriesToDispose: THREE.BufferGeometry[],
  materialsToDispose: THREE.Material[]
): THREE.Group {
  const plateGroup = new THREE.Group();
  const halfT = spec.thickness * 0.5;
  const r = spec.radius;
  const innerBore = 0.052;
  const dishFlatEnd = r * 0.845;
  const lipStart = r * 0.895;
  const bevel = 0.008;

  // Flat inner dish + crisp stepped raised outer rim so embossed face disc NEVER clips
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(innerBore, -halfT * 0.84),
    new THREE.Vector2(dishFlatEnd, -halfT * 0.84),
    new THREE.Vector2(lipStart, -halfT),
    new THREE.Vector2(r - bevel, -halfT),
    new THREE.Vector2(r, -halfT + bevel),
    new THREE.Vector2(r, halfT - bevel),
    new THREE.Vector2(r - bevel, halfT),
    new THREE.Vector2(lipStart, halfT),
    new THREE.Vector2(dishFlatEnd, halfT * 0.84),
    new THREE.Vector2(innerBore, halfT * 0.84),
  ];

  const rimGeo = new THREE.LatheGeometry(profile, 64);
  rimGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(rimGeo);

  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(spec.hexColor),
    metalness: 0.4,
    roughness: 0.44,
  });
  materialsToDispose.push(rimMat);

  const rimMesh = new THREE.Mesh(rimGeo, rimMat);
  rimMesh.castShadow = true;
  rimMesh.receiveShadow = true;
  plateGroup.add(rimMesh);

  // Embossed front & back textured discs seated cleanly inside flat dish recess
  const faceGeo = new THREE.CircleGeometry(r * 0.842, 64);
  geometriesToDispose.push(faceGeo);

  const faceMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: faceTex,
    metalness: 0.34,
    roughness: 0.4,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  materialsToDispose.push(faceMat);

  const rightFace = new THREE.Mesh(faceGeo, faceMat);
  rightFace.rotation.y = Math.PI / 2;
  rightFace.position.x = halfT * 0.855;
  plateGroup.add(rightFace);

  const leftFace = new THREE.Mesh(faceGeo, faceMat);
  leftFace.rotation.y = -Math.PI / 2;
  leftFace.position.x = -halfT * 0.855;
  plateGroup.add(leftFace);

  // Machined inner steel hub sleeve
  const hubGeo = new THREE.CylinderGeometry(0.068, 0.068, spec.thickness * 0.94, 24);
  hubGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(hubGeo);

  const hubMat = new THREE.MeshStandardMaterial({
    color: 0xc2beb6,
    metalness: 0.92,
    roughness: 0.22,
  });
  materialsToDispose.push(hubMat);

  const hubMesh = new THREE.Mesh(hubGeo, hubMat);
  plateGroup.add(hubMesh);

  return plateGroup;
}

/** Build forged quick-lock competition clamp collar */
function createQuickLockCollar(
  side: -1 | 1,
  geometriesToDispose: THREE.BufferGeometry[],
  materialsToDispose: THREE.Material[]
): THREE.Group {
  const collar = new THREE.Group();

  const bodyGeo = new THREE.CylinderGeometry(0.078, 0.078, 0.052, 32);
  bodyGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(bodyGeo);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a18,
    metalness: 0.72,
    roughness: 0.32,
  });
  materialsToDispose.push(bodyMat);

  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.castShadow = true;
  collar.add(body);

  // Anodized Imperial Bordeaux & Champagne Bronze trim ring
  const ringGeo = new THREE.TorusGeometry(0.079, 0.006, 12, 32);
  ringGeo.rotateY(Math.PI / 2);
  geometriesToDispose.push(ringGeo);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xc8a97e,
    metalness: 0.72,
    roughness: 0.24,
  });
  materialsToDispose.push(ringMat);

  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.x = side * 0.012;
  collar.add(ring);

  // Machined aluminum cam latch lever
  const leverGeo = new THREE.BoxGeometry(0.022, 0.075, 0.028);
  geometriesToDispose.push(leverGeo);

  const leverMat = new THREE.MeshStandardMaterial({
    color: 0xd8dce4,
    metalness: 0.92,
    roughness: 0.2,
  });
  materialsToDispose.push(leverMat);

  const lever = new THREE.Mesh(leverGeo, leverMat);
  lever.position.set(0, 0.088, 0.014);
  lever.rotation.z = side * -0.18;
  collar.add(lever);

  return collar;
}

/** Build heavy-duty steel floor rack cradle holding the barbell */
function createRackCradle(
  xPos: number,
  geometriesToDispose: THREE.BufferGeometry[],
  materialsToDispose: THREE.Material[]
): THREE.Group {
  const cradle = new THREE.Group();
  cradle.position.set(xPos, 0, 0);

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x1c1c1a,
    metalness: 0.78,
    roughness: 0.38,
  });
  const linerMat = new THREE.MeshStandardMaterial({
    color: 0xe84c1e,
    metalness: 0.3,
    roughness: 0.48,
  });
  materialsToDispose.push(steelMat, linerMat);

  // Heavy base footplate resting firmly on platform (y = 0)
  const footGeo = new THREE.BoxGeometry(0.14, 0.026, 0.44);
  geometriesToDispose.push(footGeo);
  const foot = new THREE.Mesh(footGeo, steelMat);
  foot.position.y = 0.013;
  foot.castShadow = true;
  foot.receiveShadow = true;
  cradle.add(foot);

  // Twin vertical gusset pillars
  const pillarGeo = new THREE.BoxGeometry(0.075, 0.44, 0.075);
  geometriesToDispose.push(pillarGeo);
  const pillar = new THREE.Mesh(pillarGeo, steelMat);
  pillar.position.y = 0.23;
  pillar.castShadow = true;
  pillar.receiveShadow = true;
  cradle.add(pillar);

  // Diagonal stabilizer brace
  const braceGeo = new THREE.BoxGeometry(0.055, 0.28, 0.045);
  geometriesToDispose.push(braceGeo);
  const braceF = new THREE.Mesh(braceGeo, steelMat);
  braceF.position.set(0, 0.13, 0.11);
  braceF.rotation.x = 0.55;
  cradle.add(braceF);

  const braceB = new THREE.Mesh(braceGeo, steelMat);
  braceB.position.set(0, 0.13, -0.11);
  braceB.rotation.x = -0.55;
  cradle.add(braceB);

  // U-shaped J-cup saddle with UHMW Ember pad
  const saddleBaseGeo = new THREE.BoxGeometry(0.09, 0.024, 0.14);
  const saddleLipGeo = new THREE.BoxGeometry(0.09, 0.068, 0.022);
  const padGeo = new THREE.BoxGeometry(0.094, 0.014, 0.11);
  geometriesToDispose.push(saddleBaseGeo, saddleLipGeo, padGeo);

  const saddleBase = new THREE.Mesh(saddleBaseGeo, steelMat);
  saddleBase.position.y = 0.44;
  cradle.add(saddleBase);

  const lipFront = new THREE.Mesh(saddleLipGeo, steelMat);
  lipFront.position.set(0, 0.47, 0.062);
  cradle.add(lipFront);

  const lipBack = new THREE.Mesh(saddleLipGeo, steelMat);
  lipBack.position.set(0, 0.47, -0.062);
  cradle.add(lipBack);

  const pad = new THREE.Mesh(padGeo, linerMat);
  pad.position.y = 0.456;
  cradle.add(pad);

  return cradle;
}

/**
 * Builds the complete composite 10-part procedural Olympic Barbell & Lifting Platform rig.
 * Zero external fetches, full disposal tracking, smooth damped transitions.
 */
export function buildOlympicBarbellRig(): OlympicBarbellRig {
  const root = new THREE.Group();
  const geometriesToDispose: THREE.BufferGeometry[] = [];
  const materialsToDispose: THREE.Material[] = [];
  const texturesToDispose: THREE.Texture[] = [];

  // Shared procedural textures
  const knurlTex = createKnurlTexture();
  const sleeveGrooveTex = createSleeveGrooveTexture();
  const oakTex = createPlatformOakTexture();
  const rubberTex = createRubberMatTexture();
  const contactShadowTex = createContactShadowTexture();
  texturesToDispose.push(knurlTex, sleeveGrooveTex, oakTex, rubberTex, contactShadowTex);

  const plateFaceTextures: Record<PlateWeightKg, THREE.CanvasTexture> = {
    25: createPlateFaceTexture(PLATE_SPECS[25]),
    20: createPlateFaceTexture(PLATE_SPECS[20]),
    15: createPlateFaceTexture(PLATE_SPECS[15]),
    10: createPlateFaceTexture(PLATE_SPECS[10]),
    5: createPlateFaceTexture(PLATE_SPECS[5]),
  };
  Object.values(plateFaceTextures).forEach((t) => texturesToDispose.push(t));

  // 1. Grounded Competition Lifting Platform (y = 0 top surface)
  const platformGroup = new THREE.Group();
  const platformThickness = 0.08;

  const oakDeckGeo = new THREE.BoxGeometry(1.56, platformThickness, 1.85);
  const oakMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: oakTex,
    roughness: 0.54,
    metalness: 0.06,
  });
  geometriesToDispose.push(oakDeckGeo);
  materialsToDispose.push(oakMat);
  const oakDeck = new THREE.Mesh(oakDeckGeo, oakMat);
  oakDeck.position.y = -platformThickness / 2;
  oakDeck.receiveShadow = true;
  platformGroup.add(oakDeck);

  const sideMatGeo = new THREE.BoxGeometry(1.05, platformThickness, 1.85);
  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: rubberTex,
    roughness: 0.86,
    metalness: 0.04,
  });
  geometriesToDispose.push(sideMatGeo);
  materialsToDispose.push(rubberMat);

  const leftRubber = new THREE.Mesh(sideMatGeo, rubberMat);
  leftRubber.position.set(-1.305, -platformThickness / 2, 0);
  leftRubber.receiveShadow = true;
  platformGroup.add(leftRubber);

  const rightRubber = new THREE.Mesh(sideMatGeo, rubberMat);
  rightRubber.position.set(1.305, -platformThickness / 2, 0);
  rightRubber.receiveShadow = true;
  platformGroup.add(rightRubber);

  // Anodized steel perimeter frame around lifting platform
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x262623,
    metalness: 0.82,
    roughness: 0.34,
  });
  materialsToDispose.push(trimMat);
  const frameLongGeo = new THREE.BoxGeometry(3.74, 0.09, 0.045);
  const frameSideGeo = new THREE.BoxGeometry(0.045, 0.09, 1.89);
  geometriesToDispose.push(frameLongGeo, frameSideGeo);

  const trimFront = new THREE.Mesh(frameLongGeo, trimMat);
  trimFront.position.set(0, -0.04, 0.945);
  platformGroup.add(trimFront);

  const trimBack = new THREE.Mesh(frameLongGeo, trimMat);
  trimBack.position.set(0, -0.04, -0.945);
  platformGroup.add(trimBack);

  const trimLeft = new THREE.Mesh(frameSideGeo, trimMat);
  trimLeft.position.set(-1.85, -0.04, 0);
  platformGroup.add(trimLeft);

  const trimRight = new THREE.Mesh(frameSideGeo, trimMat);
  trimRight.position.set(1.85, -0.04, 0);
  platformGroup.add(trimRight);

  // Soft grounded contact shadow sitting 2mm above platform surface
  const shadowPlaneGeo = new THREE.PlaneGeometry(3.3, 1.35);
  const shadowPlaneMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  geometriesToDispose.push(shadowPlaneGeo);
  materialsToDispose.push(shadowPlaneMat);
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.015;
  platformGroup.add(shadowPlane);

  root.add(platformGroup);

  // 2. Heavy-Duty Floor Rack Cradles (left & right)
  root.add(createRackCradle(-0.62, geometriesToDispose, materialsToDispose));
  root.add(createRackCradle(0.62, geometriesToDispose, materialsToDispose));

  // 3. Olympic Barbell Assembly (resting solidly inside J-cup cradles at y = 0.486)
  const barY = 0.486;
  const barbellGroup = new THREE.Group();
  barbellGroup.position.y = barY;
  root.add(barbellGroup);

  // 3a. Knurled Chrome Steel Shaft (28mm scaled to scene units)
  const shaftGeo = new THREE.CylinderGeometry(0.022, 0.022, 1.72, 32);
  shaftGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(shaftGeo);

  const shaftMat = new THREE.MeshStandardMaterial({
    color: 0xd8d5ce,
    metalness: 0.94,
    roughness: 0.26,
    bumpMap: knurlTex,
    bumpScale: 0.0045,
    roughnessMap: knurlTex,
  });
  materialsToDispose.push(shaftMat);

  const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
  shaftMesh.castShadow = true;
  barbellGroup.add(shaftMesh);

  // 3b. Machined Brass Sleeve Bushings & Stepped Flanges
  const flangeProfile = [
    new THREE.Vector2(0.022, -0.03),
    new THREE.Vector2(0.044, -0.03),
    new THREE.Vector2(0.056, -0.018),
    new THREE.Vector2(0.056, 0.018),
    new THREE.Vector2(0.044, 0.026),
    new THREE.Vector2(0.036, 0.026),
  ];
  const flangeGeo = new THREE.LatheGeometry(flangeProfile, 36);
  flangeGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(flangeGeo);

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4a853,
    metalness: 0.92,
    roughness: 0.22,
  });
  materialsToDispose.push(brassMat);

  const leftFlange = new THREE.Mesh(flangeGeo, brassMat);
  leftFlange.position.x = -0.84;
  barbellGroup.add(leftFlange);

  const rightFlange = new THREE.Mesh(flangeGeo, brassMat);
  rightFlange.position.x = 0.84;
  rightFlange.rotation.y = Math.PI;
  barbellGroup.add(rightFlange);

  // 3c. Ribbed Rotating Chrome Olympic Sleeves
  const sleeveGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.64, 36);
  sleeveGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(sleeveGeo);

  const sleeveMat = new THREE.MeshStandardMaterial({
    color: 0xe6e4de,
    metalness: 0.96,
    roughness: 0.16,
    bumpMap: sleeveGrooveTex,
    bumpScale: 0.002,
  });
  materialsToDispose.push(sleeveMat);

  const leftSleeve = new THREE.Mesh(sleeveGeo, sleeveMat);
  leftSleeve.position.x = -1.18;
  leftSleeve.castShadow = true;
  barbellGroup.add(leftSleeve);

  const rightSleeve = new THREE.Mesh(sleeveGeo, sleeveMat);
  rightSleeve.position.x = 1.18;
  rightSleeve.castShadow = true;
  barbellGroup.add(rightSleeve);

  // End-cap machined branding discs on sleeve tips
  const capGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.012, 24);
  capGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(capGeo);
  const capMat = new THREE.MeshStandardMaterial({
    color: 0x721b2e,
    metalness: 0.68,
    roughness: 0.24,
  });
  materialsToDispose.push(capMat);

  const leftCap = new THREE.Mesh(capGeo, capMat);
  leftCap.position.x = -1.502;
  barbellGroup.add(leftCap);

  const rightCap = new THREE.Mesh(capGeo, capMat);
  rightCap.position.x = 1.502;
  barbellGroup.add(rightCap);

  // 3d. Forged Quick-Lock Competition Collars
  const leftCollar = createQuickLockCollar(-1, geometriesToDispose, materialsToDispose);
  const rightCollar = createQuickLockCollar(1, geometriesToDispose, materialsToDispose);
  barbellGroup.add(leftCollar);
  barbellGroup.add(rightCollar);

  // 3e. Dynamic Plate Pool Container (rebuilt cleanly per preset with animated slide-in from outer sleeve)
  const platesContainer = new THREE.Group();
  barbellGroup.add(platesContainer);

  let activePlates: AnimatedPlate[] = [];
  let currentPreset: LoadoutPreset = LOADOUT_PRESETS[2]; // Default 140kg "Serious Iron"
  let isExploded = false;
  let collarTargetX = 1.14;
  let sleeveTargetOffset = 0;

  const plateCache = new Map<string, THREE.Group>();

  function getOrBuildPlateInstance(
    weightKg: PlateWeightKg,
    slotKey: string
  ): { group: THREE.Group; isNew: boolean } {
    const key = `${weightKg}-${slotKey}`;
    const existing = plateCache.get(key);
    if (existing) return { group: existing, isNew: false };
    const mesh = createCompetitionPlateMesh(
      PLATE_SPECS[weightKg],
      plateFaceTextures[weightKg],
      geometriesToDispose,
      materialsToDispose
    );
    plateCache.set(key, mesh);
    platesContainer.add(mesh);
    return { group: mesh, isNew: true };
  }

  function layoutTargets(snapImmediate = false) {
    // Record which cached plates were already visible so newly shown plates slide in from outer sleeve
    const previouslyVisible = new Set<THREE.Group>();
    plateCache.forEach((grp) => {
      if (grp.visible) previouslyVisible.add(grp);
      grp.visible = false;
    });

    const nextActive: AnimatedPlate[] = [];
    const baseStart = 0.895;
    const explodeGap = isExploded ? 0.125 : 0.006;

    let cursor = baseStart;
    currentPreset.platesPerSide.forEach((kg, idx) => {
      const spec = PLATE_SPECS[kg];
      const plateCenter = cursor + spec.thickness * 0.5;
      cursor += spec.thickness + explodeGap;

      ([-1, 1] as const).forEach((side) => {
        const { group: grp, isNew } = getOrBuildPlateInstance(kg, `${side}-${idx}`);
        const wasOnBar = !isNew && previouslyVisible.has(grp);
        if (snapImmediate) {
          grp.position.x = side * plateCenter;
          grp.scale.setScalar(1);
        } else if (!wasOnBar) {
          // Slide smoothly inward from the outer sleeve tip — never from bar center
          grp.position.x = side * (plateCenter + 0.24);
          grp.scale.setScalar(0.96);
        }
        grp.visible = true;
        nextActive.push({
          group: grp,
          side,
          targetX: side * plateCenter,
          targetScale: 1,
          visible: true,
        });
      });
    });

    activePlates = nextActive;
    collarTargetX = cursor + (isExploded ? 0.12 : 0.034);
    sleeveTargetOffset = isExploded ? 0.14 : 0;

    if (snapImmediate) {
      leftCollar.position.x = -collarTargetX;
      rightCollar.position.x = collarTargetX;
    }
  }

  // Initial placement snapped cleanly for immediate first-frame readiness
  layoutTargets(true);

  function setPreset(preset: LoadoutPreset) {
    currentPreset = preset;
    layoutTargets(false);
  }

  function setExploded(exploded: boolean) {
    isExploded = exploded;
    layoutTargets(false);
  }

  /**
   * Advances damped plate/collar/sleeve animations.
   * Returns true while objects are still settling (enables on-demand rendering!).
   */
  function update(dt: number): boolean {
    const safeDt = Math.min(dt, 0.05);
    const lambda = 14;
    let moving = false;

    for (let i = 0; i < activePlates.length; i++) {
      const p = activePlates[i];
      const nextX = THREE.MathUtils.damp(p.group.position.x, p.targetX, lambda, safeDt);
      const nextS = THREE.MathUtils.damp(p.group.scale.x, p.targetScale, lambda, safeDt);
      if (Math.abs(nextX - p.targetX) > 0.0008 || Math.abs(nextS - p.targetScale) > 0.0008) {
        moving = true;
      } else {
        p.group.position.x = p.targetX;
        p.group.scale.setScalar(p.targetScale);
        continue;
      }
      p.group.position.x = nextX;
      p.group.scale.setScalar(nextS);
    }

    const nextRightCollar = THREE.MathUtils.damp(
      rightCollar.position.x,
      collarTargetX,
      lambda,
      safeDt
    );
    if (Math.abs(nextRightCollar - collarTargetX) > 0.0008) {
      moving = true;
      rightCollar.position.x = nextRightCollar;
      leftCollar.position.x = -nextRightCollar;
    } else {
      rightCollar.position.x = collarTargetX;
      leftCollar.position.x = -collarTargetX;
    }

    const targetSleeveX = 1.18 + sleeveTargetOffset;
    const nextSleeveX = THREE.MathUtils.damp(rightSleeve.position.x, targetSleeveX, lambda, safeDt);
    if (Math.abs(nextSleeveX - targetSleeveX) > 0.0008) {
      moving = true;
      rightSleeve.position.x = nextSleeveX;
      leftSleeve.position.x = -nextSleeveX;
    } else {
      rightSleeve.position.x = targetSleeveX;
      leftSleeve.position.x = -targetSleeveX;
    }
    rightCap.position.x = rightSleeve.position.x + 0.322;
    leftCap.position.x = -(rightSleeve.position.x + 0.322);

    return moving;
  }

  function dispose() {
    geometriesToDispose.forEach((g) => g.dispose());
    materialsToDispose.forEach((m) => m.dispose());
    texturesToDispose.forEach((t) => t.dispose());
  }

  return {
    root,
    setPreset,
    setExploded,
    update,
    dispose,
  };
}
