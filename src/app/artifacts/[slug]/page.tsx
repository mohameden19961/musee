import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { notFound } from "next/navigation";
import { ARTIFACTS, getArtifactBySlug } from "@/data/artifacts";
import { ArtifactDetailsClient } from "@/components/artifacts/ArtifactDetailsClient";

export function generateStaticParams() {
  return ARTIFACTS.map((artifact) => ({
    slug: artifact.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artifact = getArtifactBySlug(slug);
  if (!artifact) {
    return { title: "Objet introuvable" };
  }
  return {
    title: `${artifact.name.fr} (${artifact.year})`,
    description: artifact.shortDescription.fr,
  };
}

export default function ArtifactDetailPage({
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
  const artifact = getArtifactBySlug(slug);
  if (!artifact) {
    notFound();
  }
  return <ArtifactDetailsClient artifact={artifact} />;
}
