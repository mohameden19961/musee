"use client";

import React from "react";
import Image from "next/image";
import { getImageAsset, resolveImageSrc } from "@/lib/image-assets";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  imageId: string;
  className?: string;
  children?: React.ReactNode;
  /** Load this image eagerly (above-the-fold hero / room covers). */
  preload?: boolean;
  /** Rendered width hint for responsive photos, e.g. "(min-width: 1024px) 33vw, 100vw". */
  sizes?: string;
  /** Darkens the left side so large overlaid headings keep WCAG AA contrast. */
  textScrim?: boolean;
  /** Picture of an un-revived future memory: it loses colour over time (see lib/memories). */
  fading?: boolean;
};

/**
 * Museum visual surface.
 * Shows the photo from public/images/ once it has been supplied (see
 * docs/IMAGE-ASSET-REQUEST.md), otherwise the original SVG illustration from
 * public/images/illustrations/. Children (titles, badges) are layered on top and
 * stay readable by assistive technologies; the image itself carries the alt text.
 */
export function ImagePlaceholder({
  imageId,
  className,
  children,
  preload = false,
  sizes = "100vw",
  textScrim = false,
  fading = false,
}: ImagePlaceholderProps) {
  const { locale } = useMuseum();
  const asset = getImageAsset(imageId);
  const { src } = resolveImageSrc(asset);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#101827]",
        fading && "memory-fading",
        className
      )}
      style={{
        background: `linear-gradient(180deg, ${asset.gradientTop} 0%, #101827 100%)`,
      }}
    >
      <Image
        src={src}
        alt={asset.alt[locale]}
        fill
        sizes={sizes}
        preload={preload}
        className="memory-picture pointer-events-none object-cover"
      />

      {/* Editorial vignette keeping overlaid text legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101827]/75 via-transparent to-transparent"
      />

      {textScrim && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101827]/90 via-[#101827]/55 to-[#101827]/5"
        />
      )}

      {children}
    </div>
  );
}
