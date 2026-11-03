"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Miniatura YouTube con fallback: se la versione richiesta non esiste YouTube risponde
// con un segnaposto 120x90 (o un errore) e passiamo a hqdefault.
export function YouTubeThumb({
  id,
  alt,
  hd = false,
  priority = false,
  className,
}: {
  id: string;
  alt: string;
  hd?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const fallback = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  const [src, setSrc] = React.useState(hd ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : fallback);

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      priority={priority}
      className={cn("object-cover", className)}
      onError={() => src !== fallback && setSrc(fallback)}
      onLoad={(e) => e.currentTarget.naturalWidth <= 120 && src !== fallback && setSrc(fallback)}
    />
  );
}
