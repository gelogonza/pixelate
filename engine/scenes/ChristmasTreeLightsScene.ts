import * as THREE from 'three';
import type { FrameInfo, IScene, ParameterDefinition, ParameterMap, Preset, SceneContext } from '../types';

export const CHRISTMAS_TREE_PARAM_DEFS: ParameterDefinition[] = [
  {
    key: 'treeHeight',
    name: 'Tree Height',
    type: 'number',
    default: 2.4,
    min: 1.6,
    max: 3.4,
    step: 0.1,
    category: 'Geometry',
  },
  {
    key: 'treeRadius',
    name: 'Tree Base Radius',
    type: 'number',
    default: 1.05,
    min: 0.6,
    max: 1.6,
    step: 0.05,
    category: 'Geometry',
  },
  {
    key: 'tierCount',
    name: 'Branch Tiers',
    type: 'number',
    default: 7,
    min: 4,
    max: 12,
    step: 1,
    category: 'Geometry',
    description: 'Drooping branch layers, like a stacked pine silhouette rather than a smooth cone',
  },
  {
    key: 'branchDroop',
    name: 'Branch Droop',
    type: 'number',
    default: 0.68,
    min: 0.3,
    max: 0.9,
    step: 0.02,
    category: 'Geometry',
    description: 'How far each tier narrows before the next one flares back out',
  },
  {
    key: 'needleDensity',
    name: 'Needle Density',
    type: 'number',
    default: 1.0,
    min: 0.5,
    max: 2.0,
    step: 0.1,
    category: 'Geometry',
  },
  {
    key: 'needleColor',
    name: 'Needle Color',
    type: 'color',
    default: '#0a3a20',
    category: 'Materials',
  },
  {
    key: 'needleAccentColor',
    name: 'Needle Highlight',
    type: 'color',
    default: '#2aa363',
    category: 'Materials',
  },
  {
    key: 'needleVariation',
    name: 'Needle Speckle',
    type: 'number',
    default: 0.32,
    min: 0.0,
    max: 0.6,
    step: 0.02,
    category: 'Materials',
    description: 'Per-sample color jitter so the foliage reads as texture, not a flat cone',
  },
  {
    key: 'trunkColor',
    name: 'Trunk Color',
    type: 'color',
    default: '#3f2616',
    category: 'Materials',
  },
  {
    key: 'starColor',
    name: 'Star Color',
    type: 'color',
    default: '#ffe08a',
    category: 'Materials',
  },
  {
    key: 'groundColor',
    name: 'Snow Ground Color',
    type: 'color',
    default: '#e9eef3',
    category: 'Materials',
  },
  {
    key: 'lightCount',
    name: 'Light Count',
    type: 'number',
    default: 130,
    min: 40,
    max: 260,
    step: 10,
    category: 'Lights',
  },
  {
    key: 'lightTurns',
    name: 'Garland Turns',
    type: 'number',
    default: 7,
    min: 3,
    max: 14,
    step: 1,
    category: 'Lights',
  },
  {
    key: 'lightPalette',
    name: 'Light Palette',
    type: 'select',
    default: 'classic',
    options: [
      { label: 'Classic (red/gold/green/blue)', value: 'classic' },
      { label: 'Warm White', value: 'warm_white' },
      { label: 'Rainbow', value: 'rainbow' },
    ],
    category: 'Lights',
  },
  {
    key: 'lightBrightness',
    name: 'Light Brightness',
    type: 'number',
    default: 1.2,
    min: 0.6,
    max: 2.0,
    step: 0.1,
    category: 'Lights',
    description: 'Overall bloom strength of the garland and star',
  },
  {
    key: 'twinkleSpeed',
    name: 'Twinkle Speed',
    type: 'number',
    default: 1.0,
    min: 0.2,
    max: 3.0,
    step: 0.1,
    category: 'Lights',
  },
  {
    key: 'sparkleThreshold',
    name: 'Sparkle Threshold',
    type: 'number',
    default: 0.78,
    min: 0.5,
    max: 0.98,
    step: 0.02,
    category: 'Lights',
    description: 'Lights brighter than this flare into an embedded-letter sparkle for one beat',
  },
  {
    key: 'presentCount',
    name: 'Presents',
    type: 'number',
    default: 5,
    min: 0,
    max: 8,
    step: 1,
    category: 'Base',
  },
  {
    key: 'snowCount',
    name: 'Falling Snow',
    type: 'number',
    default: 140,
    min: 0,
    max: 400,
    step: 20,
    category: 'Weather',
  },
  {
    key: 'snowSpeed',
    name: 'Snow Fall Speed',
    type: 'number',
    default: 0.7,
    min: 0.1,
    max: 2.0,
    step: 0.1,
    category: 'Weather',
  },
  {
    key: 'bokehCount',
    name: 'Background Bokeh',
    type: 'number',
    default: 70,
    min: 0,
    max: 160,
    step: 10,
    category: 'Weather',
    description: 'Soft out-of-focus sparkle scattered behind the tree',
  },
  {
    key: 'sway',
    name: 'Wind Sway',
    type: 'number',
    default: 0.1,
    min: 0.0,
    max: 0.5,
    step: 0.02,
    category: 'Motion',
  },
];

const BASE_RENDERER_PARAMS = {
  charRamp: 'detailed',
  fontSize: 10,
  fontFamily: 'JetBrains Mono',
  embeddedMessage: 'joy ',
  directionalEdges: true,
  edgeThreshold: 0.26,
  edgeBoost: 1.3,
  specularPower: 26,
  specularIntensity: 0.35,
  multiscaleGlow: true,
  glowIntensity: 1.35,
  emissionBoost: 0.8,
  backgroundColor: '#03060d',
};

export const CHRISTMAS_TREE_PRESETS: Preset[] = [
  {
    id: 'classic_evening',
    name: 'Classic Evening (ASCII)',
    sceneId: 'christmas_tree_lights',
    rendererId: 'ascii',
    sceneParams: {
      treeHeight: 2.4,
      treeRadius: 1.05,
      tierCount: 7,
      branchDroop: 0.68,
      needleDensity: 1.0,
      needleColor: '#0a3a20',
      needleAccentColor: '#2aa363',
      needleVariation: 0.32,
      trunkColor: '#3f2616',
      starColor: '#ffe08a',
      groundColor: '#e9eef3',
      lightCount: 130,
      lightTurns: 7,
      lightPalette: 'classic',
      lightBrightness: 1.2,
      twinkleSpeed: 1.0,
      sparkleThreshold: 0.78,
      presentCount: 5,
      snowCount: 140,
      snowSpeed: 0.7,
      bokehCount: 70,
      sway: 0.1,
    },
    rendererParams: BASE_RENDERER_PARAMS,
    cameraParams: {
      distance: 6.8,
      fov: 38,
      elevation: 19,
      azimuth: 18,
      autoRotate: true,
      autoRotateSpeed: 8,
      targetY: 1.0,
    },
    overlayParams: {
      enabled: true,
      title: 'CHRISTMAS TREE',
      subtitle: 'GARLAND // TWINKLE LOOP',
      watermark: '@pixelate',
      fontFamily: "'JetBrains Mono', monospace",
      titleSize: 40,
      subtitleSize: 18,
      watermarkSize: 15,
      color: '#ffe08a',
      opacity: 0.9,
      position: 'bottom',
      fadeInDuration: 0.6,
      fadeOutDuration: 0.6,
      subtleGlow: true,
    },
    duration: 8.0,
    fps: 30,
    aspectRatio: '9:16',
  },
  {
    id: 'rainbow_rink',
    name: 'Rainbow Rink (Dither)',
    sceneId: 'christmas_tree_lights',
    rendererId: 'dither',
    sceneParams: {
      treeHeight: 2.6,
      treeRadius: 1.15,
      tierCount: 8,
      branchDroop: 0.7,
      needleDensity: 1.1,
      needleColor: '#0a3a20',
      needleAccentColor: '#2aa363',
      needleVariation: 0.3,
      trunkColor: '#3f2616',
      starColor: '#ffffff',
      groundColor: '#e9eef3',
      lightCount: 170,
      lightTurns: 9,
      lightPalette: 'rainbow',
      lightBrightness: 1.3,
      twinkleSpeed: 1.4,
      sparkleThreshold: 0.76,
      presentCount: 6,
      snowCount: 180,
      snowSpeed: 0.9,
      bokehCount: 90,
      sway: 0.14,
    },
    rendererParams: {
      pixelSize: 6,
      palette: 'cyberpunk',
      ditherMatrix: 'bayer4',
      ditherAmount: 1.0,
      contrast: 1.3,
    },
    cameraParams: {
      distance: 6.4,
      fov: 40,
      elevation: 20,
      azimuth: 0,
      autoRotate: true,
      autoRotateSpeed: 12,
      targetY: 1.0,
    },
    duration: 8.0,
    fps: 30,
    aspectRatio: '9:16',
  },
];

/** Deterministic hash -> [0,1). Gives every needle/light/snowflake stable per-sample variation. */
function h01(n: number): number {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

function clamp01(x: number): number {
  return Math.max(0, Math.min(1, x));
}

function smoothstep(a: number, b: number, x: number): number {
  const k = clamp01((x - a) / (b - a));
  return k * k * (3 - 2 * k);
}

/**
 * Layered pine silhouette: within each of `tiers` bands the radius droops from
 * full width down to `1 - branchDroop`, then flares back out to the next tier's
 * base, all inside an overall envelope that tapers to 0 at the apex. This reads
 * as stacked drooping boughs instead of a smooth cone.
 */
function coneRadiusAt(u: number, treeRadius: number, tiers: number, droop: number): number {
  const overallTaper = Math.pow(Math.max(0, 1 - u), 0.62);
  const tierSpan = 1 / tiers;
  const tierLocal = (u % tierSpan) / tierSpan;
  const flareStart = 1 - droop * 0.26; // fraction of the tier spent drooping before flaring back out
  const drapeMin = 1 - droop;
  let tierShape: number;
  if (tierLocal < flareStart) {
    tierShape = 1 - (tierLocal / flareStart) * droop;
  } else {
    const s = smoothstep(flareStart, 1, tierLocal);
    tierShape = drapeMin + s * (1 - drapeMin);
  }
  return treeRadius * overallTaper * tierShape;
}

const CLASSIC_PALETTE = ['#ff3b30', '#ffd54a', '#34c759', '#3b82f6'];
/** Radians the star topper tilts up and toward the camera; shared by the raster mesh and the sample cloud. */
const STAR_TILT = 0.5;
const PRESENT_COLORS: Array<[string, string]> = [
  ['#b42318', '#f5d365'], // red box, gold ribbon
  ['#d4af37', '#7a1f1f'], // gold box, red ribbon
  ['#215e34', '#f2f2f2'], // green box, white ribbon
  ['#f2f2f2', '#b42318'], // white box, red ribbon
  ['#1d4ed8', '#f5d365'], // blue box, gold ribbon
];

interface LightLayout {
  u: number;
  angle: number;
  radius: number;
  y: number;
  phase: number;
}

export class ChristmasTreeLightsScene implements IScene {
  public id = 'christmas_tree_lights';
  public name = 'Christmas Tree Lights';
  public description = 'Layered pine silhouette with a bloom-bright spiral garland, glowing star topper, gift boxes and falling snow';
  public category = 'Seasonal';
  public paramDefs = CHRISTMAS_TREE_PARAM_DEFS;
  public defaultParams: ParameterMap = CHRISTMAS_TREE_PARAM_DEFS.reduce((acc, p) => {
    acc[p.key] = p.default;
    return acc;
  }, {} as ParameterMap);
  public presets = CHRISTMAS_TREE_PRESETS;

  private sceneGroup = new THREE.Group();
  private swayGroup = new THREE.Group(); // tree + lights + star; sways in the wind
  private groundGroup = new THREE.Group(); // trunk + ground + presents; anchored
  private treeMesh!: THREE.Mesh;
  private trunkMesh!: THREE.Mesh;
  private starMesh!: THREE.Mesh;
  private lightsMesh!: THREE.InstancedMesh;
  private groundMesh!: THREE.Mesh;
  private presentMeshes: THREE.Mesh[] = [];
  private snowPoints!: THREE.Points;
  private snowPositions!: Float32Array;
  private snowSeeds!: Float32Array;
  private bokehPoints!: THREE.Points;

  private needleMaterial!: THREE.MeshStandardMaterial;
  private trunkMaterial!: THREE.MeshStandardMaterial;
  private starMaterial!: THREE.MeshStandardMaterial;
  private lightMaterial!: THREE.MeshStandardMaterial;
  private groundMaterial!: THREE.MeshStandardMaterial;
  private snowMaterial!: THREE.PointsMaterial;
  private bokehMaterial!: THREE.PointsMaterial;

  private lightLayout: LightLayout[] = [];
  private builtSignature = '';

  public init(ctx: SceneContext, params: ParameterMap): void {
    ctx.scene.add(this.sceneGroup);
    this.sceneGroup.add(this.swayGroup);
    this.sceneGroup.add(this.groundGroup);

    this.needleMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(params.needleColor || '#0a3a20'),
      roughness: 0.85,
      metalness: 0.0,
    });
    this.trunkMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(params.trunkColor || '#3f2616'),
      roughness: 0.9,
      metalness: 0.0,
    });
    this.starMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(params.starColor || '#ffe08a'),
      emissive: new THREE.Color(params.starColor || '#ffe08a'),
      emissiveIntensity: 0.5,
      roughness: 0.25,
      metalness: 0.15,
    });
    this.lightMaterial = new THREE.MeshStandardMaterial({
      // Instance color multiplies diffuse only, never emissive, so a strong white
      // emissive here would wash out every bulb's hue to the same glare. Keep the
      // emissive subtle and let the per-instance diffuse color carry the palette.
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.18,
      roughness: 0.3,
      metalness: 0.0,
    });
    this.groundMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(params.groundColor || '#e9eef3'),
      roughness: 0.95,
      metalness: 0.0,
    });
    this.snowMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.035,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    this.bokehMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    this.buildTree(params);
    this.buildStar(params);
    this.buildLights(params);
    this.buildGround(params);
    this.buildPresents(params);
    this.buildSnow(params);
    this.buildBokeh(params);
    this.builtSignature = this.signatureFor(params);
  }

  private signatureFor(params: ParameterMap): string {
    return [
      params.treeHeight,
      params.treeRadius,
      params.tierCount,
      params.branchDroop,
      params.lightCount,
      params.lightTurns,
      params.snowCount,
      params.presentCount,
      params.bokehCount,
    ].join('|');
  }

  private buildTree(params: ParameterMap): void {
    if (this.treeMesh) {
      this.swayGroup.remove(this.treeMesh);
      this.treeMesh.geometry.dispose();
    }
    if (this.trunkMesh) {
      this.groundGroup.remove(this.trunkMesh);
      this.trunkMesh.geometry.dispose();
    }
    const height = params.treeHeight ?? 2.4;
    const radius = params.treeRadius ?? 1.05;
    const tiers = params.tierCount ?? 7;
    const droop = params.branchDroop ?? 0.68;

    const trunkHeight = height * 0.12;
    const trunkGeom = new THREE.CylinderGeometry(radius * 0.09, radius * 0.12, trunkHeight, 12);
    this.trunkMesh = new THREE.Mesh(trunkGeom, this.trunkMaterial);
    this.trunkMesh.position.y = trunkHeight / 2;
    this.groundGroup.add(this.trunkMesh);

    // Lathe-revolve the same tiered radius profile used by the sample cloud, so the
    // raster/shaded silhouette matches the Depth ASCII one instead of a plain cone.
    const LATHE_STEPS = 72;
    const pts: THREE.Vector2[] = [new THREE.Vector2(0, trunkHeight * 0.9)];
    for (let i = 0; i <= LATHE_STEPS; i++) {
      const u = i / LATHE_STEPS;
      const r = coneRadiusAt(u, radius, tiers, droop);
      pts.push(new THREE.Vector2(Math.max(0.0015, r), trunkHeight * 0.9 + u * height));
    }
    const latheGeom = new THREE.LatheGeometry(pts, 48);
    this.treeMesh = new THREE.Mesh(latheGeom, this.needleMaterial);
    this.swayGroup.add(this.treeMesh);
  }

  private buildStar(params: ParameterMap): void {
    if (this.starMesh) {
      this.swayGroup.remove(this.starMesh);
      this.starMesh.geometry.dispose();
    }
    const height = params.treeHeight ?? 2.4;
    const outerR = height * 0.15;
    const innerR = outerR * 0.42;
    const shape = new THREE.Shape();
    const spikes = 5;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
      const x = r * Math.cos(a), y = r * Math.sin(a);
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const starGeom = new THREE.ExtrudeGeometry(shape, { depth: outerR * 0.14, bevelEnabled: false });
    starGeom.center();
    starGeom.rotateX(-STAR_TILT); // tilt up and toward the camera, like a real topper
    this.starMesh = new THREE.Mesh(starGeom, this.starMaterial);
    this.starMesh.position.y = height + outerR * 0.9;
    this.swayGroup.add(this.starMesh);
  }

  private buildLights(params: ParameterMap): void {
    if (this.lightsMesh) {
      this.swayGroup.remove(this.lightsMesh);
      this.lightsMesh.geometry.dispose();
    }
    const height = params.treeHeight ?? 2.4;
    const radius = params.treeRadius ?? 1.05;
    const tiers = params.tierCount ?? 7;
    const droop = params.branchDroop ?? 0.68;
    const count = Math.max(1, Math.round(params.lightCount ?? 130));
    const turns = params.lightTurns ?? 7;

    this.lightLayout = new Array(count);
    const bulbGeom = new THREE.SphereGeometry(0.045, 8, 8);
    this.lightsMesh = new THREE.InstancedMesh(bulbGeom, this.lightMaterial, count);
    this.lightsMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      const uClamped = 0.02 + u * 0.9;
      const angle = uClamped * turns * Math.PI * 2;
      const r = coneRadiusAt(uClamped, radius, tiers, droop) * 1.06 + 0.025;
      const y = uClamped * height;
      this.lightLayout[i] = { u: uClamped, angle, radius: r, y, phase: h01(i * 7 + 3) };

      dummy.position.set(r * Math.cos(angle), y, r * Math.sin(angle));
      dummy.updateMatrix();
      this.lightsMesh.setMatrixAt(i, dummy.matrix);
    }
    this.lightsMesh.instanceMatrix.needsUpdate = true;
    this.swayGroup.add(this.lightsMesh);
  }

  private buildGround(params: ParameterMap): void {
    if (this.groundMesh) {
      this.groundGroup.remove(this.groundMesh);
      this.groundMesh.geometry.dispose();
    }
    const radius = params.treeRadius ?? 1.05;
    const groundGeom = new THREE.CircleGeometry(radius * 1.9, 48);
    groundGeom.rotateX(-Math.PI / 2);
    this.groundMesh = new THREE.Mesh(groundGeom, this.groundMaterial);
    this.groundGroup.add(this.groundMesh);
  }

  private buildPresents(params: ParameterMap): void {
    for (const m of this.presentMeshes) {
      this.groundGroup.remove(m);
      m.geometry.dispose();
    }
    this.presentMeshes = [];

    const radius = params.treeRadius ?? 1.05;
    const count = Math.max(0, Math.round(params.presentCount ?? 5));
    if (count === 0) return;

    const spread = radius * 1.15;
    for (let i = 0; i < count; i++) {
      const [boxHex] = PRESENT_COLORS[i % PRESENT_COLORS.length];
      const size = radius * (0.14 + 0.06 * h01(i * 29 + 1));
      const x = count > 1 ? -spread + (2 * spread * i) / (count - 1) : 0;
      const z = radius * 0.78 + h01(i * 29 + 2) * radius * 0.08;

      const boxGeom = new THREE.BoxGeometry(size, size * (0.75 + 0.2 * h01(i * 29 + 3)), size);
      const boxMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(boxHex), roughness: 0.6, metalness: 0.05 });
      const box = new THREE.Mesh(boxGeom, boxMat);
      box.position.set(x, (size * 0.8) / 2, z);
      box.rotation.y = (h01(i * 29 + 4) - 0.5) * 0.6;
      this.groundGroup.add(box);
      this.presentMeshes.push(box);
    }
  }

  private buildSnow(params: ParameterMap): void {
    if (this.snowPoints) {
      this.sceneGroup.remove(this.snowPoints);
      this.snowPoints.geometry.dispose();
    }
    const count = Math.max(0, Math.round(params.snowCount ?? 140));
    this.snowPositions = new Float32Array(count * 3);
    this.snowSeeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      this.snowSeeds[i * 3] = (h01(i * 11 + 1) - 0.5) * 3.2;
      this.snowSeeds[i * 3 + 1] = h01(i * 11 + 2);
      this.snowSeeds[i * 3 + 2] = (h01(i * 11 + 3) - 0.5) * 3.2;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(this.snowPositions, 3));
    this.snowPoints = new THREE.Points(geom, this.snowMaterial);
    this.sceneGroup.add(this.snowPoints);
  }

  /** Stationary soft bokeh scattered behind the tree, standing in for blurred background lights. */
  private buildBokeh(params: ParameterMap): void {
    if (this.bokehPoints) {
      this.sceneGroup.remove(this.bokehPoints);
      this.bokehPoints.geometry.dispose();
    }
    const count = Math.max(0, Math.round(params.bokehCount ?? 70));
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [new THREE.Color('#ffffff'), new THREE.Color('#ffe9b0'), new THREE.Color('#bcd4ff')];
    for (let i = 0; i < count; i++) {
      const a = h01(i * 17 + 1) * Math.PI * 2;
      const r = 1.6 + h01(i * 17 + 2) * 4.2;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = h01(i * 17 + 3) * 3.4;
      positions[i * 3 + 2] = -1.0 - h01(i * 17 + 4) * 3.5;
      const c = palette[Math.floor(h01(i * 17 + 5) * palette.length) % palette.length];
      const b = 0.4 + 0.6 * h01(i * 17 + 6);
      colors[i * 3] = c.r * b;
      colors[i * 3 + 1] = c.g * b;
      colors[i * 3 + 2] = c.b * b;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.bokehPoints = new THREE.Points(geom, this.bokehMaterial);
    this.sceneGroup.add(this.bokehPoints);
  }

  private paletteColor(index: number, count: number, palette: string, time: number): THREE.Color {
    if (palette === 'warm_white') return new THREE.Color('#ffe9b0');
    if (palette === 'rainbow') {
      const hue = ((index / count) + time * 0.015) % 1;
      return new THREE.Color().setHSL(hue, 0.85, 0.55);
    }
    return new THREE.Color(CLASSIC_PALETTE[index % CLASSIC_PALETTE.length]);
  }

  public update(frameInfo: FrameInfo, params: ParameterMap): void {
    const { time, progress, duration } = frameInfo;

    if (this.signatureFor(params) !== this.builtSignature) {
      this.buildTree(params);
      this.buildStar(params);
      this.buildLights(params);
      this.buildGround(params);
      this.buildPresents(params);
      this.buildSnow(params);
      this.buildBokeh(params);
      this.builtSignature = this.signatureFor(params);
    }

    if (params.needleColor) this.needleMaterial.color.set(params.needleColor);
    if (params.trunkColor) this.trunkMaterial.color.set(params.trunkColor);
    if (params.groundColor) this.groundMaterial.color.set(params.groundColor);
    if (params.starColor) {
      this.starMaterial.color.set(params.starColor);
      this.starMaterial.emissive.set(params.starColor);
    }

    const sway = params.sway ?? 0.1;
    this.swayGroup.rotation.z = Math.sin(progress * Math.PI * 2) * sway;

    const brightness = params.lightBrightness ?? 1.2;
    const cycles = Math.max(1, Math.round((params.twinkleSpeed ?? 1.0) * duration));
    const starPulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 2 * cycles * 0.5);
    this.starMaterial.emissiveIntensity = (0.45 + 0.55 * starPulse) * brightness;

    const speed = params.twinkleSpeed ?? 1.0;
    const palette = params.lightPalette ?? 'classic';
    const count = this.lightLayout.length;
    if (this.lightsMesh && count > 0) {
      const scratch = new THREE.Color();
      for (let i = 0; i < count; i++) {
        const t = progress * cycles * Math.PI * 2 + this.lightLayout[i].phase * Math.PI * 2;
        const b = clamp01(0.5 + 0.5 * Math.sin(t));
        const base = this.paletteColor(i, count, palette, time);
        scratch.copy(base).multiplyScalar((0.55 + 0.9 * b) * brightness);
        this.lightsMesh.setColorAt(i, scratch);
      }
      if (this.lightsMesh.instanceColor) this.lightsMesh.instanceColor.needsUpdate = true;
    }

    const snowCount = this.snowSeeds ? this.snowSeeds.length / 3 : 0;
    const snowSpeed = params.snowSpeed ?? 0.7;
    const height = params.treeHeight ?? 2.4;
    if (this.snowPoints && snowCount > 0) {
      for (let i = 0; i < snowCount; i++) {
        const seedX = this.snowSeeds[i * 3];
        const seedPhase = this.snowSeeds[i * 3 + 1];
        const seedZ = this.snowSeeds[i * 3 + 2];
        const fall = (progress * snowSpeed + seedPhase) % 1.0;
        const topY = height * 1.25;
        this.snowPositions[i * 3] = seedX + 0.15 * Math.sin(fall * Math.PI * 4 + seedZ);
        this.snowPositions[i * 3 + 1] = topY - fall * (topY + 0.3);
        this.snowPositions[i * 3 + 2] = seedZ;
      }
      this.snowPoints.geometry.attributes.position.needsUpdate = true;
    }
  }

  public getSampleCloud(frameInfo: FrameInfo, params: ParameterMap): any {
    const { time, progress, duration } = frameInfo;

    const height = params.treeHeight ?? 2.4;
    const radius = params.treeRadius ?? 1.05;
    const tiers = params.tierCount ?? 7;
    const droop = params.branchDroop ?? 0.68;
    const density = params.needleDensity ?? 1.0;
    const variation = params.needleVariation ?? 0.32;

    const needleCol = new THREE.Color(params.needleColor || '#0a3a20');
    const accentCol = new THREE.Color(params.needleAccentColor || '#2aa363');
    const trunkCol = new THREE.Color(params.trunkColor || '#3f2616');
    const starCol = new THREE.Color(params.starColor || '#ffe08a');
    const groundCol = new THREE.Color(params.groundColor || '#e9eef3');

    const posList: number[] = [];
    const nrmList: number[] = [];
    const colList: number[] = [];
    const aoList: number[] = [];
    const idList: number[] = [];
    const flyingList: number[] = [];
    const glowList: number[] = [];
    let sampleId = 0;

    const sway = params.sway ?? 0.1;
    const swayAngle = Math.sin(progress * Math.PI * 2) * sway;
    const cosSway = Math.cos(swayAngle), sinSway = Math.sin(swayAngle);
    const applySway = (x: number, y: number, z: number): [number, number, number] => [
      x * cosSway - z * sinSway,
      y,
      x * sinSway + z * cosSway,
    ];

    // 1. Needle surface: a (u, v) grid over the tiered silhouette, normals from finite
    // differences so the ASCII renderer's lighting varies across each drooping tier.
    const U = Math.max(28, Math.round(64 * density));
    const V = Math.max(32, Math.round(84 * density));
    const scratch = new Float32Array(U * V * 3);
    for (let ui = 0; ui < U; ui++) {
      const u = ui / (U - 1);
      const r = coneRadiusAt(u, radius, tiers, droop);
      const y = u * height;
      for (let vi = 0; vi < V; vi++) {
        const v = vi / V;
        const angle = v * Math.PI * 2;
        const idx = (ui * V + vi) * 3;
        // A touch of roughness along the branch edge, so the silhouette reads as
        // needles rather than a perfectly smooth revolved surface.
        const jitter = 1 + 0.035 * (h01(ui * 9137 + vi * 131) - 0.5);
        scratch[idx] = r * jitter * Math.cos(angle);
        scratch[idx + 1] = y;
        scratch[idx + 2] = r * jitter * Math.sin(angle);
      }
    }
    for (let ui = 0; ui < U; ui++) {
      const u = ui / (U - 1);
      for (let vi = 0; vi < V; vi++) {
        const idx = ui * V + vi;
        const uA = (ui > 0 ? ui - 1 : ui) * V + vi;
        const uB = (ui < U - 1 ? ui + 1 : ui) * V + vi;
        const vA = ui * V + ((vi - 1 + V) % V);
        const vB = ui * V + ((vi + 1) % V);

        const dux = scratch[uB * 3] - scratch[uA * 3];
        const duy = scratch[uB * 3 + 1] - scratch[uA * 3 + 1];
        const duz = scratch[uB * 3 + 2] - scratch[uA * 3 + 2];
        const dvx = scratch[vB * 3] - scratch[vA * 3];
        const dvy = scratch[vB * 3 + 1] - scratch[vA * 3 + 1];
        const dvz = scratch[vB * 3 + 2] - scratch[vA * 3 + 2];

        let nx = duy * dvz - duz * dvy;
        let ny = duz * dvx - dux * dvz;
        let nz = dux * dvy - duy * dvx;
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl; ny /= nl; nz /= nl;
        if (nx * scratch[idx * 3] + nz * scratch[idx * 3 + 2] < 0) {
          nx = -nx; ny = -ny; nz = -nz;
        }

        const px = scratch[idx * 3], py = scratch[idx * 3 + 1], pz = scratch[idx * 3 + 2];
        const [wx, wy, wz] = applySway(px, py, pz);

        const speck = h01(sampleId * 13 + 5);
        const tint = clamp01(0.5 + (speck - 0.5) * 2 * variation);
        const cr = needleCol.r * (1 - tint) + accentCol.r * tint;
        const cg = needleCol.g * (1 - tint) + accentCol.g * tint;
        const cb = needleCol.b * (1 - tint) + accentCol.b * tint;

        // Darker where a tier droops under the one above (the normal tilts down/inward
        // there), brighter on the flared, upward-facing edge of each tier.
        const ao = clamp01(0.45 + 0.55 * clamp01(ny * 1.4 + 0.3));

        posList.push(wx, wy, wz);
        nrmList.push(nx, ny, nz);
        colList.push(cr, cg, cb);
        aoList.push(ao);
        idList.push(sampleId);
        flyingList.push(0);
        glowList.push(0.0);
        sampleId++;
      }
    }

    // 2. Trunk ring
    const trunkHeight = height * 0.12;
    const trunkSamples = 28;
    for (let i = 0; i < trunkSamples; i++) {
      const a = (i / trunkSamples) * Math.PI * 2;
      for (let h = 0; h < 6; h++) {
        const hy = (h / 5) * trunkHeight;
        const tr = radius * (0.09 + 0.03 * (1 - h / 5));
        const px = tr * Math.cos(a), pz = tr * Math.sin(a);
        posList.push(px, hy, pz);
        nrmList.push(Math.cos(a), 0, Math.sin(a));
        colList.push(trunkCol.r, trunkCol.g, trunkCol.b);
        aoList.push(0.5);
        idList.push(sampleId++);
        flyingList.push(0);
        glowList.push(0.0);
      }
    }

    // 3. Garland lights: spiral bulbs that twinkle; the brightest beat sparkles as a flying letter.
    const count = Math.max(1, Math.round(params.lightCount ?? 130));
    const turns = params.lightTurns ?? 7;
    const palette = params.lightPalette ?? 'classic';
    const speed = params.twinkleSpeed ?? 1.0;
    const brightness = params.lightBrightness ?? 1.2;
    const sparkleThreshold = params.sparkleThreshold ?? 0.78;
    const cycles = Math.max(1, Math.round(speed * duration));
    for (let i = 0; i < count; i++) {
      const u = 0.02 + ((i + 0.5) / count) * 0.9;
      const angle = u * turns * Math.PI * 2;
      const r = coneRadiusAt(u, radius, tiers, droop) * 1.06 + 0.025;
      const y = u * height;
      const phase = h01(i * 7 + 3);
      const t = progress * cycles * Math.PI * 2 + phase * Math.PI * 2;
      const bulbGlow = clamp01(0.5 + 0.5 * Math.sin(t));

      const base = this.paletteColor(i, count, palette, time);
      const px = r * Math.cos(angle), pz = r * Math.sin(angle);
      const [wx, wy, wz] = applySway(px, y, pz);
      const nx = Math.cos(angle), nz = Math.sin(angle);

      posList.push(wx, wy, wz);
      nrmList.push(nx, 0.15, nz);
      colList.push(
        Math.min(1, base.r * (0.6 + 0.9 * bulbGlow) * brightness),
        Math.min(1, base.g * (0.6 + 0.9 * bulbGlow) * brightness),
        Math.min(1, base.b * (0.6 + 0.9 * bulbGlow) * brightness)
      );
      aoList.push(1.0);
      idList.push(sampleId++);
      flyingList.push(bulbGlow > sparkleThreshold ? 1 : 0);
      glowList.push(clamp01(bulbGlow * brightness));
    }

    // 4. Star topper: a flat 5-point star tilted toward the camera, strongly emissive.
    const starOuterR = height * 0.15;
    const starInnerR = starOuterR * 0.42;
    const starRings = 11;
    const starSpokes = 80;
    const tiltCos = Math.cos(STAR_TILT), tiltSin = Math.sin(STAR_TILT);
    const starY = height + starOuterR * 0.9;
    const starPulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 2 * Math.max(1, Math.round(speed * duration)) * 0.5);
    for (let s = 0; s < starSpokes; s++) {
      const a = (s / starSpokes) * Math.PI * 2;
      const spikeShape = Math.pow(Math.abs(Math.cos((a * 5) / 2)), 0.32);
      const spikeR = starInnerR + (starOuterR - starInnerR) * spikeShape;
      for (let ring = 1; ring <= starRings; ring++) {
        const rr = (ring / starRings) * spikeR;
        const lx = rr * Math.cos(a);
        const lz0 = rr * Math.sin(a);
        const py = starY + lz0 * tiltSin;
        const pz = lz0 * tiltCos;
        const [wx, wy, wz] = applySway(lx, py, pz);
        const edgeFalloff = 0.7 + 0.3 * (ring / starRings);
        posList.push(wx, wy, wz);
        nrmList.push(0, tiltCos, tiltSin);
        colList.push(
          Math.min(1, starCol.r * (0.7 + 0.8 * starPulse) * brightness * edgeFalloff),
          Math.min(1, starCol.g * (0.7 + 0.8 * starPulse) * brightness * edgeFalloff),
          Math.min(1, starCol.b * (0.7 + 0.8 * starPulse) * brightness * edgeFalloff)
        );
        aoList.push(1.0);
        idList.push(sampleId++);
        flyingList.push(0);
        glowList.push(clamp01((0.6 + 0.5 * starPulse) * brightness));
      }
    }

    // 5. Snow-covered ground disc.
    const groundR = radius * 1.9;
    const groundRings = 14, groundSpokes = 48;
    for (let ring = 1; ring <= groundRings; ring++) {
      const rr = (ring / groundRings) * groundR;
      for (let s = 0; s < groundSpokes; s++) {
        const a = (s / groundSpokes) * Math.PI * 2;
        const px = rr * Math.cos(a), pz = rr * Math.sin(a);
        posList.push(px, 0, pz);
        nrmList.push(0, 1, 0);
        colList.push(groundCol.r, groundCol.g, groundCol.b);
        aoList.push(clamp01(0.55 + 0.45 * (ring / groundRings)));
        idList.push(sampleId++);
        flyingList.push(0);
        glowList.push(0.0);
      }
    }

    // 6. Gift boxes at the base, each with a ribbon cross.
    const presentCount = Math.max(0, Math.round(params.presentCount ?? 5));
    if (presentCount > 0) {
      const spread = radius * 1.15;
      const FACE_N = 9;
      for (let p = 0; p < presentCount; p++) {
        const [boxHex, ribbonHex] = PRESENT_COLORS[p % PRESENT_COLORS.length];
        const boxCol = new THREE.Color(boxHex);
        const ribbonCol = new THREE.Color(ribbonHex);
        const halfW = radius * (0.14 + 0.06 * h01(p * 29 + 1)) * 0.5;
        const halfH = halfW * (0.75 + 0.2 * h01(p * 29 + 3));
        const cx = presentCount > 1 ? -spread + (2 * spread * p) / (presentCount - 1) : 0;
        const cz = radius * 0.78 + h01(p * 29 + 2) * radius * 0.08;
        const ribbonW = 0.16;

        // Faces: top (+y), front (+z), back (-z), left (-x), right (+x).
        const faces: Array<{ normal: [number, number, number]; axis: 'top' | 'side' }> = [
          { normal: [0, 1, 0], axis: 'top' },
          { normal: [0, 0, 1], axis: 'side' },
          { normal: [0, 0, -1], axis: 'side' },
          { normal: [1, 0, 0], axis: 'side' },
          { normal: [-1, 0, 0], axis: 'side' },
        ];
        for (const face of faces) {
          for (let fu = 0; fu < FACE_N; fu++) {
            const a = fu / (FACE_N - 1) - 0.5; // -0.5..0.5
            for (let fv = 0; fv < FACE_N; fv++) {
              const b = fv / (FACE_N - 1) - 0.5;
              let lx: number, ly: number, lz: number;
              if (face.axis === 'top') {
                lx = a * 2 * halfW; ly = halfH; lz = b * 2 * halfW;
              } else if (face.normal[2] !== 0) {
                lx = a * 2 * halfW; ly = (b + 0.5) * 2 * halfH; lz = face.normal[2] * halfW;
              } else {
                lz = a * 2 * halfW; ly = (b + 0.5) * 2 * halfH; lx = face.normal[0] * halfW;
              }
              const ribbon = Math.abs(a) < ribbonW / 2 || (face.axis === 'top' ? Math.abs(b) < ribbonW / 2 : Math.abs(b - 0.5) < ribbonW / 2);
              const col = ribbon ? ribbonCol : boxCol;
              const px = cx + lx, py = ly, pz = cz + lz;
              posList.push(px, py, pz);
              nrmList.push(face.normal[0], face.normal[1], face.normal[2]);
              colList.push(col.r, col.g, col.b);
              aoList.push(face.axis === 'top' ? 0.95 : 0.75);
              idList.push(sampleId++);
              flyingList.push(0);
              glowList.push(0.0);
            }
          }
        }
      }
    }

    // 7. Falling snow (always airborne, drawn as embedded-letter sparkle dust).
    const snowCount = Math.max(0, Math.round(params.snowCount ?? 140));
    const snowSpeed = params.snowSpeed ?? 0.7;
    const topY = height * 1.25;
    for (let i = 0; i < snowCount; i++) {
      const seedX = (h01(i * 11 + 1) - 0.5) * 3.2;
      const seedPhase = h01(i * 11 + 2);
      const seedZ = (h01(i * 11 + 3) - 0.5) * 3.2;
      const fall = (progress * snowSpeed + seedPhase) % 1.0;
      const px = seedX + 0.15 * Math.sin(fall * Math.PI * 4 + seedZ);
      const py = topY - fall * (topY + 0.3);
      const pz = seedZ;

      posList.push(px, py, pz);
      nrmList.push(0, 0, 1);
      colList.push(1, 1, 1);
      aoList.push(1.0);
      idList.push(sampleId++);
      flyingList.push(1);
      glowList.push(0.45);
    }

    // 8. Stationary background bokeh, standing in for blurred festive lights behind the tree.
    const bokehCount = Math.max(0, Math.round(params.bokehCount ?? 70));
    const bokehPalette = [new THREE.Color('#ffffff'), new THREE.Color('#ffe9b0'), new THREE.Color('#bcd4ff')];
    for (let i = 0; i < bokehCount; i++) {
      const a = h01(i * 17 + 1) * Math.PI * 2;
      const r = 1.6 + h01(i * 17 + 2) * 4.2;
      const px = Math.cos(a) * r;
      const py = h01(i * 17 + 3) * 3.4;
      const pz = -1.0 - h01(i * 17 + 4) * 3.5;
      const c = bokehPalette[Math.floor(h01(i * 17 + 5) * bokehPalette.length) % bokehPalette.length];
      const b = 0.35 + 0.65 * h01(i * 17 + 6);

      posList.push(px, py, pz);
      nrmList.push(0, 0, 1);
      colList.push(c.r * b, c.g * b, c.b * b);
      aoList.push(1.0);
      idList.push(sampleId++);
      flyingList.push(0);
      glowList.push(clamp01(0.4 + 0.5 * b));
    }

    return {
      positions: new Float32Array(posList),
      normals: new Float32Array(nrmList),
      colors: new Float32Array(colList),
      ambientOcclusion: new Float32Array(aoList),
      ids: new Int32Array(idList),
      flying: new Uint8Array(flyingList),
      glow: new Float32Array(glowList),
    };
  }

  public onResize(_width: number, _height: number): void {}

  public dispose(): void {
    if (this.treeMesh) this.treeMesh.geometry.dispose();
    if (this.trunkMesh) this.trunkMesh.geometry.dispose();
    if (this.starMesh) this.starMesh.geometry.dispose();
    if (this.lightsMesh) this.lightsMesh.geometry.dispose();
    if (this.groundMesh) this.groundMesh.geometry.dispose();
    for (const m of this.presentMeshes) {
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
    if (this.snowPoints) this.snowPoints.geometry.dispose();
    if (this.bokehPoints) this.bokehPoints.geometry.dispose();
    this.needleMaterial.dispose();
    this.trunkMaterial.dispose();
    this.starMaterial.dispose();
    this.lightMaterial.dispose();
    this.groundMaterial.dispose();
    this.snowMaterial.dispose();
    this.bokehMaterial.dispose();
    if (this.sceneGroup.parent) this.sceneGroup.parent.remove(this.sceneGroup);
  }
}
