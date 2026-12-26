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
    default: 6,
    min: 3,
    max: 10,
    step: 1,
    category: 'Geometry',
    description: 'Subtle bulges along the silhouette, like stacked branch whorls',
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
    default: '#0c3d22',
    category: 'Materials',
  },
  {
    key: 'needleAccentColor',
    name: 'Needle Highlight',
    type: 'color',
    default: '#1f8a4c',
    category: 'Materials',
  },
  {
    key: 'needleVariation',
    name: 'Needle Speckle',
    type: 'number',
    default: 0.28,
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
    default: '#ffd54a',
    category: 'Materials',
  },
  {
    key: 'lightCount',
    name: 'Light Count',
    type: 'number',
    default: 120,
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
    default: 0.82,
    min: 0.5,
    max: 0.98,
    step: 0.02,
    category: 'Lights',
    description: 'Lights brighter than this flare into an embedded-letter sparkle for one beat',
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
    key: 'sway',
    name: 'Wind Sway',
    type: 'number',
    default: 0.12,
    min: 0.0,
    max: 0.5,
    step: 0.02,
    category: 'Motion',
  },
];

export const CHRISTMAS_TREE_PRESETS: Preset[] = [
  {
    id: 'classic_evening',
    name: 'Classic Evening (ASCII)',
    sceneId: 'christmas_tree_lights',
    rendererId: 'ascii',
    sceneParams: {
      treeHeight: 2.4,
      treeRadius: 1.05,
      tierCount: 6,
      needleDensity: 1.0,
      needleColor: '#0c3d22',
      needleAccentColor: '#1f8a4c',
      needleVariation: 0.28,
      trunkColor: '#3f2616',
      starColor: '#ffd54a',
      lightCount: 120,
      lightTurns: 7,
      lightPalette: 'classic',
      twinkleSpeed: 1.0,
      sparkleThreshold: 0.82,
      snowCount: 140,
      snowSpeed: 0.7,
      sway: 0.12,
    },
    rendererParams: {
      charRamp: 'detailed',
      fontSize: 10,
      fontFamily: 'JetBrains Mono',
      embeddedMessage: 'joy ',
      directionalEdges: true,
      edgeThreshold: 0.28,
      edgeBoost: 1.2,
      specularPower: 20,
      multiscaleGlow: true,
      glowIntensity: 0.9,
      backgroundColor: '#03050a',
    },
    cameraParams: {
      distance: 5.6,
      fov: 42,
      elevation: 18,
      azimuth: 25,
      autoRotate: true,
      autoRotateSpeed: 10,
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
      color: '#ffd54a',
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
      tierCount: 7,
      needleDensity: 1.1,
      needleColor: '#0a3a20',
      needleAccentColor: '#2aa363',
      needleVariation: 0.3,
      trunkColor: '#3f2616',
      starColor: '#ffffff',
      lightCount: 160,
      lightTurns: 9,
      lightPalette: 'rainbow',
      twinkleSpeed: 1.4,
      sparkleThreshold: 0.8,
      snowCount: 180,
      snowSpeed: 0.9,
      sway: 0.16,
    },
    rendererParams: {
      pixelSize: 6,
      palette: 'cyberpunk',
      ditherMatrix: 'bayer4',
      ditherAmount: 1.0,
      contrast: 1.3,
    },
    cameraParams: {
      distance: 5.2,
      fov: 44,
      elevation: 20,
      azimuth: 0,
      autoRotate: true,
      autoRotateSpeed: 14,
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

/** Pine silhouette: tapers to the tip, with gentle tier bulges that fade out near the top. */
function coneRadiusAt(u: number, treeRadius: number, tiers: number): number {
  const taper = Math.pow(1 - u, 0.85);
  const bulge = 1 + 0.07 * (1 - u) * Math.sin(u * tiers * Math.PI * 2);
  return treeRadius * taper * bulge;
}

const CLASSIC_PALETTE = ['#ff3b30', '#ffd54a', '#34c759', '#3b82f6'];

interface LightLayout {
  u: number;      // 0 (base) -> 1 (near tip)
  angle: number;
  radius: number;
  y: number;
  phase: number;  // deterministic twinkle phase offset, 0..1
}

export class ChristmasTreeLightsScene implements IScene {
  public id = 'christmas_tree_lights';
  public name = 'Christmas Tree Lights';
  public description = 'Procedural pine with a spiral garland of twinkling lights, a glowing star topper and falling snow';
  public category = 'Seasonal';
  public paramDefs = CHRISTMAS_TREE_PARAM_DEFS;
  public defaultParams: ParameterMap = CHRISTMAS_TREE_PARAM_DEFS.reduce((acc, p) => {
    acc[p.key] = p.default;
    return acc;
  }, {} as ParameterMap);
  public presets = CHRISTMAS_TREE_PRESETS;

  private sceneGroup = new THREE.Group();
  private treeMesh!: THREE.Mesh;
  private trunkMesh!: THREE.Mesh;
  private starMesh!: THREE.Mesh;
  private lightsMesh!: THREE.InstancedMesh;
  private snowPoints!: THREE.Points;
  private snowPositions!: Float32Array;
  private snowSeeds!: Float32Array;

  private needleMaterial!: THREE.MeshStandardMaterial;
  private trunkMaterial!: THREE.MeshStandardMaterial;
  private starMaterial!: THREE.MeshStandardMaterial;
  private lightMaterial!: THREE.MeshStandardMaterial;
  private snowMaterial!: THREE.PointsMaterial;

  private lightLayout: LightLayout[] = [];
  private builtSignature = '';

  public init(ctx: SceneContext, params: ParameterMap): void {
    ctx.scene.add(this.sceneGroup);

    this.needleMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(params.needleColor || '#0c3d22'),
      roughness: 0.85,
      metalness: 0.0,
    });
    this.trunkMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(params.trunkColor || '#3f2616'),
      roughness: 0.9,
      metalness: 0.0,
    });
    this.starMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(params.starColor || '#ffd54a'),
      emissive: new THREE.Color(params.starColor || '#ffd54a'),
      emissiveIntensity: 0.6,
      roughness: 0.3,
      metalness: 0.2,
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
    this.snowMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.035,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    this.buildTree(params);
    this.buildStar(params);
    this.buildLights(params);
    this.buildSnow(params);
    this.builtSignature = this.signatureFor(params);
  }

  private signatureFor(params: ParameterMap): string {
    return [
      params.treeHeight,
      params.treeRadius,
      params.tierCount,
      params.lightCount,
      params.lightTurns,
      params.snowCount,
    ].join('|');
  }

  private buildTree(params: ParameterMap): void {
    if (this.treeMesh) {
      this.sceneGroup.remove(this.treeMesh);
      this.treeMesh.geometry.dispose();
    }
    if (this.trunkMesh) {
      this.sceneGroup.remove(this.trunkMesh);
      this.trunkMesh.geometry.dispose();
    }
    const height = params.treeHeight ?? 2.4;
    const radius = params.treeRadius ?? 1.05;

    const trunkHeight = height * 0.12;
    const trunkGeom = new THREE.CylinderGeometry(radius * 0.09, radius * 0.12, trunkHeight, 12);
    this.trunkMesh = new THREE.Mesh(trunkGeom, this.trunkMaterial);
    this.trunkMesh.position.y = trunkHeight / 2 - trunkHeight;
    this.sceneGroup.add(this.trunkMesh);

    const coneGeom = new THREE.ConeGeometry(radius, height, 40, 10, false);
    coneGeom.translate(0, height / 2, 0);
    this.treeMesh = new THREE.Mesh(coneGeom, this.needleMaterial);
    this.sceneGroup.add(this.treeMesh);
  }

  private buildStar(params: ParameterMap): void {
    if (this.starMesh) {
      this.sceneGroup.remove(this.starMesh);
      this.starMesh.geometry.dispose();
    }
    const height = params.treeHeight ?? 2.4;
    const starGeom = new THREE.OctahedronGeometry(height * 0.09, 0);
    this.starMesh = new THREE.Mesh(starGeom, this.starMaterial);
    this.starMesh.position.y = height + height * 0.06;
    this.sceneGroup.add(this.starMesh);
  }

  private buildLights(params: ParameterMap): void {
    if (this.lightsMesh) {
      this.sceneGroup.remove(this.lightsMesh);
      this.lightsMesh.geometry.dispose();
    }
    const height = params.treeHeight ?? 2.4;
    const radius = params.treeRadius ?? 1.05;
    const tiers = params.tierCount ?? 6;
    const count = Math.max(1, Math.round(params.lightCount ?? 120));
    const turns = params.lightTurns ?? 7;

    this.lightLayout = new Array(count);
    const bulbGeom = new THREE.SphereGeometry(0.045, 8, 8);
    this.lightsMesh = new THREE.InstancedMesh(bulbGeom, this.lightMaterial, count);
    this.lightsMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count; // 0 near base, 1 near tip, never reaching the trunk ring or the star
      const uClamped = 0.02 + u * 0.9;
      const angle = uClamped * turns * Math.PI * 2;
      const r = coneRadiusAt(uClamped, radius, tiers) * 1.04 + 0.02;
      const y = uClamped * height;
      this.lightLayout[i] = { u: uClamped, angle, radius: r, y, phase: h01(i * 7 + 3) };

      dummy.position.set(r * Math.cos(angle), y, r * Math.sin(angle));
      dummy.updateMatrix();
      this.lightsMesh.setMatrixAt(i, dummy.matrix);
    }
    this.lightsMesh.instanceMatrix.needsUpdate = true;
    this.sceneGroup.add(this.lightsMesh);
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

  private paletteColor(index: number, count: number, palette: string, time: number): THREE.Color {
    if (palette === 'warm_white') return new THREE.Color('#ffe9b0');
    if (palette === 'rainbow') {
      const hue = ((index / count) + time * 0.015) % 1;
      return new THREE.Color().setHSL(hue, 0.85, 0.55);
    }
    return new THREE.Color(CLASSIC_PALETTE[index % CLASSIC_PALETTE.length]);
  }

  /** Seamless-loop twinkle brightness in 0..1, an integer number of cycles per loop. */
  private twinkleAt(progress: number, duration: number, speed: number, phase: number): number {
    const cycles = Math.max(1, Math.round(speed * duration));
    const t = progress * cycles * Math.PI * 2 + phase * Math.PI * 2;
    return clamp01(0.5 + 0.5 * Math.sin(t));
  }

  public update(frameInfo: FrameInfo, params: ParameterMap): void {
    const { time, progress, duration } = frameInfo;

    if (this.signatureFor(params) !== this.builtSignature) {
      this.buildTree(params);
      this.buildStar(params);
      this.buildLights(params);
      this.buildSnow(params);
      this.builtSignature = this.signatureFor(params);
    }

    if (params.needleColor) this.needleMaterial.color.set(params.needleColor);
    if (params.trunkColor) this.trunkMaterial.color.set(params.trunkColor);
    if (params.starColor) {
      this.starMaterial.color.set(params.starColor);
      this.starMaterial.emissive.set(params.starColor);
    }

    const sway = params.sway ?? 0.12;
    this.sceneGroup.rotation.z = Math.sin(progress * Math.PI * 2) * sway;

    const starPulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 2 * Math.max(1, Math.round((params.twinkleSpeed ?? 1.0) * duration)) * 0.5);
    this.starMaterial.emissiveIntensity = 0.5 + 0.6 * starPulse;

    const speed = params.twinkleSpeed ?? 1.0;
    const palette = params.lightPalette ?? 'classic';
    const count = this.lightLayout.length;
    if (this.lightsMesh && count > 0) {
      const scratch = new THREE.Color();
      for (let i = 0; i < count; i++) {
        const b = this.twinkleAt(progress, duration, speed, this.lightLayout[i].phase);
        const base = this.paletteColor(i, count, palette, time);
        scratch.copy(base).multiplyScalar(0.55 + 0.9 * b);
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
    const tiers = params.tierCount ?? 6;
    const density = params.needleDensity ?? 1.0;
    const variation = params.needleVariation ?? 0.28;

    const needleCol = new THREE.Color(params.needleColor || '#0c3d22');
    const accentCol = new THREE.Color(params.needleAccentColor || '#1f8a4c');
    const trunkCol = new THREE.Color(params.trunkColor || '#3f2616');
    const starCol = new THREE.Color(params.starColor || '#ffd54a');

    const posList: number[] = [];
    const nrmList: number[] = [];
    const colList: number[] = [];
    const aoList: number[] = [];
    const idList: number[] = [];
    const flyingList: number[] = [];
    const glowList: number[] = [];
    let sampleId = 0;

    const sway = params.sway ?? 0.12;
    const swayAngle = Math.sin(progress * Math.PI * 2) * sway;
    const cosSway = Math.cos(swayAngle), sinSway = Math.sin(swayAngle);
    const applySway = (x: number, y: number, z: number): [number, number, number] => [
      x * cosSway - z * sinSway,
      y,
      x * sinSway + z * cosSway,
    ];

    // 1. Needle surface: a (u, v) grid over the cone, normals from finite differences
    // so the ASCII renderer's lighting actually varies across the silhouette.
    const U = Math.max(20, Math.round(48 * density));
    const V = Math.max(24, Math.round(64 * density));
    const scratch = new Float32Array(U * V * 3);
    for (let ui = 0; ui < U; ui++) {
      const u = ui / (U - 1);
      const r = coneRadiusAt(u, radius, tiers);
      const y = u * height;
      for (let vi = 0; vi < V; vi++) {
        const v = vi / V;
        const angle = v * Math.PI * 2;
        const idx = (ui * V + vi) * 3;
        scratch[idx] = r * Math.cos(angle);
        scratch[idx + 1] = y;
        scratch[idx + 2] = r * Math.sin(angle);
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
        // Outward-pointing cone normals face away from the axis and slightly down;
        // flip if the finite-difference cross product came out inward.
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

        // Darker in the tier valleys (branch crevices), brighter on the bulges.
        const bulgePhase = Math.sin(u * tiers * Math.PI * 2);
        const ao = clamp01(0.55 + 0.4 * (bulgePhase * 0.5 + 0.5));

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
        const hy = -trunkHeight + (h / 5) * trunkHeight;
        const tr = radius * (0.09 + 0.03 * (1 - h / 5));
        const px = tr * Math.cos(a), pz = tr * Math.sin(a);
        const [wx, wy, wz] = applySway(px, hy, pz);
        posList.push(wx, wy, wz);
        nrmList.push(Math.cos(a), 0, Math.sin(a));
        colList.push(trunkCol.r, trunkCol.g, trunkCol.b);
        aoList.push(0.5);
        idList.push(sampleId++);
        flyingList.push(0);
        glowList.push(0.0);
      }
    }

    // 3. Garland lights: spiral bulbs that twinkle; the brightest beat sparkles as a flying letter.
    const count = Math.max(1, Math.round(params.lightCount ?? 120));
    const turns = params.lightTurns ?? 7;
    const palette = params.lightPalette ?? 'classic';
    const speed = params.twinkleSpeed ?? 1.0;
    const sparkleThreshold = params.sparkleThreshold ?? 0.82;
    const cycles = Math.max(1, Math.round(speed * duration));
    for (let i = 0; i < count; i++) {
      const u = 0.02 + ((i + 0.5) / count) * 0.9;
      const angle = u * turns * Math.PI * 2;
      const r = coneRadiusAt(u, radius, tiers) * 1.04 + 0.02;
      const y = u * height;
      const phase = h01(i * 7 + 3);
      const t = progress * cycles * Math.PI * 2 + phase * Math.PI * 2;
      const brightness = clamp01(0.5 + 0.5 * Math.sin(t));

      const base = this.paletteColor(i, count, palette, time);
      const px = r * Math.cos(angle), pz = r * Math.sin(angle);
      const [wx, wy, wz] = applySway(px, y, pz);
      const nx = Math.cos(angle), nz = Math.sin(angle);

      posList.push(wx, wy, wz);
      nrmList.push(nx, 0.15, nz);
      colList.push(
        Math.min(1, base.r * (0.5 + 0.8 * brightness)),
        Math.min(1, base.g * (0.5 + 0.8 * brightness)),
        Math.min(1, base.b * (0.5 + 0.8 * brightness))
      );
      aoList.push(1.0);
      idList.push(sampleId++);
      flyingList.push(brightness > sparkleThreshold ? 1 : 0);
      glowList.push(brightness);
    }

    // 4. Star topper: a flat spiky disc tilted toward the camera.
    const starOuterR = height * 0.14;
    const starRings = 10;
    const starSpokes = 72;
    const tiltCos = Math.cos(0.9), tiltSin = Math.sin(0.9); // ~52 deg, facing up and forward
    const starY = height + height * 0.06;
    const starPulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 2 * Math.max(1, Math.round(speed * duration)) * 0.5);
    for (let s = 0; s < starSpokes; s++) {
      const a = (s / starSpokes) * Math.PI * 2;
      const spikeR = starOuterR * (0.42 + 0.58 * Math.pow(Math.abs(Math.cos(a * 5 / 2)), 0.6));
      for (let ring = 1; ring <= starRings; ring++) {
        const rr = (ring / starRings) * spikeR;
        const lx = rr * Math.cos(a);
        const lz0 = rr * Math.sin(a);
        // Tilt the flat disc about the X axis so it faces up-and-forward.
        const py = starY + lz0 * tiltSin;
        const pz = lz0 * tiltCos;
        const [wx, wy, wz] = applySway(lx, py, pz);
        posList.push(wx, wy, wz);
        nrmList.push(0, tiltCos, tiltSin);
        colList.push(
          Math.min(1, starCol.r * (0.7 + 0.6 * starPulse)),
          Math.min(1, starCol.g * (0.7 + 0.6 * starPulse)),
          Math.min(1, starCol.b * (0.7 + 0.6 * starPulse))
        );
        aoList.push(1.0);
        idList.push(sampleId++);
        flyingList.push(0);
        glowList.push(0.5 + 0.5 * starPulse);
      }
    }

    // 5. Falling snow (always airborne, drawn as embedded-letter sparkle dust).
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
      glowList.push(0.4);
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
    if (this.snowPoints) this.snowPoints.geometry.dispose();
    this.needleMaterial.dispose();
    this.trunkMaterial.dispose();
    this.starMaterial.dispose();
    this.lightMaterial.dispose();
    this.snowMaterial.dispose();
    if (this.sceneGroup.parent) this.sceneGroup.parent.remove(this.sceneGroup);
  }
}
