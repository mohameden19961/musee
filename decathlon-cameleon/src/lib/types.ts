export type ProductKind = "essentiel" | "technique";

export type Sku = {
  size: string;
  available: boolean;
  price: number;
  previousPrice?: number;
  discountRate?: number;
  discountEnd?: string;
  itemQuantity: number;
  stores: number;
  order: number;
};

export type ColorModel = {
  id: string;
  label: string;
  hex: string;
  available: boolean;
  composition: string;
  images: string[];
  skus: Sku[];
  sparePartsUrl?: string;
};

export type Product = {
  slug: string;
  kind: ProductKind;
  complexityScore: number;
  name: string;
  brand: string;
  brandLogo: string;
  nature: string;
  catchline: string;
  designedFor: string;
  sports: string[];
  levels: string[];
  rating: { value: number; count: number };
  colors: ColorModel[];
  benefits: { label: string; value: string }[];
  specs: { label: string; value: string }[];
  sections: { title: string; body: string }[];
  sizeByHeight: { size: string; min: number; max: number }[];
  weight: string;
  guaranteeYears?: number;
  guaranteeText?: string;
  labTests: string;
  maintenance: string;
  storage?: string;
  usageRestriction?: string;
  notice?: string;
  care: string[];
  climate?: { endOfLife: number; production: number; total: number; transport: number; use: number };
  decathlonUrl: string;
};

export type UserLevel = "debutant" | "intermediaire" | "expert";

export type Review = {
  id: string;
  author: string;
  rating: number;
  profile: UserLevel;
  date: string;
  title: string;
  body: string;
  tags: string[];
};

export type Adaptation = {
  headline: string;
  pitch: string;
  keyPoints: { title: string; text: string }[];
  watchOut: string[];
  glossary: { term: string; definition: string }[];
  source: "ia" | "regles";
};
