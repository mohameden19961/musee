import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { notFound } from "next/navigation";
import { ALL_EXHIBITIONS, getExhibitionBySlug } from "@/data/exhibitions";
import { ExhibitionDetailClient } from "@/components/museum/ExhibitionDetailClient";

export function generateStaticParams() {
  return ALL_EXHIBITIONS.map((exhibition) => ({
    slug: exhibition.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exhibition = getExhibitionBySlug(slug);
  if (!exhibition) {
    return { title: "Exposition introuvable" };
  }
  return {
    title: exhibition.title.fr,
    description: exhibition.description.fr,
  };
}

export default function ExhibitionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // URL data is read inside Suspense so the shared App Shell stays instant.
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exhibition = getExhibitionBySlug(slug);
  if (!exhibition) {
    notFound();
  }
  return <ExhibitionDetailClient exhibition={exhibition} />;
}
