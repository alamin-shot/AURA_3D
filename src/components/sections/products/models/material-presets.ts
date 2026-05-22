/**
 * AURA – Material Presets
 * All materials use MeshPhysicalMaterial (Three.js's highest-quality PBR shader).
 * Key: pair these with <Environment> in the scene for metals to have real reflections.
 * Without an environment map, metalness=1 looks black. With it, it looks like real metal.
 */
import * as THREE from "three";

// ─── Metals ──────────────────────────────────────────────────────────────────

/**
 * Premium polished metal – aluminum / titanium feel.
 * clearcoat gives the "just unboxed" lacquered finish.
 */
export function createMetal(
  color: string,
  roughness = 0.1,
  metalness = 0.95,
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness,
    clearcoat: 0.5,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.8,
  });
}

/**
 * Brushed anodized aluminum – directional micro-scratches feel.
 * Slightly higher roughness to simulate brushed finish.
 */
export function createBrushedMetal(
  color = "#c0c0cc",
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: 0.32,
    metalness: 0.92,
    clearcoat: 0.15,
    clearcoatRoughness: 0.25,
    envMapIntensity: 1.4,
  });
}

/**
 * Gunmetal – mid-tone, cool grey with solid reflectivity.
 */
export function createGunmetal(): THREE.MeshPhysicalMaterial {
  return createMetal("#9090a8", 0.2, 0.9);
}

/**
 * Chrome silver – near-mirror reflectance, very low roughness.
 */
export function createSilver(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#e4e4f0"),
    roughness: 0.05,
    metalness: 0.98,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 2.2,
  });
}

/**
 * Dark anodized metal – for accents, hinges, recessed parts.
 * Still bright enough to read under studio lighting.
 */
export function createDarkMetal(): THREE.MeshPhysicalMaterial {
  return createMetal("#585870", 0.28, 0.9);
}

/**
 * Brand color metal – the main housing material.
 * Uses full brand color with metallic sheen + clearcoat.
 */
export function createBrandMetal(
  color: string,
  roughness = 0.08,
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness: 0.85,
    clearcoat: 0.8,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.6,
  });
}

// ─── Non-Metals ──────────────────────────────────────────────────────────────

/**
 * Soft matte rubber / silicone – for ear cushions, grips.
 */
export function createMatte(color: string): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.9,
    metalness: 0.0,
  });
}

/**
 * Premium leather / memory foam – ear pads, headband cushion.
 * Slight sheen to simulate protein leather.
 */
export function createLeather(color = "#252530"): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: 0.72,
    metalness: 0.0,
    sheen: 0.4,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color("#6060a0"),
  });
}

/**
 * Carbon fiber / woven composite – headband shell.
 * Subtle gloss over a very dark base.
 */
export function createCarbon(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#18181f"),
    roughness: 0.38,
    metalness: 0.25,
    clearcoat: 0.6,
    clearcoatRoughness: 0.15,
    envMapIntensity: 0.9,
  });
}

// ─── Emissive / Glow ─────────────────────────────────────────────────────────

/**
 * Self-illuminating glow – LEDs, accents, RGB strips.
 * Works even without any light source pointing at it.
 */
export function createGlow(
  color: string,
  intensity = 1.0,
): THREE.MeshStandardMaterial {
  const c = new THREE.Color(color);
  // Slightly lighten the base color so it's visible even at low emissive
  const bright = c.clone().multiplyScalar(1.4);
  return new THREE.MeshStandardMaterial({
    color: bright,
    roughness: 0.08,
    metalness: 0.15,
    emissive: c,
    emissiveIntensity: intensity,
    toneMapped: true,
  });
}

/**
 * Bright neon glow – maximum visibility accent (tweeter dome, LED rings).
 * emissiveIntensity is extra-high so it blooms against dark backgrounds.
 */
export function createNeonGlow(
  color: string,
  intensity = 2.5,
): THREE.MeshStandardMaterial {
  const c = new THREE.Color(color);
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color("#ffffff"),
    roughness: 0.0,
    metalness: 0.0,
    emissive: c,
    emissiveIntensity: intensity,
    toneMapped: true,
  });
}

// ─── Specialty ───────────────────────────────────────────────────────────────

/**
 * Glass / optical plastic – translucent acoustic windows.
 * Requires transmission support (WebGL2).
 */
export function createGlass(color = "#a0c0ff"): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: 0.0,
    metalness: 0.0,
    transmission: 0.88,
    thickness: 0.4,
    transparent: true,
    opacity: 0.55,
    clearcoat: 1.0,
    clearcoatRoughness: 0.0,
    envMapIntensity: 1.5,
    ior: 1.52,
  });
}

/**
 * Speaker fabric mesh – the acoustic grille cloth.
 * Dark, matte, cloth-like.
 */
export function createFabric(color = "#303038"): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.98,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
}
