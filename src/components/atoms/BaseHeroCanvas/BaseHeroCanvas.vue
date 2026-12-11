<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { MOTION_QUERIES } from '@/composables';

interface IHeroCanvasProps {
  mouseX?: number;
  mouseY?: number;
}

const props = withDefaults(defineProps<IHeroCanvasProps>(), {
  mouseX: 0,
  mouseY: 0,
});

const canvasRef = ref<HTMLCanvasElement | null>(null);

interface IVec3 {
  x: number;
  y: number;
  z: number;
}

interface IParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  color: string;
  size: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

const ICOSAHEDRON_VERTICES: IVec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const ICOSAHEDRON_EDGES: Array<[number, number]> = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [9, 5], [4, 11], [2, 10], [6, 7], [8, 1],
];

const PARTICLE_COLORS = [
  'rgba(250, 250, 250, 0.45)',
  'rgba(16, 185, 129, 0.5)',
  'rgba(245, 158, 11, 0.45)',
];

let rafId: number | null = null;
let resizeObserver: ResizeObserver | null = null;

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isReducedMotion = window.matchMedia(MOTION_QUERIES.REDUCED_MOTION).matches;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const particles: IParticle[] = Array.from({ length: 44 }, (_, idx) => ({
    x: (Math.random() - 0.5) * 2.2,
    y: (Math.random() - 0.5) * 1.4,
    z: (Math.random() - 0.5) * 1.6,
    vx: (Math.random() - 0.5) * 0.0018,
    vy: (Math.random() - 0.5) * 0.0018,
    vz: (Math.random() - 0.5) * 0.0018,
    color: PARTICLE_COLORS[idx % PARTICLE_COLORS.length] ?? 'rgba(250, 250, 250, 0.4)',
    size: 1.2 + (idx % 3) * 0.6,
  }));

  const updateSize = (): void => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
  };

  updateSize();
  if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
    resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas.parentElement);
  }

  let angleX = 0.35;
  let angleY = 0.25;
  let smoothMouseX = 0;
  let smoothMouseY = 0;

  const rotatePoint = (p: IVec3, rx: number, ry: number): IVec3 => {
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;

    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  };

  const renderFrame = (): void => {
    if (width === 0 || height === 0) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    smoothMouseX += (props.mouseX - smoothMouseX) * 0.06;
    smoothMouseY += (props.mouseY - smoothMouseY) * 0.06;

    if (!isReducedMotion) {
      angleY += 0.0032;
      angleX += 0.0018;
    }

    const rx = angleX + smoothMouseY * 0.45;
    const ry = angleY + smoothMouseX * 0.55;

    // 1. Draw floating 3D particles
    const projectedParticles: Array<{ x: number; y: number; z: number; color: string; size: number }> = [];
    const fov = 3.2;

    for (const p of particles) {
      if (!isReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        if (p.x > 1.2 || p.x < -1.2) p.vx *= -1;
        if (p.y > 0.8 || p.y < -0.8) p.vy *= -1;
        if (p.z > 0.9 || p.z < -0.9) p.vz *= -1;
      }

      const rotated = rotatePoint(p, smoothMouseY * 0.25, smoothMouseX * 0.25);
      const scale = fov / (fov + rotated.z + 1.5);
      const sx = width * 0.5 + rotated.x * width * 0.45 * scale;
      const sy = height * 0.5 + rotated.y * height * 0.5 * scale;

      projectedParticles.push({
        x: sx,
        y: sy,
        z: rotated.z,
        color: p.color,
        size: p.size * scale,
      });
    }

    // Subtle connecting lines between nearby particles
    ctx.lineWidth = 0.7;
    for (let i = 0; i < projectedParticles.length; i += 1) {
      const a = projectedParticles[i];
      if (!a) continue;
      for (let j = i + 1; j < projectedParticles.length; j += 1) {
        const b = projectedParticles[j];
        if (!b) continue;
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 105) {
          const alpha = (1 - dist / 105) * 0.12;
          ctx.strokeStyle = `rgba(250, 250, 250, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const pt of projectedParticles) {
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(0.8, pt.size), 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Draw 3D wireframe icosahedron on the right side
    const centerX = width > 640 ? width * 0.78 : width * 0.72;
    const centerY = height * 0.42;
    const radius = Math.min(width, height) * (width > 640 ? 0.34 : 0.28);

    const projectedVerts = ICOSAHEDRON_VERTICES.map((v) => {
      const r = rotatePoint(v, rx, ry);
      const scale = fov / (fov + r.z + 1.2);
      return {
        x: centerX + r.x * radius * scale,
        y: centerY + r.y * radius * scale,
        z: r.z,
      };
    });

    ctx.lineWidth = 1;
    for (const [iA, iB] of ICOSAHEDRON_EDGES) {
      const vA = projectedVerts[iA];
      const vB = projectedVerts[iB];
      if (!vA || !vB) continue;

      const avgZ = (vA.z + vB.z) * 0.5;
      const depthAlpha = Math.max(0.05, Math.min(0.24, 0.14 - avgZ * 0.08));
      ctx.strokeStyle = `rgba(250, 250, 250, ${depthAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(vA.x, vA.y);
      ctx.lineTo(vB.x, vB.y);
      ctx.stroke();
    }

    // Accent vertices
    for (let i = 0; i < projectedVerts.length; i += 1) {
      const v = projectedVerts[i];
      if (!v) continue;
      const isEmerald = i % 4 === 0;
      const isWarm = i % 4 === 2;
      ctx.fillStyle = isEmerald
        ? 'rgba(16, 185, 129, 0.65)'
        : isWarm
          ? 'rgba(245, 158, 11, 0.55)'
          : 'rgba(250, 250, 250, 0.45)';
      ctx.beginPath();
      ctx.arc(v.x, v.y, isEmerald || isWarm ? 2.2 : 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!isReducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  renderFrame();
});

onBeforeUnmount(() => {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  resizeObserver?.disconnect();
  resizeObserver = null;
});
</script>

<template>
  <canvas ref="canvasRef" class="base-hero-canvas" aria-hidden="true" />
</template>

<style scoped lang="scss">
.base-hero-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  opacity: 0.9;
}
</style>
