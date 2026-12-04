import "server-only";
import chaussettes from "@/data/chaussettes.json";
import velo from "@/data/velo.json";
import type { Product, ProductKind } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Raw = any;

const RAW: Record<string, Raw> = { chaussettes, velo };

/**
 * "Caméléon" score: decides which interface the product gets.
 * Mixes price, technical depth (functionalities, specs) and product family,
 * so any new Decathlon JSON dropped in /data is classified automatically.
 */
function classify(raw: Raw, price: number): { kind: ProductKind; score: number } {
  let score = 0;
  score += Math.min(4, Math.log10(Math.max(price, 1)) * 1.3); // 3€ ≈ 0.6, 1150€ ≈ 4
  score += Math.min(3, (raw.functionalities?.length ?? 0) / 4);
  score += Math.min(2, (raw.structurationValues?.length ?? 0) / 10);
  if (raw.parentProductNatureLabel === "MATERIEL") score += 1;
  if (raw.notice) score += 0.5;
  return { kind: score >= 5 ? "technique" : "essentiel", score: Math.round(score * 10) / 10 };
}

const clean = (s?: string) =>
  (s ?? "").replace(/<[^>]+>/g, "").replace(/[ \t]+/g, " ").trim();

export function listSlugs() {
  return Object.keys(RAW);
}

export function getProduct(slug: string): Product | null {
  const raw = RAW[slug];
  if (!raw) return null;

  const colors = (raw.models as Raw[]).map((m) => {
    const skus = (m.skus as Raw[])
      .map((s) => ({
        size: String(s.size),
        available: Boolean(s.availability),
        price: Number(s.price),
        previousPrice: s.previousPrice ? Number(s.previousPrice) : undefined,
        discountRate: s.discountRate ? Number(s.discountRate) : undefined,
        discountEnd: s.discountEndDate as string | undefined,
        itemQuantity: s.itemQuantity ? Number(s.itemQuantity) : 1,
        stores: (s.availableInStores as string[] | undefined)?.length ?? 0,
        order: Number(s.sizeValueSortOrder ?? 0),
      }))
      .sort((a, b) => a.order - b.order);
    return {
      id: String(m.modelId),
      label: m.colors[0].colorLabel as string,
      hex: m.colors[0].colorHexa as string,
      available: Boolean(m.isModelAvailable),
      composition: clean(m.composition),
      images: (m.medias?.images?.product ?? []).map(
        (i: Raw) => `${i.media.resource}/picture.jpg?format=auto&quality=70&f=800x0`,
      ) as string[],
      skus,
      sparePartsUrl: m.sparePartsUrl ? `https://www.decathlon.fr/${m.sparePartsUrl}` : undefined,
    };
  });

  // Prefer an available colour as default
  colors.sort((a, b) => Number(b.available) - Number(a.available));
  const allPrices = colors.flatMap((c) => c.skus.map((s) => s.price));
  const refPrice = colors[0].skus[0]?.price ?? Math.min(...allPrices);
  const { kind, score } = classify(raw, refPrice);

  const sections = ((raw.functionalities ?? []) as Raw[]).map((f) => ({
    title: clean(f.functionalityTitle),
    body: clean(f.functionalityValue),
  }));

  const specs = ((raw.structurationValues ?? []) as Raw[])
    .map((s) => ({
      label: clean(s.structurationTypeLabel),
      value: clean(s.structurationValueLabel),
    }))
    .filter((s) => !/non concern/i.test(s.value));

  // Merge duplicate labels ("zones renforcées": talons + pointes)
  const mergedSpecs: { label: string; value: string }[] = [];
  for (const s of specs) {
    const prev = mergedSpecs.find((m) => m.label === s.label);
    if (prev) prev.value += ` · ${s.value}`;
    else mergedSpecs.push({ ...s });
  }

  // Size guide by rider height, parsed from the product's own text ("XS : 154 - 165 cm")
  const sizeByHeight: { size: string; min: number; max: number }[] = [];
  for (const s of sections) {
    for (const m of s.body.matchAll(/\b(XXS|XS|S|M|L|XL|XXL)\s*:\s*(\d{3})\s*-\s*(\d{3})\s*cm/g)) {
      sizeByHeight.push({ size: m[1], min: Number(m[2]), max: Number(m[3]) });
    }
  }

  const climate = raw.climateImpactKgCO2e
    ? Object.fromEntries(
        Object.entries(raw.climateImpactKgCO2e as Record<string, string>).map(([k, v]) => [
          k,
          Math.round(Number(v) * 100) / 100,
        ]),
      )
    : undefined;

  const guaranteeLines = clean(raw.guarantee).split("\n");

  return {
    slug,
    kind,
    complexityScore: score,
    name: clean(raw.webLabel),
    brand: raw.brandLabel,
    brandLogo: raw.brandLogoUrl,
    nature: raw.natureLabel,
    catchline: clean(raw.catchline),
    designedFor: clean(raw.designedFor),
    sports: ((raw.sports ?? []) as Raw[]).map((s) => s.sportLabel as string),
    levels: mergedSpecs.find((s) => s.label === "niveau de pratique")?.value.split(" · ") ?? [],
    rating: { value: raw.reviews?.notation ?? 0, count: raw.reviews?.count ?? 0 },
    colors,
    benefits: ((raw.productBenefits ?? []) as Raw[]).map((b) => ({
      label: clean(b.productBenefitLabel),
      value: clean(b.productBenefitValue),
    })),
    specs: mergedSpecs,
    sections,
    sizeByHeight,
    weight: raw.communicationWeight,
    guaranteeYears: Number(guaranteeLines[0]) || undefined,
    guaranteeText: guaranteeLines.slice(1).join(" ") || undefined,
    labTests: clean(raw.labTests),
    maintenance: clean(raw.maintenanceAdv),
    storage: clean(raw.storageAdv) || undefined,
    usageRestriction: clean(raw.usageRestriction) || undefined,
    notice: raw.notice,
    care: ((raw.careSymbols ?? []) as Raw[]).map((c) => clean(c.careSymbolLabel)),
    climate: climate as Product["climate"],
    decathlonUrl: `https://www.decathlon.fr/${raw.url}`,
  };
}
