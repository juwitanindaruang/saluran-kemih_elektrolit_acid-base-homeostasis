import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  DEPARTMENT_META,
  FLOORS,
  NPCS,
  PROFESSIONS,
} from '../data/casesIndex';
import { DepartmentName, ProfessionName, StationPrompt } from '../types';

export interface MobileInputState {
  moveX: number;
  moveY: number;
  jumpRequested: boolean;
}

interface HospitalScene3DProps {
  activeFloor: 1 | 2 | 3 | 4 | 5;
  profession: ProfessionName;
  playerName: string;
  isModalOpen: boolean;
  mobileInputRef: React.MutableRefObject<MobileInputState>;
  onNearestStationChange: (station: StationPrompt | null) => void;
  onActivateStation: (station: StationPrompt) => void;
}

function detectSoftwareWebGL(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (!dbg) return false;
    const rendererName = String(
      gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || ''
    ).toLowerCase();
    return /llvmpipe|swiftshader|software|mesa offscreen|angle.*swiftshader/.test(
      rendererName
    );
  } catch {
    return false;
  }
}

function createFloorTileTexture(accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle alternating clinical tiles
  const step = 64;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      const alt = ((x / step + y / step) & 1) === 0;
      ctx.fillStyle = alt ? '#F8FAFC' : '#EEF2F6';
      ctx.fillRect(x, y, step, step);
      ctx.strokeStyle = '#DCE4EE';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, step, step);
    }
  }

  // Faint accent medical micro-dot at tile corners
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.14;
  for (let y = 0; y <= 512; y += 128) {
    for (let x = 0; x <= 512; x += 128) {
      ctx.fillRect(x - 2, y - 2, 4, 4);
    }
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 5.5);
  return tex;
}

function createSignTexture(
  title: string,
  subtitle: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  // Background
  ctx.fillStyle = '#0B2545';
  ctx.fillRect(0, 0, 512, 192);

  // Top accent bar
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 512, 16);

  // Subtle frame border
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 184);

  // Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 34px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.slice(0, 26), 256, 78);

  // Subtitle
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(subtitle.slice(0, 38), 256, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createNameplateSprite(
  title: string,
  subtitle: string,
  accentHex: string
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 440;
  canvas.height = 104;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = 'rgba(11, 37, 69, 0.90)';
  ctx.beginPath();
  ctx.roundRect(6, 6, 428, 92, 14);
  ctx.fill();

  ctx.fillStyle = accentHex;
  ctx.fillRect(18, 22, 8, 60);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.slice(0, 24), 40, 42);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(subtitle.slice(0, 30), 40, 74);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: true,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.8, 0.66, 1);
  return sprite;
}

function createFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FCD9B6';
  ctx.fillRect(0, 0, 128, 128);

  // Eyes
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.arc(44, 54, 7, 0, Math.PI * 2);
  ctx.arc(84, 54, 7, 0, Math.PI * 2);
  ctx.fill();

  // Friendly smile
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(64, 70, 18, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createQcChartTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = 'bold 20px "IBM Plex Mono", monospace';
  ctx.fillText('LEVEY-JENNINGS QC CHART · WESTGARD', 18, 28);

  const lines = [
    { y: 60, color: '#EF4444', label: '+3SD' },
    { y: 92, color: '#F59E0B', label: '+2SD' },
    { y: 140, color: '#10B981', label: 'MEAN' },
    { y: 188, color: '#F59E0B', label: '-2SD' },
    { y: 220, color: '#EF4444', label: '-3SD' },
  ];
  for (const l of lines) {
    ctx.strokeStyle = l.color;
    ctx.lineWidth = l.label === 'MEAN' ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(68, l.y);
    ctx.lineTo(492, l.y);
    ctx.stroke();
    ctx.fillStyle = l.color;
    ctx.font = '13px "IBM Plex Mono", monospace';
    ctx.fillText(l.label, 16, l.y + 4);
  }

  const pts = [142, 134, 148, 126, 138, 118, 130, 146, 122, 54];
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  pts.forEach((py, idx) => {
    const px = 84 + idx * 42;
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();

  pts.forEach((py, idx) => {
    const px = 84 + idx * 42;
    ctx.fillStyle = py < 62 ? '#EF4444' : '#38BDF8';
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface RobloxCharacterRig {
  group: THREE.Group;
  torsoMat: THREE.MeshStandardMaterial;
  accentMat: THREE.MeshStandardMaterial;
  leftArm: THREE.Object3D;
  rightArm: THREE.Object3D;
  leftLeg: THREE.Object3D;
  rightLeg: THREE.Object3D;
  bodyRoot: THREE.Object3D;
}

function buildRobloxAvatar(
  coatColor: string,
  accentColor: string,
  faceTex: THREE.Texture,
  castShadow: boolean
): RobloxCharacterRig {
  const group = new THREE.Group();
  const bodyRoot = new THREE.Group();
  group.add(bodyRoot);

  const skinMat = new THREE.MeshStandardMaterial({
    color: '#FCD9B6',
    roughness: 0.65,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: '#1E293B',
    roughness: 0.75,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: '#1E3A5F',
    roughness: 0.7,
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color: '#0F172A',
    roughness: 0.8,
  });
  const torsoMat = new THREE.MeshStandardMaterial({
    color: coatColor,
    roughness: 0.45,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    roughness: 0.35,
  });

  // Contact shadow disc
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.55, 20),
    new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.02;
  group.add(shadowDisc);

  // Legs with hip pivot at y = 0.75
  const makeLeg = (xOff: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(xOff, 0.75, 0);
    const legMesh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.65, 0.34), pantsMat);
    legMesh.position.y = -0.325;
    legMesh.castShadow = castShadow;
    pivot.add(legMesh);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.42), shoeMat);
    shoe.position.set(0, -0.68, 0.04);
    shoe.castShadow = castShadow;
    pivot.add(shoe);
    bodyRoot.add(pivot);
    return pivot;
  };
  const leftLeg = makeLeg(-0.18);
  const rightLeg = makeLeg(0.18);

  // Torso (lab coat / scrubs)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.88, 0.44), torsoMat);
  torso.position.y = 1.19;
  torso.castShadow = castShadow;
  bodyRoot.add(torso);

  // Accent collar/ID badge & stethoscope bar
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.05), accentMat);
  badge.position.set(0.18, 1.34, 0.23);
  bodyRoot.add(badge);

  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.46), accentMat);
  collar.position.set(0, 1.58, 0);
  bodyRoot.add(collar);

  // Arms with shoulder pivot at y = 1.56
  const makeArm = (xOff: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(xOff, 1.56, 0);
    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.56, 0.28), torsoMat);
    sleeve.position.y = -0.28;
    sleeve.castShadow = castShadow;
    pivot.add(sleeve);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.22), skinMat);
    hand.position.y = -0.64;
    pivot.add(hand);
    bodyRoot.add(pivot);
    return pivot;
  };
  const leftArm = makeArm(-0.52);
  const rightArm = makeArm(0.52);

  // Head
  const headMats = [
    skinMat,
    skinMat,
    hairMat,
    skinMat,
    new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.6 }),
    hairMat,
  ];
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.56), headMats);
  head.position.y = 1.94;
  head.castShadow = castShadow;
  bodyRoot.add(head);

  // Hair cap
  const hairCap = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.14, 0.6), hairMat);
  hairCap.position.y = 2.22;
  bodyRoot.add(hairCap);

  return { group, torsoMat, accentMat, leftArm, rightArm, leftLeg, rightLeg, bodyRoot };
}

function buildDepartmentTerminal(
  dept: DepartmentName,
  x: number,
  z: number,
  colorHex: string,
  subtitle: string,
  castShadow: boolean
): { group: THREE.Group; ring: THREE.Mesh } {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  const baseMat = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    roughness: 0.35,
    metalness: 0.08,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: '#0B2545',
    roughness: 0.4,
    metalness: 0.2,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.3,
    metalness: 0.15,
  });

  // Counter desk
  const desk = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.05, 1.3), baseMat);
  desk.position.y = 0.525;
  desk.castShadow = castShadow;
  desk.receiveShadow = true;
  group.add(desk);

  // Top edge trim
  const trim = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.1, 1.38), accentMat);
  trim.position.y = 1.06;
  group.add(trim);

  // Analyzer / Monitor unit on desk
  const monitorStand = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.4, 0.22), darkMat);
  monitorStand.position.set(-0.5, 1.3, -0.1);
  group.add(monitorStand);

  const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 0.1), darkMat);
  screenFrame.position.set(-0.5, 1.72, -0.05);
  group.add(screenFrame);

  const screenGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.02, 0.58),
    new THREE.MeshBasicMaterial({ color: colorHex })
  );
  screenGlow.position.set(-0.5, 1.72, 0.01);
  group.add(screenGlow);

  // Lab instrument box next to monitor
  const instrument = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.65, 0.75), baseMat);
  instrument.position.set(0.75, 1.44, -0.05);
  instrument.castShadow = castShadow;
  group.add(instrument);

  const instStrip = new THREE.Mesh(new THREE.BoxGeometry(0.87, 0.12, 0.77), accentMat);
  instStrip.position.set(0.75, 1.66, -0.05);
  group.add(instStrip);

  // Overhead sign board
  const signTex = createSignTexture(dept, subtitle, colorHex);
  const signBoard = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 1.05, 0.12),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.4 })
  );
  signBoard.position.set(0, 3.05, -0.45);
  group.add(signBoard);

  // Support pillars for sign
  const poleGeo = new THREE.CylinderGeometry(0.05, 0.05, 2.0, 10);
  const poleL = new THREE.Mesh(poleGeo, darkMat);
  poleL.position.set(-1.25, 2.05, -0.45);
  group.add(poleL);
  const poleR = new THREE.Mesh(poleGeo, darkMat);
  poleR.position.set(1.25, 2.05, -0.45);
  group.add(poleR);

  // Glowing interaction zone ring on floor
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.45, 1.7, 36),
    new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.03, 1.25);
  group.add(ring);

  return { group, ring };
}

function buildFloorPropDecor(
  floorId: 1 | 2 | 3 | 4 | 5,
  parent: THREE.Group,
  castShadow: boolean
): void {
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.35 });
  const navyMat = new THREE.MeshStandardMaterial({ color: '#0B2545', roughness: 0.45 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#BAE6FD',
    roughness: 0.12,
    metalness: 0.1,
    transparent: true,
    opacity: 0.45,
  });

  if (floorId === 1) {
    // Central Emergency / Registration Desk
    const desk = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.15, 2.2), whiteMat);
    desk.position.set(0, 0.575, 1.8);
    desk.castShadow = castShadow;
    desk.receiveShadow = true;
    parent.add(desk);

    const deskAccent = new THREE.Mesh(
      new THREE.BoxGeometry(6.9, 0.18, 2.3),
      new THREE.MeshStandardMaterial({ color: '#0D9488', roughness: 0.3 })
    );
    deskAccent.position.set(0, 1.18, 1.8);
    parent.add(deskAccent);

    // Medical Cross Emblem on desk front
    const redMat = new THREE.MeshStandardMaterial({ color: '#DC2626', roughness: 0.3 });
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.2, 0.08), redMat);
    crossH.position.set(0, 0.62, 2.92);
    parent.add(crossH);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.65, 0.08), redMat);
    crossV.position.set(0, 0.62, 2.92);
    parent.add(crossV);

    // Overhead Welcome Arch Sign
    const welcomeSign = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 1.4, 0.16),
      new THREE.MeshStandardMaterial({
        map: createSignTexture(
          'HOSPITAL LAB SIMULATOR · ATLM',
          'Institut Kesehatan Rajawali Bandung',
          '#0D9488'
        ),
      })
    );
    welcomeSign.position.set(0, 4.1, -9.8);
    parent.add(welcomeSign);
  } else if (floorId === 2) {
    // 3 Phlebotomy Chairs & Colored Vacuum Tube Racks
    const chairMat = new THREE.MeshStandardMaterial({ color: '#0284C7', roughness: 0.5 });
    [-7.5, 0, 7.5].forEach((cx) => {
      const chairGroup = new THREE.Group();
      chairGroup.position.set(cx, 0, 4.2);

      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 1.3), chairMat);
      seat.position.y = 0.45;
      seat.castShadow = castShadow;
      chairGroup.add(seat);

      const back = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 0.28), chairMat);
      back.position.set(0, 1.15, -0.52);
      chairGroup.add(back);

      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.18, 1.25), whiteMat);
      armL.position.set(-0.75, 0.88, 0.05);
      chairGroup.add(armL);

      const armR = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.18, 1.25), whiteMat);
      armR.position.set(0.75, 0.88, 0.05);
      chairGroup.add(armR);

      // Specimen tube cart beside chair
      const cart = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.95, 0.7), whiteMat);
      cart.position.set(1.45, 0.475, 0);
      chairGroup.add(cart);

      // Color-coded vacuum tubes (Blue, Red, Green, Purple, Grey)
      const capColors = ['#38BDF8', '#EF4444', '#10B981', '#A855F7', '#94A3B8'];
      capColors.forEach((cc, i) => {
        const tube = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.04, 0.28, 8),
          new THREE.MeshStandardMaterial({ color: cc, roughness: 0.3 })
        );
        tube.position.set(1.22 + i * 0.11, 1.1, 0);
        chairGroup.add(tube);
      });

      parent.add(chairGroup);
    });
  } else if (floorId === 3) {
    // Center Clinical Laboratory Island with Microscopes & Centrifuge
    const island = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.98, 2.2), whiteMat);
    island.position.set(0, 0.49, 0);
    island.castShadow = castShadow;
    island.receiveShadow = true;
    parent.add(island);

    [-2.6, 0, 2.6].forEach((mx) => {
      // Stylized Microscope
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.55), navyMat);
      base.position.set(mx, 1.05, 0);
      parent.add(base);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.55, 0.14), whiteMat);
      arm.position.set(mx, 1.35, -0.15);
      parent.add(arm);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.38, 10), navyMat);
      lens.rotation.x = 0.35;
      lens.position.set(mx, 1.55, 0.05);
      parent.add(lens);
    });
  } else if (floorId === 4) {
    // Biosafety Cabinet (Left) & PCR Thermal Cycler Station (Right)
    const bscBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.1, 1.6), whiteMat);
    bscBase.position.set(-6.5, 0.55, 4.8);
    bscBase.castShadow = castShadow;
    parent.add(bscBase);
    const bscHood = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.45, 1.5), glassMat);
    bscHood.position.set(-6.5, 1.82, 4.8);
    parent.add(bscHood);
    const bscTop = new THREE.Mesh(
      new THREE.BoxGeometry(3.86, 0.4, 1.56),
      new THREE.MeshStandardMaterial({ color: '#7C3AED', roughness: 0.35 })
    );
    bscTop.position.set(-6.5, 2.7, 4.8);
    parent.add(bscTop);

    // PCR Thermal Cycler bench
    const pcrBench = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.0, 1.6), whiteMat);
    pcrBench.position.set(6.5, 0.5, 4.8);
    pcrBench.castShadow = castShadow;
    parent.add(pcrBench);
    const cycler = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.75, 1.1),
      new THREE.MeshStandardMaterial({ color: '#2563EB', roughness: 0.35 })
    );
    cycler.position.set(6.5, 1.38, 4.8);
    parent.add(cycler);
  } else if (floorId === 5) {
    // Blood Bank Fridge (Red) & Westgard QC Wall Screen
    const fridge = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 3.2, 1.5),
      new THREE.MeshStandardMaterial({ color: '#B91C1C', roughness: 0.35 })
    );
    fridge.position.set(-8.5, 1.6, 4.8);
    fridge.castShadow = castShadow;
    parent.add(fridge);

    const fridgeWindow = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.2, 0.1), glassMat);
    fridgeWindow.position.set(-8.5, 1.75, 4.02);
    parent.add(fridgeWindow);

    // Westgard QC Large Wall Monitor
    const qcScreen = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 2.7, 0.18),
      new THREE.MeshStandardMaterial({ map: createQcChartTexture(), roughness: 0.3 })
    );
    qcScreen.position.set(0, 3.2, -9.85);
    parent.add(qcScreen);
  }
}

export const HospitalScene3D: React.FC<HospitalScene3DProps> = ({
  activeFloor,
  profession,
  playerName,
  isModalOpen,
  mobileInputRef,
  onNearestStationChange,
  onActivateStation,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Refs synced from React props without recreating WebGL scene
  const floorRef = useRef<1 | 2 | 3 | 4 | 5>(activeFloor);
  const professionRef = useRef<ProfessionName>(profession);
  const playerNameRef = useRef<string>(playerName);
  const isModalOpenRef = useRef<boolean>(isModalOpen);
  const onNearestRef = useRef(onNearestStationChange);
  const onActivateRef = useRef(onActivateStation);
  const rebuildFloorFnRef = useRef<((floor: 1 | 2 | 3 | 4 | 5) => void) | null>(null);
  const updateAvatarCoatFnRef = useRef<((prof: ProfessionName) => void) | null>(null);

  floorRef.current = activeFloor;
  professionRef.current = profession;
  playerNameRef.current = playerName;
  isModalOpenRef.current = isModalOpen;
  onNearestRef.current = onNearestStationChange;
  onActivateRef.current = onActivateStation;

  useEffect(() => {
    rebuildFloorFnRef.current?.(activeFloor);
  }, [activeFloor]);

  useEffect(() => {
    updateAvatarCoatFnRef.current?.(profession);
  }, [profession]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Renderer setup with software WebGL detection
    const probeCanvas = document.createElement('canvas');
    let renderer = new THREE.WebGLRenderer({
      canvas: probeCanvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    const isSoftwareGl = detectSoftwareWebGL(renderer);

    if (isSoftwareGl) {
      renderer.dispose();
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        powerPreference: 'default',
      });
    }

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';

    // 2. Scene, Environment & Lighting
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#E6EEF5');
    scene.fog = new THREE.Fog('#E6EEF5', 28, 62);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const hemiLight = new THREE.HemisphereLight('#F8FAFC', '#B6C9DC', 0.85);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight('#FFF7ED', 1.45);
    dirLight.position.set(14, 24, 16);
    if (!isSoftwareGl) {
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.set(1024, 1024);
      dirLight.shadow.camera.near = 2;
      dirLight.shadow.camera.far = 65;
      dirLight.shadow.camera.left = -20;
      dirLight.shadow.camera.right = 20;
      dirLight.shadow.camera.top = 20;
      dirLight.shadow.camera.bottom = -20;
      dirLight.shadow.bias = -0.0005;
    }
    scene.add(dirLight);

    // 3. Camera (Third-person Roblox-style orbit)
    const camera = new THREE.PerspectiveCamera(
      52,
      (container.clientWidth || window.innerWidth) /
        Math.max(1, container.clientHeight || window.innerHeight),
      0.2,
      120
    );

    const faceTex = createFaceTexture();
    const initialProfMeta =
      PROFESSIONS.find((p) => p.name === professionRef.current) || PROFESSIONS[0];
    const playerRig = buildRobloxAvatar(
      initialProfMeta.coatColor,
      initialProfMeta.accentColor,
      faceTex,
      !isSoftwareGl
    );
    playerRig.group.position.set(0, 0, 7.2);
    scene.add(playerRig.group);

    updateAvatarCoatFnRef.current = (prof: ProfessionName) => {
      const meta = PROFESSIONS.find((p) => p.name === prof);
      if (meta) {
        playerRig.torsoMat.color.set(meta.coatColor);
        playerRig.accentMat.color.set(meta.accentColor);
      }
    };

    // Floor dynamic container & interactive stations list
    const floorGroup = new THREE.Group();
    scene.add(floorGroup);

    let currentStations: StationPrompt[] = [];
    let animatedRings: THREE.Mesh[] = [];
    let npcRigs: { rig: RobloxCharacterRig; baseY: number; phase: number }[] = [];
    let classmateBots: {
      rig: RobloxCharacterRig;
      waypoints: { x: number; z: number }[];
      wpIndex: number;
      speed: number;
    }[] = [];

    const disposeGroup = (grp: THREE.Group) => {
      grp.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (mat) {
          const mats = Array.isArray(mat) ? mat : [mat];
          mats.forEach((m) => {
            const std = m as THREE.MeshStandardMaterial;
            if (std.map) std.map.dispose();
            m.dispose();
          });
        }
      });
      while (grp.children.length > 0) {
        grp.remove(grp.children[0]);
      }
    };

    const buildFloorScene = (floorId: 1 | 2 | 3 | 4 | 5) => {
      disposeGroup(floorGroup);
      currentStations = [];
      animatedRings = [];
      npcRigs = [];
      classmateBots = [];

      const floorMeta = FLOORS.find((f) => f.id === floorId) || FLOORS[0];
      const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

      // Floor slab
      const tileTex = createFloorTileTexture(floorMeta.accentColor);
      tileTex.anisotropy = maxAniso;
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(28, 0.4, 22),
        new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.45 })
      );
      slab.position.set(0, -0.2, 0);
      slab.receiveShadow = true;
      floorGroup.add(slab);

      // Walls (North, West, East, low South glass rail so camera stays unobstructed)
      const wallMat = new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.6 });
      const trimMat = new THREE.MeshStandardMaterial({
        color: floorMeta.accentColor,
        roughness: 0.35,
      });

      const northWall = new THREE.Mesh(new THREE.BoxGeometry(28, 5.4, 0.35), wallMat);
      northWall.position.set(0, 2.7, -10.8);
      northWall.receiveShadow = true;
      floorGroup.add(northWall);

      const northTrim = new THREE.Mesh(new THREE.BoxGeometry(28, 0.22, 0.42), trimMat);
      northTrim.position.set(0, 0.9, -10.78);
      floorGroup.add(northTrim);

      const westWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 5.4, 22), wallMat);
      westWall.position.set(-13.8, 2.7, 0);
      floorGroup.add(westWall);

      const eastWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 5.4, 22), wallMat);
      eastWall.position.set(13.8, 2.7, 0);
      floorGroup.add(eastWall);

      const southRail = new THREE.Mesh(
        new THREE.BoxGeometry(28, 0.85, 0.22),
        new THREE.MeshStandardMaterial({
          color: '#CBD5E1',
          roughness: 0.25,
          transparent: true,
          opacity: 0.55,
        })
      );
      southRail.position.set(0, 0.425, 10.8);
      floorGroup.add(southRail);

      // Floor props / instruments
      buildFloorPropDecor(floorId, floorGroup, !isSoftwareGl);

      // Elevator bay (East wall, x=12.4, z=0)
      const elevGroup = new THREE.Group();
      elevGroup.position.set(12.6, 0, 0);
      const elevBody = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 3.6, 3.2),
        new THREE.MeshStandardMaterial({ color: '#0B2545', roughness: 0.35, metalness: 0.25 })
      );
      elevBody.position.y = 1.8;
      elevGroup.add(elevBody);

      const elevDoor = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 2.8, 2.1),
        new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.2, metalness: 0.65 })
      );
      elevDoor.position.set(-0.7, 1.4, 0);
      elevGroup.add(elevDoor);

      const elevSign = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.85, 2.6),
        new THREE.MeshStandardMaterial({
          map: createSignTexture('LIFT RUMAH SAKIT', `Lantai ${floorId} / 5`, '#0D9488'),
        })
      );
      elevSign.position.set(-0.75, 3.25, 0);
      elevGroup.add(elevSign);

      const elevRing = new THREE.Mesh(
        new THREE.RingGeometry(1.1, 1.35, 32),
        new THREE.MeshBasicMaterial({
          color: '#0D9488',
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.7,
        })
      );
      elevRing.rotation.x = -Math.PI / 2;
      elevRing.position.set(-1.6, 0.03, 0);
      elevGroup.add(elevRing);
      animatedRings.push(elevRing);
      floorGroup.add(elevGroup);

      currentStations.push({
        id: `elevator-f${floorId}`,
        type: 'elevator',
        title: `Lift Rumah Sakit (Lantai ${floorId})`,
        subtitle: `Pindah ke Lantai ${(floorId % 5) + 1}`,
        floor: floorId,
        x: 11.0,
        z: 0,
      });

      // Floor 1 Special Stations: Profession Stands, IKes Rajawali Learning Center, Roblox Export
      if (floorId === 1) {
        PROFESSIONS.forEach((p) => {
          const stand = new THREE.Group();
          stand.position.set(p.x, 0, p.z);

          const plinth = new THREE.Mesh(
            new THREE.CylinderGeometry(0.95, 1.05, 0.35, 20),
            new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.35 })
          );
          plinth.position.y = 0.175;
          stand.add(plinth);

          const accentRing = new THREE.Mesh(
            new THREE.RingGeometry(1.15, 1.32, 28),
            new THREE.MeshBasicMaterial({
              color: p.accentColor,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.65,
            })
          );
          accentRing.rotation.x = -Math.PI / 2;
          accentRing.position.y = 0.03;
          stand.add(accentRing);
          animatedRings.push(accentRing);

          // Mini mannequin coat preview
          const torsoPreview = new THREE.Mesh(
            new THREE.BoxGeometry(0.62, 0.85, 0.35),
            new THREE.MeshStandardMaterial({ color: p.coatColor, roughness: 0.45 })
          );
          torsoPreview.position.y = 1.0;
          stand.add(torsoPreview);

          const label = createNameplateSprite(p.name, 'Ganti Peran', p.accentColor);
          label.position.set(0, 2.25, 0);
          stand.add(label);

          floorGroup.add(stand);

          currentStations.push({
            id: `prof-${p.name}`,
            type: 'profession',
            title: `Peran: ${p.name}`,
            subtitle: p.roleTitle,
            profession: p.name,
            floor: 1,
            x: p.x,
            z: p.z + 0.9,
          });
        });

        // Ruang Belajar IKes Rajawali Kiosk (West-South)
        const learnKiosk = buildDepartmentTerminal(
          'Kimia Klinik',
          -9.2,
          5.8,
          '#0D9488',
          'Modul · 60 Slide PPT · 50 Bank Soal',
          !isSoftwareGl
        );
        // Replace overhead sign text cleanly
        const learnSignMesh = learnKiosk.group.children.find(
          (ch) => (ch as THREE.Mesh).position.y > 2.8
        ) as THREE.Mesh | undefined;
        if (learnSignMesh) {
          (learnSignMesh.material as THREE.MeshStandardMaterial).map = createSignTexture(
            'RUANG BELAJAR RAJAWALI',
            'Modul · 60 Slide · AGD · Bank Soal',
            '#0D9488'
          );
          (learnSignMesh.material as THREE.MeshStandardMaterial).needsUpdate = true;
        }
        floorGroup.add(learnKiosk.group);
        animatedRings.push(learnKiosk.ring);
        currentStations.push({
          id: 'learning-rajawali',
          type: 'learning',
          title: 'Ruang Belajar IKes Rajawali',
          subtitle: 'Buka Modul, 60 Slide PPT, Simulator AGD & 50 Bank Soal',
          floor: 1,
          x: -9.2,
          z: 7.05,
        });

        // Roblox Studio Luau Export Kiosk (East-South)
        const robloxKiosk = buildDepartmentTerminal(
          'Molekuler',
          9.2,
          5.8,
          '#2563EB',
          'Audit & Ekspor 5 Skrip Luau',
          !isSoftwareGl
        );
        const rbxSignMesh = robloxKiosk.group.children.find(
          (ch) => (ch as THREE.Mesh).position.y > 2.8
        ) as THREE.Mesh | undefined;
        if (rbxSignMesh) {
          (rbxSignMesh.material as THREE.MeshStandardMaterial).map = createSignTexture(
            'ROBLOX STUDIO EXPORT',
            '5 Skrip Luau Valid & Panduan Android',
            '#2563EB'
          );
          (rbxSignMesh.material as THREE.MeshStandardMaterial).needsUpdate = true;
        }
        floorGroup.add(robloxKiosk.group);
        animatedRings.push(robloxKiosk.ring);
        currentStations.push({
          id: 'roblox-export',
          type: 'roblox',
          title: 'Ekspor Skrip Roblox Studio',
          subtitle: 'Salin & Unduh 5 Skrip Luau 1-Indexed Bebas Bug',
          floor: 1,
          x: 9.2,
          z: 7.05,
        });
      }

      // Department Terminals on this floor
      (Object.values(DEPARTMENT_META) as (typeof DEPARTMENT_META)[DepartmentName][])
        .filter((d) => d.floor === floorId)
        .forEach((dept) => {
          const term = buildDepartmentTerminal(
            dept.name,
            dept.x,
            dept.z,
            dept.color,
            `Lantai ${dept.floor} · Buka Simulasi Kasus`,
            !isSoftwareGl
          );
          floorGroup.add(term.group);
          animatedRings.push(term.ring);

          currentStations.push({
            id: `dept-${dept.name}`,
            type: 'department',
            title: `Laboratorium ${dept.name}`,
            subtitle: dept.shortDesc,
            department: dept.name,
            floor: floorId,
            x: dept.x,
            z: dept.z + 1.25,
          });
        });

      // NPCs on this floor
      NPCS.filter((n) => n.floor === floorId).forEach((npc, idx) => {
        const rig = buildRobloxAvatar(npc.coatColor, npc.accentColor, faceTex, !isSoftwareGl);
        rig.group.position.set(npc.x, 0, npc.z);
        const plate = createNameplateSprite(npc.name, npc.role, npc.accentColor);
        plate.position.set(0, 2.85, 0);
        rig.group.add(plate);
        floorGroup.add(rig.group);
        npcRigs.push({ rig, baseY: 0, phase: idx * 1.4 });

        currentStations.push({
          id: `npc-${npc.id}`,
          type: 'npc',
          title: `Diskusi: ${npc.name}`,
          subtitle: `${npc.role} · Tips Klinis & Kolaborasi`,
          npcId: npc.id,
          floor: floorId,
          x: npc.x,
          z: npc.z,
        });
      });

      // 3 Simulated Multiplayer Classmates walking smoothly around the hospital floor
      const peerConfigs = [
        {
          name: 'Nadia · Tim Kimia',
          coat: '#F8FAFC',
          accent: '#0D9488',
          waypoints: [
            { x: -5, z: 2.5 },
            { x: 5, z: 2.5 },
            { x: 5, z: 8.2 },
            { x: -5, z: 8.2 },
          ],
          speed: 1.85,
        },
        {
          name: 'Rizky · Tim Mikro',
          coat: '#F5F3FF',
          accent: '#7C3AED',
          waypoints: [
            { x: 8.5, z: -1.2 },
            { x: -8.5, z: -1.2 },
            { x: -8.5, z: 2.2 },
            { x: 8.5, z: 2.2 },
          ],
          speed: 1.65,
        },
      ];
      peerConfigs.forEach((peer) => {
        const rig = buildRobloxAvatar(peer.coat, peer.accent, faceTex, !isSoftwareGl);
        rig.group.position.set(peer.waypoints[0].x, 0, peer.waypoints[0].z);
        const plate = createNameplateSprite(peer.name, 'Mahasiswa ATLM', peer.accent);
        plate.position.set(0, 2.8, 0);
        rig.group.add(plate);
        floorGroup.add(rig.group);
        classmateBots.push({
          rig,
          waypoints: peer.waypoints,
          wpIndex: 1,
          speed: peer.speed,
        });
      });

      // Place player at clean spawn point for the floor
      playerRig.group.position.set(0, 0, 7.6);
      playerRig.group.rotation.y = Math.PI;
    };

    rebuildFloorFnRef.current = buildFloorScene;
    buildFloorScene(floorRef.current);

    // 4. Input & Camera Orbit State
    const keys: Record<string, boolean> = {};
    let camYaw = 0; // 0 looks toward -Z
    let camPitch = 0.42;
    let camDist = 10.5;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let velY = 0;
    let walkTime = 0;
    let lastNearestId: string | null = null;
    let currentNearestStation: StationPrompt | null = null;

    const onKeyDown = (e: KeyboardEvent) => {
      if (isModalOpenRef.current) return;
      const code = e.code;
      keys[code] = true;
      if (code === 'Space' && playerRig.group.position.y <= 0.02) {
        velY = 6.8;
      }
      if ((code === 'KeyE' || code === 'Enter') && currentNearestStation) {
        onActivateRef.current(currentNearestStation);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };

    const domEl = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      camYaw -= dx * 0.0065;
      camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.0055, 0.18, 1.05);
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      camDist = THREE.MathUtils.clamp(camDist + e.deltaY * 0.008, 6.0, 17.0);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('wheel', onWheel, { passive: true });

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = Math.max(1, container.clientHeight || window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // WebGL Context Loss safety
    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    domEl.addEventListener('webglcontextlost', onContextLost);
    domEl.addEventListener('webglcontextrestored', onContextRestored);

    // Pre-allocated vectors (zero per-frame heap allocation)
    const _forward = new THREE.Vector3();
    const _right = new THREE.Vector3();
    const _move = new THREE.Vector3();
    const _lookTarget = new THREE.Vector3();

    let prevTime = performance.now();
    let rafId = 0;
    let swTimerId: number | null = null;
    let disposed = false;

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      if (!contextLost) {
        // Movement input (Keyboard + Mobile Virtual Joystick)
        let ix = 0;
        let iz = 0;
        if (!isModalOpenRef.current) {
          if (keys['KeyW'] || keys['ArrowUp']) iz += 1;
          if (keys['KeyS'] || keys['ArrowDown']) iz -= 1;
          if (keys['KeyA'] || keys['ArrowLeft']) ix -= 1;
          if (keys['KeyD'] || keys['ArrowRight']) ix += 1;

          const mob = mobileInputRef.current;
          if (Math.abs(mob.moveX) > 0.05 || Math.abs(mob.moveY) > 0.05) {
            ix += mob.moveX;
            iz -= mob.moveY; // joystick up is negative Y
          }
          if (mob.jumpRequested) {
            mob.jumpRequested = false;
            if (playerRig.group.position.y <= 0.02) {
              velY = 6.8;
            }
          }
        }

        _forward.set(-Math.sin(camYaw), 0, -Math.cos(camYaw));
        _right.set(Math.cos(camYaw), 0, -Math.sin(camYaw));
        _move.set(0, 0, 0).addScaledVector(_forward, iz).addScaledVector(_right, ix);

        const moving = _move.lengthSq() > 0.001;
        if (moving) {
          _move.normalize();
          const speed = 6.8;
          playerRig.group.position.x = THREE.MathUtils.clamp(
            playerRig.group.position.x + _move.x * speed * dt,
            -12.6,
            12.2
          );
          playerRig.group.position.z = THREE.MathUtils.clamp(
            playerRig.group.position.z + _move.z * speed * dt,
            -9.6,
            9.8
          );
          const targetAngle = Math.atan2(_move.x, _move.z);
          let diff = targetAngle - playerRig.group.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          playerRig.group.rotation.y += diff * Math.min(1, dt * 12);

          walkTime += dt * 11;
          const swing = Math.sin(walkTime) * 0.65;
          playerRig.leftLeg.rotation.x = swing;
          playerRig.rightLeg.rotation.x = -swing;
          playerRig.leftArm.rotation.x = -swing * 0.8;
          playerRig.rightArm.rotation.x = swing * 0.8;
        } else {
          playerRig.leftLeg.rotation.x *= 0.84;
          playerRig.rightLeg.rotation.x *= 0.84;
          playerRig.leftArm.rotation.x *= 0.84;
          playerRig.rightArm.rotation.x *= 0.84;
        }

        // Jump physics
        if (playerRig.group.position.y > 0 || velY > 0) {
          playerRig.group.position.y += velY * dt;
          velY -= 19.5 * dt;
          if (playerRig.group.position.y <= 0) {
            playerRig.group.position.y = 0;
            velY = 0;
          }
        }

        // Animate NPCs idle bob
        const tSec = now * 0.001;
        for (const n of npcRigs) {
          n.rig.bodyRoot.position.y = Math.sin(tSec * 2 + n.phase) * 0.035;
        }

        // Animate glowing rings gently
        for (const r of animatedRings) {
          const s = 1 + Math.sin(tSec * 2.8) * 0.04;
          r.scale.set(s, s, 1);
        }

        // Animate roaming classmate peers
        for (const bot of classmateBots) {
          const wp = bot.waypoints[bot.wpIndex];
          const dx = wp.x - bot.rig.group.position.x;
          const dz = wp.z - bot.rig.group.position.z;
          const dist = Math.hypot(dx, dz);
          if (dist < 0.35) {
            bot.wpIndex = (bot.wpIndex + 1) % bot.waypoints.length;
          } else {
            const step = Math.min(dist, bot.speed * dt);
            bot.rig.group.position.x += (dx / dist) * step;
            bot.rig.group.position.z += (dz / dist) * step;
            bot.rig.group.rotation.y = Math.atan2(dx, dz);
            const sw = Math.sin(tSec * 6.5) * 0.45;
            bot.rig.leftLeg.rotation.x = sw;
            bot.rig.rightLeg.rotation.x = -sw;
            bot.rig.leftArm.rotation.x = -sw * 0.7;
            bot.rig.rightArm.rotation.x = sw * 0.7;
          }
        }

        // ProximityPrompt nearest station check
        let nearest: StationPrompt | null = null;
        let bestDist = 3.2;
        const px = playerRig.group.position.x;
        const pz = playerRig.group.position.z;
        for (const st of currentStations) {
          const d = Math.hypot(px - st.x, pz - st.z);
          if (d < bestDist) {
            bestDist = d;
            nearest = st;
          }
        }
        currentNearestStation = nearest;
        const nearestId = nearest ? nearest.id : null;
        if (nearestId !== lastNearestId) {
          lastNearestId = nearestId;
          onNearestRef.current(nearest);
        }

        // Third-person smooth camera follow
        const camX = px + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
        const camY = playerRig.group.position.y + 1.8 + Math.sin(camPitch) * camDist;
        const camZ = pz + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
        camera.position.set(camX, camY, camZ);
        _lookTarget.set(px, playerRig.group.position.y + 1.5, pz);
        camera.lookAt(_lookTarget);

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        const gl = renderer.getContext();
        gl.finish();
        swTimerId = window.setTimeout(tick, 32);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      if (swTimerId !== null) window.clearTimeout(swTimerId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      domEl.removeEventListener('webglcontextrestored', onContextRestored);

      disposeGroup(floorGroup);
      disposeGroup(playerRig.group);
      faceTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [mobileInputRef]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full select-none"
      aria-label={`Simulasi Rumah Sakit 3D Lantai ${activeFloor} untuk ${playerName}`}
    />
  );
};
