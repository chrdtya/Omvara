"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/**
 * next/image with a graceful fallback: if the remote image fails,
 * a warm stone panel with the alt text is shown instead of a broken icon.
 * Also fades the image in once loaded. Parent must be `relative` with a size.
 */
export function SmartImage({ className, alt, ...props }: ImageProps & { alt: string }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-end bg-gradient-to-br from-stone-light to-stone p-5"
      >
        <span className="label max-w-xs normal-case tracking-normal text-charcoal-muted">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={cn(
        "object-cover transition-[opacity,transform] duration-700",
        loaded ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}

/** Image frame: fixed aspect ratio, stone background while loading, optional hover zoom. */
export function Frame({
  image,
  ratio = "aspect-[4/3]",
  sizes,
  priority,
  zoom = false,
  className,
}: {
  image: { src: string; alt: string };
  ratio?: string;
  sizes: string;
  priority?: boolean;
  zoom?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-stone-light", ratio, className)}>
      <SmartImage
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={zoom ? "duration-[1200ms] group-hover:scale-[1.04]" : undefined}
      />
    </div>
  );
}
