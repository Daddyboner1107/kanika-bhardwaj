"use client";

import Image from "next/image";
import { useState } from "react";

interface EditorialImageProps {
  localSrc: string;
  fallbackSrc?: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function EditorialImage({
  localSrc,
  fallbackSrc,
  alt,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
}: EditorialImageProps) {
  const [src, setSrc] = useState(localSrc);

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes={sizes}
      onError={() => {
        if (fallbackSrc && src !== fallbackSrc) {
          setSrc(fallbackSrc);
        }
      }}
      className={className}
    />
  );
}
