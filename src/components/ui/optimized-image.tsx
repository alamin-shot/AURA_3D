import Image from "next/image";
import { cn } from "@/lib/utils";
import { DARK_BLUR_PLACEHOLDER } from "@/lib/performance";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  fill?: boolean;
  sizes?: string;
  quality?: number;
  placeholder?: "blur" | "empty";
}

/**
 * SERVER COMPONENT — next/image wrapper with sensible defaults:
 *  - AVIF + WebP formats
 *  - Dark blur placeholder
 *  - Correct sizes attribute for CLS prevention
 *
 * @example
 * <OptimizedImage
 *   src="/product-x1.jpg"
 *   alt="AURA X1 headphone"
 *   width={800} height={800}
 *   sizes="(max-width: 768px) 100vw, 50vw"
 * />
 */
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className,
  fill = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  quality = 85,
  placeholder = "blur",
}: OptimizedImageProps) {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        quality={quality}
        className={cn("object-cover", className)}
        placeholder={placeholder}
        blurDataURL={DARK_BLUR_PLACEHOLDER}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      quality={quality}
      className={cn("w-full h-auto", className)}
      placeholder={placeholder}
      blurDataURL={DARK_BLUR_PLACEHOLDER}
    />
  );
}
