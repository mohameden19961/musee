import React, { Suspense } from "react";
import type { Metadata } from "next";
import { TimelineClient } from "@/components/timeline/TimelineClient";

export const metadata: Metadata = {
  title: "Chronologie 2006–2046",
  description:
    "Parcourez quarante ans de jalons humains de 2006 à 2046, entre réalisations historiques documentées et projections imaginées.",
};

export default function TimelinePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#101827] p-12 text-white">
          Chargement de la chronologie…
        </div>
      }
    >
      <TimelineClient />
    </Suspense>
  );
}
