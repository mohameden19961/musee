import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ACCESSORIES, DEMO_REVIEWS, INNOVATIONS } from "@/data/extras";
import { getProduct, listSlugs } from "@/lib/product";
import { EssentielView } from "@/components/essentiel";
import { TechniqueView } from "@/components/technique";
import { ProfileProvider } from "@/components/experience";

export function generateStaticParams() {
  return listSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/produit/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: `${p.name} · Caméléon`, description: p.catchline } : {};
}

export default async function ProductPage({ params }: PageProps<"/produit/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const reviews = DEMO_REVIEWS[slug] ?? [];
  const accessories = ACCESSORIES[slug] ?? [];
  // The product itself suggests a starting level: socks are "débutant", the gravel bike "confirmé".
  const defaultLevel = product.levels.some((l) => /confirm|expert/i.test(l)) ? "intermediaire" : "debutant";

  return (
    <ProfileProvider slug={slug} defaultLevel={defaultLevel}>
      {product.kind === "technique" ? (
        <TechniqueView product={product} reviews={reviews} accessories={accessories} cartels={INNOVATIONS[slug] ?? []} />
      ) : (
        <EssentielView product={product} reviews={reviews} accessories={accessories} cartels={INNOVATIONS[slug] ?? []} />
      )}
    </ProfileProvider>
  );
}
