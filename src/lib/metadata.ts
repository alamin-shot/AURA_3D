import type { Metadata } from "next";
import { BRAND } from "@/config/brand";

interface PageMetaOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

/**
 * Helper to build consistent page metadata.
 * Call in each route's exported `metadata` object.
 *
 * @example
 * export const metadata = buildMeta({
 *   title: 'Contact',
 *   description: 'Get in touch with the AURA team.',
 *   path: '/contact',
 * })
 */
export function buildMeta({
  title,
  description = BRAND.description,
  path = "/",
  image = "/og-image.png",
  noIndex = false,
}: PageMetaOptions = {}): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aura-audio.com";
  const fullTitle = title
    ? `${title} — ${BRAND.name}`
    : `${BRAND.name} — ${BRAND.tagline}`;
  const canonical = `${siteUrl}${path}`;
  const ogImage = `${siteUrl}${image}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: BRAND.name,
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
