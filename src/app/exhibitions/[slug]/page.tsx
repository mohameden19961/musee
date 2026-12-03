import type { Metadata } from "next";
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

export default async function ExhibitionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exhibition = getExhibitionBySlug(slug);
  if (!exhibition) {
    notFound();
  }
  return <ExhibitionDetailClient exhibition={exhibition} />;
}
