import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface LaptopProjectionMetrics {
  lidX: number;
  lidY: number;
  lidW: number;
  deckY: number;
  fadeFrom: number;
  fadeSpan: number;
  open: number;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function createKeyboardDeckTexture(theme: 'dark' | 'light'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;
  const isLight = theme === 'light';

  // Anodized deck surface
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  if (isLight) {
    bg.addColorStop(0, '#e3ebef');
    bg.addColorStop(1, '#cfd9e0');
  } else {
    bg.addColorStop(0, '#0e1718');
    bg.addColorStop(1, '#091012');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Speaker grilles subtle dot pattern
  ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.22)' : 'rgba(0, 0, 0, 0.55)';
  for (const sideX of [54, 1146]) {
    for (let y = 72; y < 342; y += 11) {
      for (let x = sideX; x < sideX + 80; x += 11) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Recessed keyboard well
  const kbX = 186;
  const kbY = 56;
  const kbW = 908;
  const kbH = 296;
  ctx.fillStyle = isLight ? '#b8c5ce' : '#060a0b';
  ctx.beginPath();
  ctx.roundRect(kbX, kbY, kbW, kbH, 14);
  ctx.fill();
  ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(0, 191, 165, 0.14)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Key rows
  const rows = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4],
    [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.7],
    [2.2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.2],
    [1.1, 1.1, 1.1, 1.3, 4.8, 1.3, 1.1, 1, 1, 1],
  ];

  const pad = 12;
  const gap = 7;
  const rowHeight = (kbH - pad * 2 - gap * (rows.length - 1)) / rows.length;

  rows.forEach((row, rIdx) => {
    const totalUnits = row.reduce((acc, u) => acc + u, 0);
    const totalGap = gap * (row.length - 1);
    const unitWidth = (kbW - pad * 2 - totalGap) / totalUnits;
    let cursorX = kbX + pad;
    const keyY = kbY + pad + rIdx * (rowHeight + gap);

    row.forEach((units) => {
      const keyW = units * unitWidth;
      const keyGrad = ctx.createLinearGradient(0, keyY, 0, keyY + rowHeight);
      if (isLight) {
        keyGrad.addColorStop(0, '#2a3542');
        keyGrad.addColorStop(1, '#1a232e');
      } else {
        keyGrad.addColorStop(0, '#162324');
        keyGrad.addColorStop(1, '#0d1517');
      }
      ctx.fillStyle = keyGrad;
      ctx.beginPath();
      ctx.roundRect(cursorX, keyY, keyW, rowHeight, 6);
      ctx.fill();

      // Subtle top rim reflection
      ctx.strokeStyle = isLight ? 'rgba(255, 255, 255, 0.14)' : 'rgba(124, 234, 217, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();
      cursorX += keyW + gap;
    });
  });

  // Glass Trackpad
  const tpW = 390;
  const tpH = 216;
  const tpX = (canvas.width - tpW) / 2;
  const tpY = 388;
  const tpGrad = ctx.createLinearGradient(tpX, tpY, tpX, tpY + tpH);
  if (isLight) {
    tpGrad.addColorStop(0, '#d8e2e8');
    tpGrad.addColorStop(1, '#cad6de');
  } else {
    tpGrad.addColorStop(0, '#131f21');
    tpGrad.addColorStop(1, '#0b1315');
  }
  ctx.fillStyle = tpGrad;
  ctx.beginPath();
  ctx.roundRect(tpX, tpY, tpW, tpH, 16);
  ctx.fill();
  ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(124, 234, 217, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawNuvetEmblemPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Minimalist NUVET cloud + ascending pulse arrow silhouette
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 6.5;

  // Outer cloud arc
  ctx.beginPath();
  ctx.moveTo(-42, 22);
  ctx.bezierCurveTo(-60, 22, -68, 8, -62, -6);
  ctx.bezierCurveTo(-56, -18, -42, -20, -34, -14);
  ctx.bezierCurveTo(-30, -34, -10, -44, 10, -36);
  ctx.bezierCurveTo(24, -30, 32, -16, 30, -4);
  ctx.stroke();

  // Bottom cloud return + right lobe
  ctx.beginPath();
  ctx.moveTo(42, -2);
  ctx.bezierCurveTo(56, 0, 62, 14, 52, 22);
  ctx.lineTo(-14, 22);
  ctx.stroke();

  // Ascending pulse arrow
  ctx.beginPath();
  ctx.moveTo(-36, 22);
  ctx.lineTo(-10, -4);
  ctx.lineTo(4, 10);
  ctx.lineTo(44, -30);
  ctx.stroke();

  // Arrowhead
  ctx.beginPath();
  ctx.moveTo(28, -32);
  ctx.lineTo(46, -32);
  ctx.lineTo(46, -14);
  ctx.stroke();

  ctx.restore();
}

function createLidBackMaps(theme: 'dark' | 'light'): {
  colorMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 1280;
  const h = 620;
  const isLight = theme === 'light';

  // 1. Albedo / Brushed Aluminum Color Map
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext('2d')!;

  const baseGrad = cCtx.createLinearGradient(0, 0, 0, h);
  if (isLight) {
    baseGrad.addColorStop(0, '#e3eaef');
    baseGrad.addColorStop(0.45, '#d5dfe6');
    baseGrad.addColorStop(1, '#c3cfd9');
  } else {
    baseGrad.addColorStop(0, '#1e2b31');
    baseGrad.addColorStop(0.5, '#131d22');
    baseGrad.addColorStop(1, '#0b1216');
  }
  cCtx.fillStyle = baseGrad;
  cCtx.fillRect(0, 0, w, h);

  // Subtle radial sheen in center of lid
  const radial = cCtx.createRadialGradient(w * 0.5, h * 0.45, 30, w * 0.5, h * 0.45, w * 0.55);
  radial.addColorStop(0, isLight ? 'rgba(255,255,255,0.22)' : 'rgba(56,189,248,0.06)');
  radial.addColorStop(1, 'rgba(0,0,0,0)');
  cCtx.fillStyle = radial;
  cCtx.fillRect(0, 0, w, h);

  // Brushed metal horizontal grain
  for (let i = 0; i < 620; i++) {
    const y = (i / 620) * h;
    const alpha = (i % 7 === 0 ? 0.045 : 0.018) * (isLight ? 0.9 : 1.0);
    cCtx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    cCtx.fillRect(0, y, w, 1);
  }

  // Chamfered perimeter rim line
  cCtx.strokeStyle = isLight ? 'rgba(255,255,255,0.65)' : 'rgba(124,234,217,0.16)';
  cCtx.lineWidth = 3;
  cCtx.beginPath();
  cCtx.roundRect(22, 22, w - 44, h - 44, 24);
  cCtx.stroke();

  cCtx.strokeStyle = isLight ? 'rgba(15,23,42,0.10)' : 'rgba(0,0,0,0.45)';
  cCtx.lineWidth = 2;
  cCtx.beginPath();
  cCtx.roundRect(25, 25, w - 50, h - 50, 22);
  cCtx.stroke();

  // Subtle engraved NUVET emblem centered on lid
  cCtx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.20)' : 'rgba(184, 245, 234, 0.24)';
  drawNuvetEmblemPath(cCtx, w * 0.5, h * 0.52, 1.45);

  // 2. Roughness Map (satin brushed aluminum vs mirror-polished emblem & edge)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.fillStyle = isLight ? 'rgb(138, 138, 138)' : 'rgb(120, 120, 120)';
  rCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < 400; i++) {
    const y = (i / 400) * h;
    const v = i % 2 === 0 ? 148 : 114;
    rCtx.fillStyle = `rgba(${v},${v},${v},0.35)`;
    rCtx.fillRect(0, y, w, 1.2);
  }

  // Lower roughness (glossier) on engraved emblem & rim bevel
  rCtx.strokeStyle = 'rgb(34, 34, 34)';
  rCtx.lineWidth = 3;
  rCtx.beginPath();
  rCtx.roundRect(22, 22, w - 44, h - 44, 24);
  rCtx.stroke();
  rCtx.strokeStyle = 'rgb(28, 28, 28)';
  drawNuvetEmblemPath(rCtx, w * 0.5, h * 0.52, 1.45);

  // 3. Bump Map (micro-grain + recessed emblem groove)
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = 'rgb(128, 128, 128)';
  bCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < 400; i++) {
    const y = (i / 400) * h;
    const v = i % 2 === 0 ? 136 : 120;
    bCtx.fillStyle = `rgb(${v},${v},${v})`;
    bCtx.fillRect(0, y, w, 1);
  }
  bCtx.strokeStyle = 'rgb(92, 92, 92)';
  drawNuvetEmblemPath(bCtx, w * 0.5, h * 0.52, 1.45);

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);

  return { colorMap, roughnessMap, bumpMap };
}

export class LaptopScene3D {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private laptopGroup: THREE.Group;
  private lidPivot: THREE.Group;
  private streaksGroup: THREE.Group;
  private streakMaterial: THREE.LineBasicMaterial;
  private screenTexture: THREE.Texture | null = null;
  private deckTexture: THREE.CanvasTexture;
  private lidMaps: {
    colorMap: THREE.CanvasTexture;
    roughnessMap: THREE.CanvasTexture;
    bumpMap: THREE.CanvasTexture;
  };
  private envRenderTarget: THREE.WebGLRenderTarget;
  private width = 1;
  private height = 1;

  // Anchors in local space for accurate 2D DOM overlay synchronization
  private lidTopAnchor = new THREE.Object3D();
  private lidLeftAnchor = new THREE.Object3D();
  private lidRightAnchor = new THREE.Object3D();
  private deckCenterAnchor = new THREE.Object3D();
  private deckBottomAnchor = new THREE.Object3D();

  constructor(container: HTMLElement, theme: 'dark' | 'light' = 'dark') {
    const isLight = theme === 'light';
    this.width = container.clientWidth || window.innerWidth;
    this.height = container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(this.width, this.height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    container.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';

    this.scene = new THREE.Scene();

    // Studio environment reflections so brushed aluminum catches sliding highlights as lid moves
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRenderTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    this.scene.environmentIntensity = isLight ? 0.72 : 0.62;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(32, this.width / this.height, 0.1, 60);
    this.updateCameraDistance();

    // Lighting tailored to anodized aluminum + NUVET teal/blue rim highlights
    const ambient = new THREE.AmbientLight(isLight ? '#ffffff' : '#c7e6e2', isLight ? 1.35 : 0.85);
    this.scene.add(ambient);

    const topKey = new THREE.DirectionalLight('#ffffff', isLight ? 2.1 : 1.6);
    topKey.position.set(1.5, 4.5, 3.2);
    this.scene.add(topKey);

    const tealRim = new THREE.DirectionalLight('#00bfa5', isLight ? 1.1 : 1.7);
    tealRim.position.set(-3.2, 2.1, -1.2);
    this.scene.add(tealRim);

    const blueRim = new THREE.DirectionalLight('#087fc2', isLight ? 1.4 : 2.6);
    blueRim.position.set(3.4, 1.5, -1.6);
    this.scene.add(blueRim);

    // Radial Warp Streaks
    this.streaksGroup = new THREE.Group();
    this.streaksGroup.position.set(0, 0.15, -1.8);
    const streakPositions: number[] = [];
    const streakCount = 46;
    for (let i = 0; i < streakCount; i++) {
      const angle = (i / streakCount) * Math.PI * 2 + (i % 3) * 0.08;
      const rInner = 1.45 + (i % 5) * 0.35;
      const rOuter = rInner + 0.55 + (i % 4) * 0.42;
      const zDepth = -((i % 6) * 0.25);
      streakPositions.push(
        Math.cos(angle) * rInner,
        Math.sin(angle) * rInner * 0.72,
        zDepth,
        Math.cos(angle) * rOuter,
        Math.sin(angle) * rOuter * 0.72,
        zDepth + 0.35
      );
    }
    const streakGeo = new THREE.BufferGeometry();
    streakGeo.setAttribute('position', new THREE.Float32BufferAttribute(streakPositions, 3));
    this.streakMaterial = new THREE.LineBasicMaterial({
      color: isLight ? '#087fc2' : '#66d9ff',
      transparent: true,
      opacity: 0,
    });
    this.streaksGroup.add(new THREE.LineSegments(streakGeo, this.streakMaterial));
    this.scene.add(this.streaksGroup);

    // Laptop Group
    this.laptopGroup = new THREE.Group();
    this.scene.add(this.laptopGroup);

    const chassisMaterial = new THREE.MeshStandardMaterial({
      color: isLight ? '#d8e2e8' : '#152026',
      metalness: isLight ? 0.72 : 0.84,
      roughness: isLight ? 0.34 : 0.32,
    });

    const lidWidth = 4.04;
    const lidHeight = 1.96;
    const baseDepth = 2.04;
    const baseThickness = 0.072;

    // Base chassis with smooth unibody rounded corners
    const baseGeo = new RoundedBoxGeometry(lidWidth, baseThickness, baseDepth, 4, 0.024);
    const baseMesh = new THREE.Mesh(baseGeo, chassisMaterial);
    this.laptopGroup.add(baseMesh);

    // Front thumb notch recess (visual cue for opening lid)
    const notchMesh = new THREE.Mesh(
      new RoundedBoxGeometry(0.46, 0.022, 0.036, 2, 0.008),
      new THREE.MeshStandardMaterial({
        color: isLight ? '#9aa9b5' : '#080e12',
        metalness: 0.7,
        roughness: 0.4,
      })
    );
    notchMesh.position.set(0, baseThickness * 0.38, baseDepth * 0.5 - 0.004);
    this.laptopGroup.add(notchMesh);

    // Subtle front aluminum bevel strip so closed laptop catches light at scroll=0
    const frontRimGeo = new THREE.BoxGeometry(lidWidth * 0.96, 0.014, 0.022);
    const frontRimMat = new THREE.MeshStandardMaterial({
      color: isLight ? '#b4d6e4' : '#24b6d4',
      metalness: 0.82,
      roughness: 0.22,
      emissive: '#087fc2',
      emissiveIntensity: isLight ? 0.1 : 0.32,
    });
    const frontRim = new THREE.Mesh(frontRimGeo, frontRimMat);
    frontRim.position.set(0, baseThickness * 0.45, baseDepth * 0.5 - 0.004);
    this.laptopGroup.add(frontRim);

    // Keyboard + Trackpad Deck Plane
    this.deckTexture = createKeyboardDeckTexture(theme);
    const deckMat = new THREE.MeshStandardMaterial({
      map: this.deckTexture,
      roughness: 0.55,
      metalness: 0.25,
    });
    const deckPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(lidWidth * 0.96, baseDepth * 0.94),
      deckMat
    );
    deckPlane.rotation.x = -Math.PI / 2;
    deckPlane.position.set(0, baseThickness * 0.5 + 0.002, 0.02);
    this.laptopGroup.add(deckPlane);

    // Deck projection anchors
    this.deckCenterAnchor.position.set(0, baseThickness * 0.5, 0.42);
    this.deckBottomAnchor.position.set(0, -baseThickness * 0.5, baseDepth * 0.5);
    this.laptopGroup.add(this.deckCenterAnchor, this.deckBottomAnchor);

    // Lid Hinge Pivot
    this.lidPivot = new THREE.Group();
    this.lidPivot.position.set(0, baseThickness * 0.5, -baseDepth * 0.5 + 0.04);
    this.laptopGroup.add(this.lidPivot);

    // Hinge cylinder
    const hingeGeo = new THREE.CylinderGeometry(0.032, 0.032, lidWidth * 0.78, 16);
    hingeGeo.rotateZ(Math.PI / 2);
    const hingeMesh = new THREE.Mesh(
      hingeGeo,
      new THREE.MeshStandardMaterial({ color: '#080e10', metalness: 0.9, roughness: 0.2 })
    );
    this.lidPivot.add(hingeMesh);

    // Lid Aluminum Unibody Shell with rounded corners
    const lidGeo = new RoundedBoxGeometry(lidWidth, lidHeight, 0.048, 4, 0.02);
    const lidMesh = new THREE.Mesh(lidGeo, chassisMaterial);
    lidMesh.position.set(0, lidHeight * 0.5, -0.024);
    this.lidPivot.add(lidMesh);

    // Brushed Aluminum Backplate Plane (PBR color + roughness + bump + engraved NUVET emblem)
    this.lidMaps = createLidBackMaps(theme);
    const lidBackMat = new THREE.MeshStandardMaterial({
      map: this.lidMaps.colorMap,
      roughnessMap: this.lidMaps.roughnessMap,
      bumpMap: this.lidMaps.bumpMap,
      bumpScale: 0.008,
      metalness: isLight ? 0.72 : 0.85,
      roughness: isLight ? 0.42 : 0.38,
    });
    const lidBackPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(lidWidth * 0.978, lidHeight * 0.968),
      lidBackMat
    );
    lidBackPlane.position.set(0, lidHeight * 0.5, -0.049);
    // Flip Y & Z so emblem & brushed top/bottom orient cleanly when lid rests closed toward viewer
    lidBackPlane.rotation.y = Math.PI;
    lidBackPlane.rotation.z = Math.PI;
    this.lidPivot.add(lidBackPlane);

    // Glossy Dark Bezel
    const bezelGeo = new THREE.PlaneGeometry(lidWidth * 0.978, lidHeight * 0.964);
    const bezelMat = new THREE.MeshStandardMaterial({
      color: '#05080a',
      roughness: 0.16,
      metalness: 0.3,
    });
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.set(0, lidHeight * 0.5, 0.002);
    this.lidPivot.add(bezelMesh);

    // Widescreen Display (exact 1843:853 aspect matching new NUVET hero mockup)
    const screenW = lidWidth * 0.95;
    const screenH = screenW * (853 / 1843);
    const screenGeo = new THREE.PlaneGeometry(screenW, screenH);
    const screenMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      toneMapped: false,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, lidHeight * 0.505, 0.005);
    this.lidPivot.add(screenMesh);

    // Camera dot at top bezel
    const camDot = new THREE.Mesh(
      new THREE.CircleGeometry(0.013, 16),
      new THREE.MeshBasicMaterial({ color: '#1b3538' })
    );
    camDot.position.set(0, lidHeight * 0.968, 0.006);
    this.lidPivot.add(camDot);

    // Lid projection anchors
    this.lidTopAnchor.position.set(0, lidHeight, 0);
    this.lidLeftAnchor.position.set(-lidWidth * 0.5, lidHeight * 0.5, 0);
    this.lidRightAnchor.position.set(lidWidth * 0.5, lidHeight * 0.5, 0);
    this.lidPivot.add(this.lidTopAnchor, this.lidLeftAnchor, this.lidRightAnchor);

    // Load new widescreen NUVET Painel de Controle texture
    const loader = new THREE.TextureLoader();
    loader.load('/assets/screenshots/2026-12-28/dashboard-hero-desktop.webp', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      this.screenTexture = tex;
      screenMat.map = tex;
      screenMat.needsUpdate = true;
      this.renderer.render(this.scene, this.camera);
    });

    this.update(0);
  }

  private updateCameraDistance() {
    const aspect = this.width / Math.max(1, this.height);
    this.camera.aspect = aspect;
    // Scale distance so wider 4.04-unit laptop fits inside viewport width (incl. 390px mobile)
    // and leaves clean headroom beneath the floating header for the giant wordmark.
    const dist =
      aspect < 0.55
        ? 16.8
        : aspect < 0.72
          ? 14.0
          : aspect < 1.0
            ? 10.6
            : aspect < 1.3
              ? 8.5
              : 7.45;
    this.camera.position.set(0, 0.45, dist);
    this.camera.lookAt(0, -0.1, 0);
    this.camera.updateProjectionMatrix();
  }

  public resize(width: number, height: number) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.renderer.setSize(this.width, this.height);
    this.updateCameraDistance();
  }

  private projectPoint(obj: THREE.Object3D): { x: number; y: number } {
    const vec = new THREE.Vector3();
    obj.getWorldPosition(vec);
    vec.project(this.camera);
    return {
      x: (vec.x * 0.5 + 0.5) * this.width,
      y: (-vec.y * 0.5 + 0.5) * this.height,
    };
  }

  public update(progress: number): LaptopProjectionMetrics {
    const p = clamp01(progress);
    const open = smoothstep(0.05, 0.76, p);
    const rise = smoothstep(0.0, 0.85, p);

    // Hinge opens from flat/cracked (+1.54 rad) at bottom edge to upright showcase (-0.11 rad)
    const closedAngle = 1.54;
    const openAngle = -0.11;
    this.lidPivot.rotation.x = THREE.MathUtils.lerp(closedAngle, openAngle, open);

    // Laptop rises from bottom edge (peeking brushed lid & thumb notch at p=0) into showcase
    this.laptopGroup.position.set(
      0,
      THREE.MathUtils.lerp(-2.42, -1.04, rise),
      THREE.MathUtils.lerp(-0.5, 0.0, rise)
    );
    this.laptopGroup.rotation.x = THREE.MathUtils.lerp(0.18, 0.12, rise);

    // Radial warp streaks appear mid-opening and expand outward
    const streakPhase = smoothstep(0.28, 0.92, p);
    this.streakMaterial.opacity = streakPhase * 0.34;
    const streakScale = 0.86 + streakPhase * 0.36;
    this.streaksGroup.scale.set(streakScale, streakScale, 1);

    this.laptopGroup.updateMatrixWorld(true);
    this.renderer.render(this.scene, this.camera);

    const lidTop = this.projectPoint(this.lidTopAnchor);
    const lidLeft = this.projectPoint(this.lidLeftAnchor);
    const lidRight = this.projectPoint(this.lidRightAnchor);
    const deckCenter = this.projectPoint(this.deckCenterAnchor);
    const deckBottom = this.projectPoint(this.deckBottomAnchor);

    const lidW = Math.max(200, Math.abs(lidRight.x - lidLeft.x));
    const fadeFrom = Math.min(deckCenter.y - 20, this.height * 0.79);
    const fadeSpan = Math.max(54, deckBottom.y - fadeFrom + 28);

    return {
      lidX: lidTop.x,
      lidY: lidTop.y,
      lidW,
      deckY: deckCenter.y,
      fadeFrom,
      fadeSpan,
      open,
    };
  }

  public dispose() {
    this.deckTexture.dispose();
    this.lidMaps.colorMap.dispose();
    this.lidMaps.roughnessMap.dispose();
    this.lidMaps.bumpMap.dispose();
    this.envRenderTarget.dispose();
    this.screenTexture?.dispose();
    this.streakMaterial.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
