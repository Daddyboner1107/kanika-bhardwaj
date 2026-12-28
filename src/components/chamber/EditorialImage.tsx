"use client";

import { forwardRef, useState } from "react";

interface EditorialImageProps {
  localSrc: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

export const EditorialImage = forwardRef<HTMLImageElement, EditorialImageProps>(
  function EditorialImage({ localSrc, fallbackSrc, alt, className = "" }, ref) {
    const [src, setSrc] = useState(localSrc);

    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        onError={() => {
          if (src !== fallbackSrc) {
            setSrc(fallbackSrc);
          }
        }}
        className={className}
      />
    );
  }
);
