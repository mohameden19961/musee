"use client";

import React from "react";
import { Clover, FlaskConical, Lightbulb, Users, Handshake, type LucideIcon } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { getOrigin } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { InnovationOrigin } from "@/types/museum";

export const ORIGIN_ICONS: Record<InnovationOrigin, LucideIcon> = {
  visionary: FlaskConical,
  inventor: Lightbulb,
  collective: Users,
  team: Handshake,
  serendipity: Clover,
};

export function OriginBadge({
  origin,
  surface = "dark",
  className,
}: {
  origin: InnovationOrigin;
  surface?: "dark" | "ivory";
  className?: string;
}) {
  const { locale } = useMuseum();
  const Icon = ORIGIN_ICONS[origin];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[13px] font-semibold",
        surface === "dark" ? "text-[#DDE3EA]" : "text-[#44505F]",
        className
      )}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {getOrigin(origin).label[locale]}
    </span>
  );
}
