/**
 * Performance utilities — all pure functions, no browser APIs.
 * Safe to import from server components.
 */

/** Critical CSS class names always included in SSR output */
export const CRITICAL_CLASSES = [
  "bg-brand-void",
  "text-[var(--text-primary)]",
  "font-display",
  "font-body",
  "font-mono",
  "min-h-screen",
  "overflow-x-hidden",
] as const;

/**
 * Builds a resource hint <link> tag string for preloading
 * critical assets. Paste the output into layout.tsx <head>.
 */
export function buildPreloadLinks(
  assets: Array<{
    href: string;
    as: "font" | "image" | "script" | "style";
    type?: string;
    crossOrigin?: "anonymous" | "use-credentials";
  }>,
): string {
  return assets
    .map(({ href, as: asAttr, type, crossOrigin }) => {
      const parts = [`<link rel="preload" href="${href}" as="${asAttr}"`];
      if (type) parts.push(`type="${type}"`);
      if (crossOrigin) parts.push(`crossorigin="${crossOrigin}"`);
      parts.push("/>");
      return parts.join(" ");
    })
    .join("\n");
}

/**
 * Generates a blur data URL placeholder for next/image.
 * Use in place of static blur imports for dynamic images.
 */
export function generateBlurDataUrl(
  width = 8,
  height = 8,
  color = "0d0d1a",
): string {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
      <rect width="${width}" height="${height}" fill="#${color}"/>
    </svg>
  `.trim();

  const encoded = Buffer.from(svg).toString("base64");
  return `data:image/svg+xml;base64,${encoded}`;
}

/** Dark placeholder for product images while loading */
export const DARK_BLUR_PLACEHOLDER = generateBlurDataUrl(8, 8, "0d0d1a");

/** Light placeholder */
export const LIGHT_BLUR_PLACEHOLDER = generateBlurDataUrl(8, 8, "e8e8f2");
