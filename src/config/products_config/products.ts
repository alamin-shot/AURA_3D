export const VIEWER_CONFIG = {
  camera: { position: [0, 0.3, 5.5] as [number, number, number], fov: 45 },
  dpr: [1, 1.5] as [number, number],
  orbit: {
    enableDamping: true,
    dampingFactor: 0.08,
    minDistance: 3.5,
    maxDistance: 8,
    maxPolarAngle: Math.PI * 0.7,
    autoRotate: false,
  },
  particles: { count: 400, size: 0.015, spread: 4.5, speed: 0.2 },
} as const;
