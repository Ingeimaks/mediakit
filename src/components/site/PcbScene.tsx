"use client";

// Scena 3D dell'hero: un PCB realistico in stile INGEIMAKS.
// Scheda con angoli arrotondati e fori di montaggio, microcontrollore QFP con marcature
// incise, modulo WiFi schermato, USB-C, pin header, quarzo, passivi SMD, pulsante e LED.
// Sulle piste scorrono piccoli segnali luminosi. Render solo quando è visibile.

import * as React from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const W = 8;
const D = 5.2;
const T = 0.12;
const TOP = T + 0.004;
const TEX_W = 2048;
const TEX_H = Math.round((TEX_W * D) / W);

const MCU = { x: -0.6, z: 0, size: 1.5 };
const HOLES = [
  [-3.55, -2.15],
  [3.55, -2.15],
  [-3.55, 2.15],
  [3.55, 2.15],
] as const;

type Pt = { x: number; z: number };

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const toPx = (p: Pt) => [(p.x / W + 0.5) * TEX_W, (p.z / D + 0.5) * TEX_H] as const;
const S = TEX_W / W; // pixel per unità

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return s;
}

function boardShape() {
  const shape = roundedRect(W, D, 0.35);
  for (const [x, z] of HOLES) {
    const hole = new THREE.Path();
    // La shape vive nel piano XY e viene ruotata: y della shape = -z del mondo.
    hole.absarc(x, -z, 0.14, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }
  return shape;
}

// Piste a ventaglio dal microcontrollore: uscita, piega a 45°, bus dritto verso il componente.
function buildTraces() {
  const half = MCU.size / 2;
  const pins = 10;
  const span = MCU.size * 0.78;
  const pitch = span / (pins - 1);
  const sides = [
    { dx: 1, dz: 0, uMax: 2.1, vMin: -1.3, vMax: 1.0, k: 0.55 }, // verso il modulo WiFi
    { dx: -1, dz: 0, uMax: 2.55, vMin: -1.6, vMax: 1.6, k: 0.9 }, // verso USB-C
    { dx: 0, dz: -1, uMax: 1.85, vMin: -2.4, vMax: 0.2, k: 1.1 }, // verso il pin header
    { dx: 0, dz: 1, uMax: 1.75, vMin: -2.6, vMax: 2.0, k: 1.3 }, // verso quarzo, pulsante, LED
  ];
  const traces: Pt[][] = [];
  const pinPos: { p: Pt; horizontal: boolean }[] = [];

  for (const side of sides) {
    const horizontal = side.dx !== 0;
    const toWorld = (u: number, v: number): Pt =>
      horizontal ? { x: MCU.x + u * side.dx, z: MCU.z + v } : { x: MCU.x + v, z: MCU.z + u * side.dz };
    const u1 = half + 0.28;
    for (let i = 0; i < pins; i++) {
      const off = -span / 2 + i * pitch;
      pinPos.push({ p: toWorld(half + 0.07, off), horizontal });
      const v2 = THREE.MathUtils.clamp(off * (1 + side.k), side.vMin, side.vMax);
      const u2 = u1 + Math.abs(v2 - off);
      const uEnd = Math.max(u2 + 0.2, side.uMax - (i % 3) * 0.12);
      traces.push([toWorld(half + 0.14, off), toWorld(u1, off), toWorld(u2, v2), toWorld(uEnd, v2)]);
    }
  }
  return { traces, pinPos };
}

type Footprint = { x: number; z: number; w: number; d: number; label?: string; labelSide?: "top" | "bottom" };

function drawBoard(traces: Pt[][], footprints: Footprint[], year: string) {
  const color = document.createElement("canvas");
  const glow = document.createElement("canvas");
  for (const c of [color, glow]) {
    c.width = TEX_W;
    c.height = TEX_H;
  }
  const g = color.getContext("2d")!;
  const e = glow.getContext("2d")!;
  e.fillStyle = "#000";
  e.fillRect(0, 0, TEX_W, TEX_H);

  // Solder mask + piano di massa leggermente più chiaro
  g.fillStyle = "#0a2236";
  g.fillRect(0, 0, TEX_W, TEX_H);
  g.fillStyle = "#0e2c44";
  g.fillRect(0.18 * S, 0.18 * S, TEX_W - 0.36 * S, TEX_H - 0.36 * S);

  // Grana opaca del solder mask
  const rand = mulberry32(5);
  for (let i = 0; i < 14000; i++) {
    g.fillStyle = `rgba(255,255,255,${rand() * 0.025})`;
    g.fillRect(rand() * TEX_W, rand() * TEX_H, 2, 2);
  }

  g.lineCap = "round";
  g.lineJoin = "round";
  e.lineCap = "round";
  e.lineJoin = "round";
  const path = (ctx: CanvasRenderingContext2D, tr: Pt[]) => {
    ctx.beginPath();
    tr.forEach((p, i) => {
      const [x, y] = toPx(p);
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
  };

  // Isolamento dal piano di massa, poi la pista
  for (const tr of traces) {
    path(g, tr);
    g.strokeStyle = "#0a2236";
    g.lineWidth = 0.075 * S;
    g.stroke();
  }
  for (const tr of traces) {
    path(g, tr);
    g.strokeStyle = "#2f8fb8";
    g.lineWidth = 0.032 * S;
    g.stroke();
    path(e, tr);
    e.strokeStyle = "#1c6f95";
    e.lineWidth = 0.03 * S;
    e.stroke();
  }

  // Via a fine pista
  const via = (p: Pt, r = 0.05) => {
    const [x, y] = toPx(p);
    g.beginPath();
    g.arc(x, y, r * S, 0, Math.PI * 2);
    g.fillStyle = "#cfa95e";
    g.fill();
    g.beginPath();
    g.arc(x, y, r * 0.45 * S, 0, Math.PI * 2);
    g.fillStyle = "#06121d";
    g.fill();
  };
  traces.forEach((tr) => via(tr[tr.length - 1]));
  for (let i = 0; i < 46; i++) {
    const p = { x: -3.6 + rand() * 7.2, z: -2.3 + rand() * 4.6 };
    const nearComponent = footprints.some(
      (f) => Math.abs(p.x - f.x) < f.w / 2 + 0.2 && Math.abs(p.z - f.z) < f.d / 2 + 0.2
    );
    if (!nearComponent && Math.abs(p.x - MCU.x) > 1.4) via(p, 0.04);
  }

  // Anelli dorati dei fori di montaggio
  for (const [x, z] of HOLES) {
    const [hx, hy] = toPx({ x, z });
    g.beginPath();
    g.arc(hx, hy, 0.28 * S, 0, Math.PI * 2);
    g.fillStyle = "#cfa95e";
    g.fill();
  }

  // Pad dorati e serigrafia dei componenti
  g.strokeStyle = "rgba(236, 244, 250, 0.8)";
  g.lineWidth = 0.018 * S;
  g.font = `600 ${0.13 * S}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  g.fillStyle = "rgba(236, 244, 250, 0.85)";
  for (const f of footprints) {
    const [x, y] = toPx({ x: f.x - f.w / 2 - 0.06, z: f.z - f.d / 2 - 0.06 });
    g.strokeRect(x, y, (f.w + 0.12) * S, (f.d + 0.12) * S);
    if (f.label) {
      const ly = f.labelSide === "bottom" ? y + (f.d + 0.12) * S + 0.16 * S : y - 0.05 * S;
      g.fillText(f.label, x, ly);
    }
  }

  // Pin 1 dell'MCU
  const [p1x, p1y] = toPx({ x: MCU.x - MCU.size / 2 - 0.2, z: MCU.z - MCU.size / 2 - 0.2 });
  g.beginPath();
  g.arc(p1x, p1y, 0.05 * S, 0, Math.PI * 2);
  g.fill();

  // Nome della scheda
  g.font = `700 ${0.24 * S}px ui-sans-serif, system-ui, sans-serif`;
  g.fillStyle = "rgba(236, 244, 250, 0.9)";
  const [nx, ny] = toPx({ x: 1.75, z: 2.02 });
  g.fillText("INGEIMAKS", nx, ny);
  g.font = `500 ${0.11 * S}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  g.fillStyle = "rgba(236, 244, 250, 0.55)";
  g.fillText(`MEDIA KIT · REV ${year}`, nx + 0.02 * S, ny + 0.28 * S);

  return { color, glow };
}

function etchedTexture(lines: { text: string; size: number; weight: number }[], bg: [string, string], ink: string, pin1 = false) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, bg[0]);
  grad.addColorStop(1, bg[1]);
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  g.fillStyle = ink;
  g.textAlign = "center";
  let y = 256 - ((lines.length - 1) * 64) / 2 + 16;
  for (const l of lines) {
    g.font = `${l.weight} ${l.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    g.fillText(l.text, 256, y);
    y += 64;
  }
  if (pin1) {
    g.beginPath();
    g.arc(64, 64, 22, 0, Math.PI * 2);
    g.fillStyle = "rgba(0,0,0,0.35)";
    g.fill();
  }
  return c;
}

function softShadow() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(0,0,0,0.45)");
  grad.addColorStop(0.55, "rgba(0,0,0,0.2)");
  grad.addColorStop(0.95, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return c;
}

function glowSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.3, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

export default function PcbScene({ label, year }: { label: string; year: string }) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    } catch {
      return; // WebGL non disponibile: resta il bagliore CSS di sfondo.
    }
    // Sui telefoni la risoluzione massima è più bassa: stessa resa, meno carico sulla GPU.
    const maxDpr = window.matchMedia("(pointer: coarse)").matches ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const canvas = renderer.domElement;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", label);
    Object.assign(canvas.style, { width: "100%", height: "100%", display: "block" });
    container.appendChild(canvas);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envMap;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    scene.add(new THREE.AmbientLight(0xffffff, 0.25));
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(-4, 9, 6);
    scene.add(key);
    const cyan = new THREE.PointLight(0x38c6f4, 6, 9);
    cyan.position.set(2.5, 2, 1.5);
    scene.add(cyan);

    const rig = new THREE.Group();
    scene.add(rig);
    const board = new THREE.Group();
    rig.add(board);
    const anisotropy = renderer.capabilities.getMaxAnisotropy();

    // Footprint (anche per la serigrafia)
    const MOD = { x: 2.55, z: -0.25, w: 1.8, d: 2.5 };
    const HEADER = { x: -1.4, z: -2.0, n: 10, pitch: 0.28 };
    const footprints: Footprint[] = [
      { x: MCU.x, z: MCU.z, w: MCU.size + 0.3, d: MCU.size + 0.3, label: "U1" },
      { x: MOD.x, z: MOD.z, w: MOD.w, d: MOD.d, label: "U2" },
      { x: HEADER.x, z: HEADER.z, w: HEADER.n * HEADER.pitch, d: HEADER.pitch, label: "J2", labelSide: "bottom" },
      { x: -3.62, z: 0.3, w: 0.62, d: 0.5, label: "J1" },
      { x: -3.2, z: -1.6, w: 0.66, d: 0.66, label: "C1" },
      { x: -2.1, z: 1.55, w: 0.55, d: 0.26, label: "Y1" },
      { x: -0.6, z: 1.95, w: 0.5, d: 0.5, label: "SW1" },
      { x: 0.75, z: 1.95, w: 0.26, d: 0.16, label: "D1" },
    ];

    const { traces, pinPos } = buildTraces();
    const tex = drawBoard(traces, footprints, year);
    const boardTex = new THREE.CanvasTexture(tex.color);
    const glowTex = new THREE.CanvasTexture(tex.glow);
    for (const t of [boardTex, glowTex]) {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = anisotropy;
      // Le UV della ShapeGeometry sono in unità della shape: le normalizziamo.
      t.repeat.set(1 / W, 1 / D);
      t.offset.set(0.5, 0.5);
    }

    // Scheda: corpo in FR4 + superficie con solder mask lucido
    const shape = boardShape();
    const body = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false, curveSegments: 24 }),
      [
        new THREE.MeshStandardMaterial({ color: 0x0a2236, roughness: 0.6 }),
        new THREE.MeshStandardMaterial({ color: 0xb3a173, roughness: 0.85 }),
      ]
    );
    body.rotation.x = -Math.PI / 2;
    board.add(body);
    const top = new THREE.Mesh(
      new THREE.ShapeGeometry(shape, 24),
      new THREE.MeshPhysicalMaterial({
        map: boardTex,
        emissiveMap: glowTex,
        emissive: 0xffffff,
        emissiveIntensity: 0.9,
        roughness: 0.6,
        metalness: 0.05,
        envMapIntensity: 0.35,
        clearcoat: 0.35,
        clearcoatRoughness: 0.4,
      })
    );
    top.rotation.x = -Math.PI / 2;
    top.position.y = TOP;
    board.add(top);

    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(W * 1.25, D * 1.45),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(softShadow()), transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.55;
    rig.add(shadow);

    // Materiali condivisi
    const metal = new THREE.MeshStandardMaterial({ color: 0xd7dde4, roughness: 0.25, metalness: 1 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xe0b866, roughness: 0.3, metalness: 1 });
    const blackPlastic = new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.55 });
    const add = (mesh: THREE.Object3D, x: number, y: number, z: number) => {
      mesh.position.set(x, y, z);
      board.add(mesh);
      return mesh;
    };

    // U1: microcontrollore QFP con marcature incise (basso contrasto)
    const mcuTex = new THREE.CanvasTexture(
      etchedTexture(
        [
          { text: "INGEIMAKS", size: 64, weight: 700 },
          { text: "IMK32-S3", size: 44, weight: 500 },
          { text: `${year} · MK`, size: 34, weight: 500 },
        ],
        ["#1d2026", "#121418"],
        "#5a616c",
        true
      )
    );
    mcuTex.colorSpace = THREE.SRGBColorSpace;
    mcuTex.anisotropy = anisotropy;
    const mcuSide = new THREE.MeshStandardMaterial({ color: 0x17191d, roughness: 0.6 });
    const mcuH = 0.16;
    add(
      new THREE.Mesh(new THREE.BoxGeometry(MCU.size, mcuH, MCU.size), [
        mcuSide,
        mcuSide,
        new THREE.MeshStandardMaterial({ map: mcuTex, roughness: 0.65 }),
        mcuSide,
        mcuSide,
        mcuSide,
      ]),
      MCU.x,
      TOP + mcuH / 2 + 0.02,
      MCU.z
    );
    const pinMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.035, 0.045), metal, pinPos.length);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const yAxis = new THREE.Vector3(0, 1, 0);
    const one = new THREE.Vector3(1, 1, 1);
    pinPos.forEach(({ p, horizontal }, i) => {
      q.setFromAxisAngle(yAxis, horizontal ? 0 : Math.PI / 2);
      m.compose(new THREE.Vector3(p.x, TOP + 0.03, p.z), q, one);
      pinMesh.setMatrixAt(i, m);
    });
    board.add(pinMesh);

    // U2: modulo WiFi con schermatura metallica e antenna stampata
    add(
      new THREE.Mesh(new THREE.BoxGeometry(MOD.w, 0.07, MOD.d), new THREE.MeshStandardMaterial({ color: 0x111d2b, roughness: 0.5 })),
      MOD.x,
      TOP + 0.035,
      MOD.z
    );
    const canTex = new THREE.CanvasTexture(
      etchedTexture(
        [
          { text: "INGEIMAKS", size: 58, weight: 700 },
          { text: "WiFi + BLE", size: 42, weight: 500 },
          { text: "IMK-WROOM", size: 34, weight: 500 },
        ],
        ["#c9cfd6", "#a9b0b8"],
        "#6e7680"
      )
    );
    canTex.colorSpace = THREE.SRGBColorSpace;
    canTex.anisotropy = anisotropy;
    const can = new THREE.MeshStandardMaterial({ color: 0xd9dee4, roughness: 0.32, metalness: 1 });
    const canW = MOD.w - 0.14;
    const canD = MOD.d * 0.66;
    add(
      new THREE.Mesh(new THREE.BoxGeometry(canW, 0.18, canD), [
        can,
        can,
        new THREE.MeshStandardMaterial({ map: canTex, roughness: 0.32, metalness: 1 }),
        can,
        can,
        can,
      ]),
      MOD.x,
      TOP + 0.07 + 0.09,
      MOD.z + MOD.d / 2 - canD / 2 - 0.07
    );
    // Antenna a meandro
    const antenna = new THREE.Group();
    const antPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 8; i++) {
      const x = -0.7 + i * 0.175;
      antPts.push(new THREE.Vector3(x, 0, i % 2 ? 0.25 : -0.25), new THREE.Vector3(x + 0.175, 0, i % 2 ? 0.25 : -0.25));
    }
    antenna.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(antPts), new THREE.LineBasicMaterial({ color: 0xcfa95e })));
    add(antenna, MOD.x, TOP + 0.072, MOD.z - MOD.d / 2 + 0.42);

    // J1: USB-C
    const usbShape = roundedRect(0.5, 0.18, 0.08);
    const usb = new THREE.Mesh(new THREE.ExtrudeGeometry(usbShape, { depth: 0.62, bevelEnabled: false, curveSegments: 12 }), metal);
    usb.rotation.y = Math.PI / 2;
    add(usb, -3.95, TOP + 0.1, 0.3);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.34), blackPlastic), -3.97, TOP + 0.1, 0.3);

    // J2: pin header
    const headerBase = new THREE.InstancedMesh(new THREE.BoxGeometry(0.26, 0.24, 0.26), blackPlastic, HEADER.n);
    const headerPins = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.62, 0.06), gold, HEADER.n);
    for (let i = 0; i < HEADER.n; i++) {
      const x = HEADER.x - ((HEADER.n - 1) * HEADER.pitch) / 2 + i * HEADER.pitch;
      m.makeTranslation(x, TOP + 0.12, HEADER.z);
      headerBase.setMatrixAt(i, m);
      m.makeTranslation(x, TOP + 0.31, HEADER.z);
      headerPins.setMatrixAt(i, m);
    }
    board.add(headerBase, headerPins);

    // C1: condensatore elettrolitico SMD
    add(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.62), blackPlastic), -3.2, TOP + 0.035, -1.6);
    add(
      new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.48, 40), new THREE.MeshStandardMaterial({ color: 0xc4cad1, roughness: 0.3, metalness: 1 })),
      -3.2,
      TOP + 0.07 + 0.24,
      -1.6
    );
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.012, 32), new THREE.MeshStandardMaterial({ color: 0x1f3550, roughness: 0.5 })), -3.2, TOP + 0.556, -1.6);

    // Y1: quarzo
    add(new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.32, 6, 16), metal), -2.1, TOP + 0.1, 1.55).rotation.z = Math.PI / 2;

    // SW1: pulsante di reset
    add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.5), metal), -0.6, TOP + 0.06, 1.95);
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 28), blackPlastic), -0.6, TOP + 0.17, 1.95);

    // D1: LED
    const ledMat = new THREE.MeshStandardMaterial({ color: 0x38c6f4, emissive: 0x38c6f4, emissiveIntensity: 2 });
    add(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.14), ledMat), 0.75, TOP + 0.04, 1.95);
    const glowTexture = new THREE.CanvasTexture(glowSprite());
    const ledGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTexture, color: 0x38c6f4, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    ledGlow.scale.setScalar(0.45);
    add(ledGlow, 0.75, TOP + 0.12, 1.95);

    // Passivi SMD (0603) intorno all'MCU
    const passives: [number, number, number, boolean][] = [
      [MCU.x - 1.15, MCU.z - 1.15, Math.PI / 4, true],
      [MCU.x + 1.15, MCU.z - 1.15, -Math.PI / 4, true],
      [MCU.x - 1.15, MCU.z + 1.15, -Math.PI / 4, true],
      [MCU.x + 1.15, MCU.z + 1.15, Math.PI / 4, true],
      [-3.3, -0.35, 0, false],
      [-3.3, 0.95, 0, false],
      [-2.35, -1.2, Math.PI / 2, true],
      [-1.55, 1.55, 0, false],
      [0.1, 1.95, Math.PI / 2, false],
      [1.4, 1.75, 0, true],
      [1.4, -1.9, 0, false],
      [3.5, 1.45, Math.PI / 2, true],
    ];
    const capBody = new THREE.MeshStandardMaterial({ color: 0xb9a27a, roughness: 0.6 });
    const resBody = new THREE.MeshStandardMaterial({ color: 0x1b1d21, roughness: 0.5 });
    const ends = new THREE.InstancedMesh(new THREE.BoxGeometry(0.045, 0.072, 0.1), metal, passives.length * 2);
    passives.forEach(([x, z, r, isCap], i) => {
      const part = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.07, 0.1), isCap ? capBody : resBody);
      part.rotation.y = r;
      add(part, x, TOP + 0.035, z);
      for (const sign of [-1, 1]) {
        q.setFromAxisAngle(yAxis, r);
        const offset = new THREE.Vector3(sign * 0.095, 0, 0).applyQuaternion(q);
        m.compose(new THREE.Vector3(x + offset.x, TOP + 0.036, z + offset.z), q, one);
        ends.setMatrixAt(i * 2 + (sign > 0 ? 1 : 0), m);
      }
    });
    board.add(ends);

    // Segnali luminosi sulle piste
    const pulses: { sprite: THREE.Sprite; pts: THREE.Vector3[]; lens: number[]; total: number; speed: number; phase: number }[] = [];
    const rand = mulberry32(42);
    traces.forEach((tr, i) => {
      if (i % 2) return;
      const pts = tr.map((p) => new THREE.Vector3(p.x, TOP + 0.02, p.z));
      const lens = [0];
      for (let j = 1; j < pts.length; j++) lens.push(lens[j - 1] + pts[j].distanceTo(pts[j - 1]));
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: glowTexture, color: 0x5fd4ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      sprite.scale.setScalar(0.22);
      board.add(sprite);
      pulses.push({ sprite, pts, lens, total: lens[lens.length - 1], speed: 0.7 + rand() * 0.6, phase: rand() * 10 });
    });

    // Interazione
    const pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      // Solo mouse: sul telefono la scheda non deve ruotare mentre si scorre la pagina.
      if (e.pointerType !== "mouse") return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // Inquadratura: proietta gli angoli della scheda in tutte le inclinazioni possibili
    // (mouse e fluttuazione compresi) e allontana la camera finché restano nel 93% del frame.
    const corners: THREE.Vector3[] = [];
    for (const x of [-W / 2 - 0.05, W / 2 + 0.05])
      for (const y of [-0.1, 0.8])
        for (const z of [-D / 2 - 0.05, D / 2 + 0.05]) corners.push(new THREE.Vector3(x, y, z));
    const tilts = [-0.38 - 0.18, -0.38 + 0.18].flatMap((yaw) =>
      [0.04 - 0.06, 0.04 + 0.06].map((pitch) => new THREE.Euler(pitch, yaw, 0))
    );
    const probe = new THREE.Vector3();
    const placeCamera = (dist: number) => {
      camera.position.set(0, dist * 0.72, dist * 0.7);
      camera.lookAt(0, -0.1, 0);
      camera.updateMatrixWorld();
    };
    const maxExtent = () => {
      let max = 0;
      for (const e of tilts)
        for (const c of corners) {
          probe.copy(c).applyEuler(e).project(camera);
          max = Math.max(max, Math.abs(probe.x), Math.abs(probe.y));
        }
      return max;
    };

    let running = false;
    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      let dist = 16;
      for (let i = 0; i < 5; i++) {
        placeCamera(dist);
        dist *= maxExtent() / 0.93;
      }
      placeCamera(dist);
      if (!running) renderer.render(scene, camera);
    };
    window.addEventListener("resize", resize);

    const update = (t: number) => {
      rig.rotation.y += (-0.38 + pointer.x * 0.18 - rig.rotation.y) * 0.04;
      rig.rotation.x += (0.04 + pointer.y * 0.06 - rig.rotation.x) * 0.04;
      board.position.y = Math.sin(t * 0.8) * 0.05;
      ledMat.emissiveIntensity = 1.4 + Math.max(0, Math.sin(t * 2.2)) * 1.8;
      (ledGlow.material as THREE.SpriteMaterial).opacity = 0.35 + Math.max(0, Math.sin(t * 2.2)) * 0.5;
      for (const p of pulses) {
        const d = ((t * p.speed + p.phase) % (p.total + 1.5)) - 0.2;
        const dist = THREE.MathUtils.clamp(d, 0, p.total);
        let j = 1;
        while (j < p.lens.length - 1 && p.lens[j] < dist) j++;
        const segT = (dist - p.lens[j - 1]) / Math.max(1e-6, p.lens[j] - p.lens[j - 1]);
        p.sprite.position.lerpVectors(p.pts[j - 1], p.pts[j], segT);
        (p.sprite.material as THREE.SpriteMaterial).opacity = THREE.MathUtils.clamp(Math.min(d / 0.3, (p.total - d) / 0.4), 0, 1);
      }
    };

    const clock = new THREE.Clock();
    let raf = 0;
    let visible = true;
    const loop = () => {
      update(clock.getElapsedTime());
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    update(2);
    resize();
    renderer.render(scene, camera);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(container);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    // Se il telefono revoca il contesto WebGL fermiamo il loop invece di lasciare un canvas nero animato.
    const onContextLost = (e: Event) => {
      e.preventDefault();
      stop();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
        mats.forEach((mat) => {
          const std = mat as THREE.MeshStandardMaterial;
          std.map?.dispose();
          std.emissiveMap?.dispose();
          mat.dispose();
        });
      });
      envMap.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [label, year]);

  return <div ref={containerRef} className="absolute inset-0" />;
}
