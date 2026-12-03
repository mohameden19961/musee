"use client";

import React from "react";
import { getImageAsset } from "@/lib/image-assets";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  imageId: string;
  className?: string;
  children?: React.ReactNode;
  showPortal?: boolean;
};

/**
 * Architectural museum visual surface faithful to the concentric-arch SVG compositions.
 * Replaces raw "IMAGE PLACEHOLDER" labels with clean museum lighting and geometry
 * until final .webp photography is supplied in public/images/.
 */
export function ImagePlaceholder({
  imageId,
  className,
  children,
  showPortal = false,
}: ImagePlaceholderProps) {
  const { locale } = useMuseum();
  const asset = getImageAsset(imageId);
  const strokeColor = asset.accent === "cyan" ? "#8EDCE8" : "#D9B66F";

  return (
    <div
      role="img"
      aria-label={asset.alt[locale]}
      className={cn("relative overflow-hidden bg-[#101827]", className)}
      style={{
        background: `linear-gradient(180deg, ${asset.gradientTop} 0%, #101827 100%)`,
      }}
    >
      {/* Concentric museum arches faithfully matching the SVG visual language */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M280 500 V415 A120 120 0 0 1 520 415 V500"
          fill="none"
          stroke={strokeColor}
          strokeOpacity="0.41"
          strokeWidth="1.5"
        />
        <path
          d="M200 500 V360 A200 200 0 0 1 600 360 V500"
          fill="none"
          stroke={strokeColor}
          strokeOpacity="0.33"
          strokeWidth="1.5"
        />
        <path
          d="M120 500 V305 A280 280 0 0 1 680 305 V500"
          fill="none"
          stroke={strokeColor}
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />
        <path
          d="M40 500 V250 A360 360 0 0 1 760 250 V500"
          fill="none"
          stroke={strokeColor}
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
        {showPortal && (
          <path
            d="M540 500 V255 A90 90 0 0 1 720 255 V500"
            fill="#8EDCE8"
            fillOpacity="0.10"
            stroke="#8EDCE8"
            strokeWidth="2"
          />
        )}
      </svg>

      {/* Subtle architectural vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101827]/75 via-transparent to-transparent"
      />

      {children}
    </div>
  );
}
