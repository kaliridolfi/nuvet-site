import * as THREE from 'three';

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

function createKeyboardDeckTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  // Anodized deck surface
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#0e1718');
  bg.addColorStop(1, '#091012');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Speaker grilles subtle dot pattern
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  for (const sideX of [48, 920]) {
    for (let y = 76; y < 340; y += 11) {
      for (let x = sideX; x < sideX + 56; x += 11) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Recessed keyboard well
  const kbX = 126;
  const kbY = 58;
  const kbW = 772;
  const kbH = 304;
  ctx.fillStyle = '#060a0b';
  ctx.beginPath();
  ctx.roundRect(kbX, kbY, kbW, kbH, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 191, 165, 0.14)';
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
      keyGrad.addColorStop(0, '#162324');
      keyGrad.addColorStop(1, '#0d1517');
      ctx.fillStyle = keyGrad;
      ctx.beginPath();
      ctx.roundRect(cursorX, keyY, keyW, rowHeight, 6);
      ctx.fill();

      // Subtle top rim reflection + teal-tinted key glow
      ctx.strokeStyle = 'rgba(124, 234, 217, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();
      cursorX += keyW + gap;
    });
  });

  // Glass Trackpad
  const tpW = 356;
  const tpH = 228;
  const tpX = (canvas.width - tpW) / 2;
  const tpY = 402;
  const tpGrad = ctx.createLinearGradient(tpX, tpY, tpX, tpY + tpH);
  tpGrad.addColorStop(0, '#131f21');
  tpGrad.addColorStop(1, '#0b1315');
  ctx.fillStyle = tpGrad;
  ctx.beginPath();
  ctx.roundRect(tpX, tpY, tpW, tpH, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(124, 234, 217, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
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
  private width = 1;
  private height = 1;

  // Anchors in local space for accurate 2D DOM overlay synchronization
  private lidTopAnchor = new THREE.Object3D();
  private lidLeftAnchor = new THREE.Object3D();
  private lidRightAnchor = new THREE.Object3D();
  private deckCenterAnchor = new THREE.Object3D();
  private deckBottomAnchor = new THREE.Object3D();

  constructor(container: HTMLElement) {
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
    this.camera = new THREE.PerspectiveCamera(32, this.width / this.height, 0.1, 60);
    this.updateCameraDistance();

    // Lighting tailored to anodized dark aluminum + NUVET teal/blue rim highlights
    const ambient = new THREE.AmbientLight('#c7e6e2', 0.85);
    this.scene.add(ambient);

    const topKey = new THREE.DirectionalLight('#ffffff', 1.6);
    topKey.position.set(1.5, 4.5, 3.2);
    this.scene.add(topKey);

    const tealRim = new THREE.DirectionalLight('#00bfa5', 1.7);
    tealRim.position.set(-3.2, 2.1, -1.2);
    this.scene.add(tealRim);

    const blueRim = new THREE.DirectionalLight('#087fc2', 2.6);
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
      color: '#66d9ff',
      transparent: true,
      opacity: 0,
    });
    this.streaksGroup.add(new THREE.LineSegments(streakGeo, this.streakMaterial));
    this.scene.add(this.streaksGroup);

    // Laptop Group
    this.laptopGroup = new THREE.Group();
    this.scene.add(this.laptopGroup);

    const chassisMaterial = new THREE.MeshStandardMaterial({
      color: '#111c1e',
      metalness: 0.78,
      roughness: 0.28,
    });

    const lidWidth = 3.36;
    const lidHeight = 2.14;
    const baseDepth = 2.22;
    const baseThickness = 0.072;

    // Base chassis
    const baseGeo = new THREE.BoxGeometry(lidWidth, baseThickness, baseDepth);
    const baseMesh = new THREE.Mesh(baseGeo, chassisMaterial);
    this.laptopGroup.add(baseMesh);

    // Subtle front aluminum bevel strip so closed laptop catches light at scroll=0
    const frontRimGeo = new THREE.BoxGeometry(lidWidth * 0.996, 0.018, 0.03);
    const frontRimMat = new THREE.MeshStandardMaterial({
      color: '#24b6d4',
      metalness: 0.85,
      roughness: 0.22,
      emissive: '#087fc2',
      emissiveIntensity: 0.34,
    });
    const frontRim = new THREE.Mesh(frontRimGeo, frontRimMat);
    frontRim.position.set(0, baseThickness * 0.48, baseDepth * 0.5);
    this.laptopGroup.add(frontRim);

    // Keyboard + Trackpad Deck Plane
    this.deckTexture = createKeyboardDeckTexture();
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

    // Lid Aluminum Backplate
    const lidGeo = new THREE.BoxGeometry(lidWidth, lidHeight, 0.045);
    const lidMesh = new THREE.Mesh(lidGeo, chassisMaterial);
    lidMesh.position.set(0, lidHeight * 0.5, -0.022);
    this.lidPivot.add(lidMesh);

    // Glossy Dark Bezel
    const bezelGeo = new THREE.PlaneGeometry(lidWidth * 0.975, lidHeight * 0.965);
    const bezelMat = new THREE.MeshStandardMaterial({
      color: '#05080a',
      roughness: 0.16,
      metalness: 0.3,
    });
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.set(0, lidHeight * 0.5, 0.002);
    this.lidPivot.add(bezelMesh);

    // 16:10 Screen Display (Real NUVET Painel de Controle)
    const screenW = lidWidth * 0.945;
    const screenH = screenW * (10 / 16); // exact 16:10 aspect matching 1600x1000 screenshot
    const screenGeo = new THREE.PlaneGeometry(screenW, screenH);
    const screenMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      toneMapped: false,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, lidHeight * 0.51, 0.005);
    this.lidPivot.add(screenMesh);

    // Camera dot at top bezel
    const camDot = new THREE.Mesh(
      new THREE.CircleGeometry(0.014, 16),
      new THREE.MeshBasicMaterial({ color: '#1b3538' })
    );
    camDot.position.set(0, lidHeight * 0.965, 0.006);
    this.lidPivot.add(camDot);

    // Lid projection anchors
    this.lidTopAnchor.position.set(0, lidHeight, 0);
    this.lidLeftAnchor.position.set(-lidWidth * 0.5, lidHeight * 0.5, 0);
    this.lidRightAnchor.position.set(lidWidth * 0.5, lidHeight * 0.5, 0);
    this.lidPivot.add(this.lidTopAnchor, this.lidLeftAnchor, this.lidRightAnchor);

    // Load real NUVET Painel de Controle texture
    const loader = new THREE.TextureLoader();
    loader.load('/assets/screenshots/2026-10-08/dashboard-desktop-1600.webp', (tex) => {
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
    // Scale distance so laptop + full giant wordmark above lid fit cleanly beneath the floating header
    const dist = aspect < 0.72 ? 9.6 : aspect < 1.0 ? 8.1 : aspect < 1.3 ? 7.0 : 6.45;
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

    // Laptop rises from bottom edge (barely peeking rim at p=0) into balanced showcase beneath header
    this.laptopGroup.position.set(
      0,
      THREE.MathUtils.lerp(-2.22, -0.88, rise),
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
    this.screenTexture?.dispose();
    this.streakMaterial.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
