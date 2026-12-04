"use client";

import Link from "next/link";
import { Logo, MorphLink } from "./brand";
import { Icon } from "./icon";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { MUSEUM_URL } from "@/lib/base";

export const euro = (n: number) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

export function Gallery({ images, alt, className = "" }: { images: string[]; alt: string; className?: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return null;
  return (
    <div className={className}>
      <div className="relative overflow-hidden rounded-skin">
        {/* eslint-disable-next-line @next/next/no-img-element -- remote Decathlon CDN, sizes already tuned in URL */}
        <img key={images[i]} src={images[i]} alt={`${alt} — vue ${i + 1} sur ${images.length}`} className="morph-in aspect-square w-full object-contain" />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Choisir une vue">
          {images.slice(0, 8).map((src, k) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setI(k)}
                aria-label={`Vue ${k + 1}`}
                aria-current={k === i}
                className={`block h-16 w-16 overflow-hidden rounded-[calc(var(--radius)/2)] border-2 bg-white ${k === i ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src.replace("f=800x0", "f=160x0")} alt="" className="h-full w-full object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function TopBar({ product }: { product: Product }) {
  const other = product.slug === "velo" ? { href: "/produit/chaussettes", label: "Voir les chaussettes", color: "#3643ba", icon: "socks" as const } : { href: "/produit/velo", label: "Voir le vélo gravel", color: "#0f1113", icon: "bike" as const };
  return (
    <header className="border-b border-line">
      <nav aria-label="Navigation principale" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <span className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 font-display text-lg font-black tracking-tight">
            <Logo className="h-7 w-7 text-accent" /> Caméléon
          </Link>
          {/* Lien inter-zones : <a> classique, hors basePath */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- lien vers le site du musée (autre domaine) */}
          <a href={MUSEUM_URL} className="hidden items-center gap-1.5 text-sm text-muted hover:text-ink sm:flex">
            <Icon name="museum" /> Musée 2046
          </a>
        </span>
        <p className="hidden font-mono text-xs uppercase tracking-[0.18em] text-muted md:block">
          Interface « {product.kind} » · score de complexité {product.complexityScore}/10.5
        </p>
        <MorphLink href={other.href} color={other.color} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold hover:bg-card">
          <Icon name={other.icon} /> {other.label} <Icon name="arrow" />
        </MorphLink>
      </nav>
    </header>
  );
}

export function Stars({ value, count }: { value: number; count: number }) {
  const full = Math.round(value);
  return (
    <p className="flex items-center gap-2 text-sm">
      <span aria-hidden className="tracking-widest text-star">
        {"★".repeat(full)}
        <span className="opacity-30">{"★".repeat(5 - full)}</span>
      </span>
      <span>
        <span className="font-bold">{value.toFixed(2)}</span>
        <span className="sr-only"> sur 5</span> · {count.toLocaleString("fr-FR")} avis
      </span>
    </p>
  );
}
