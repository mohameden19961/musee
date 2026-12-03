"use client";

import React, { useId, useRef, useState } from "react";
import { Lightbulb, PenLine, Sparkles, Trash2 } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { CATEGORIES, ORIGINS } from "@/lib/constants";
import { OriginBadge } from "@/components/experience/OriginBadge";
import { readStoredValue, useStoredValue, writeStoredValue } from "@/lib/store";
import type { BilingualText, CategorySlug, InnovationOrigin } from "@/types/museum";

type Proposal = {
  id: string;
  title: string;
  year: number;
  category: CategorySlug;
  origin: InnovationOrigin;
  description: string;
  author: string;
  createdAt: number;
};

const KEY = "humanity2046-atelier";
const YEARS = Array.from({ length: 20 }, (_, i) => 2027 + i);
const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug);
const ORIGIN_SLUGS = ORIGINS.map((o) => o.slug);

function parseProposals(raw: string | null): Proposal[] {
  if (!raw) return [];
  try {
    const list: unknown = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list.filter(
      (p): p is Proposal =>
        typeof p === "object" &&
        p !== null &&
        typeof p.id === "string" &&
        typeof p.title === "string" &&
        typeof p.description === "string" &&
        typeof p.author === "string" &&
        typeof p.year === "number" &&
        CATEGORY_SLUGS.includes(p.category) &&
        ORIGIN_SLUGS.includes(p.origin)
    );
  } catch {
    return [];
  }
}

const SPARKS: { title: BilingualText; category: CategorySlug }[] = [
  { title: { fr: "Et si chaque école avait son potager solaire ?", en: "What if every school had a solar vegetable garden?" }, category: "agriculture" },
  { title: { fr: "Et si on réparait les objets au lieu de les jeter ?", en: "What if we repaired things instead of throwing them away?" }, category: "environment" },
  { title: { fr: "Et si les langues des signes étaient traduites partout ?", en: "What if sign languages were translated everywhere?" }, category: "technology" },
  { title: { fr: "Et si un dépistage tenait dans une goutte de salive ?", en: "What if a health check fitted in a drop of saliva?" }, category: "health" },
  { title: { fr: "Et si les déserts devenaient des forêts ?", en: "What if deserts became forests?" }, category: "humanity" },
  { title: { fr: "Et si un satellite nettoyait l’orbite terrestre ?", en: "What if a satellite cleaned up Earth’s orbit?" }, category: "space" },
];

const inputClass =
  "mt-2 block w-full min-h-[48px] rounded-[2px] border-[1.5px] border-[#4A5A72] bg-[#27364B] px-4 text-[15px] text-white placeholder:text-[#B8C0CC] focus:border-[#8EDCE8]";

export function AtelierClient() {
  const { locale } = useMuseum();
  const fr = locale === "fr";
  const proposals = useStoredValue(KEY, parseProposals, []);
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<CategorySlug>("technology");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const errorId = useId();

  const applySpark = (spark: (typeof SPARKS)[number]) => {
    setTitle(spark.title[locale]);
    setCategory(spark.category);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    titleRef.current?.focus({ preventScroll: true });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const description = String(data.get("description") ?? "").trim();
    const author = String(data.get("author") ?? "").trim();
    const year = Number(data.get("year"));
    const origin = String(data.get("origin")) as InnovationOrigin;
    const cleanTitle = title.trim();

    if (cleanTitle.length < 3 || description.length < 10) {
      setStatus(null);
      setError(
        fr
          ? "Donnez un nom (3 caractères minimum) et une description (10 caractères minimum) à votre invention."
          : "Give your invention a name (at least 3 characters) and a description (at least 10 characters)."
      );
      return;
    }

    const proposal: Proposal = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: cleanTitle.slice(0, 90),
      year: YEARS.includes(year) ? year : 2046,
      category,
      origin: ORIGIN_SLUGS.includes(origin) ? origin : "collective",
      description: description.slice(0, 500),
      author: author.slice(0, 40),
      createdAt: Date.now(),
    };
    writeStoredValue(KEY, [proposal, ...readStoredValue(KEY, parseProposals)]);
    setError(null);
    setTitle("");
    e.currentTarget.reset();
    setStatus(
      fr
        ? `« ${proposal.title} » est exposé sur le mur des Nuitudiants.`
        : `“${proposal.title}” is now on the Nuitudiants’ wall.`
    );
  };

  const remove = (id: string) => {
    writeStoredValue(
      KEY,
      readStoredValue(KEY, parseProposals).filter((p) => p.id !== id)
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />

      <main className="flex-1 pb-20 pt-10 lg:pt-14">
        <Container>
          <div className="max-w-3xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
              {fr ? "Atelier des Nuitudiants" : "Nuitudiants’ Workshop"}
            </p>
            <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[48px] lg:text-[60px]">
              {fr ? "À vous de construire 2046." : "Your turn to build 2046."}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#DDE3EA] sm:text-[18px]">
              {fr
                ? "Ce musée n’est pas terminé : la prochaine salle, c’est vous qui l’écrivez. Imaginez une invention, une découverte ou une aventure humaine qui mérite d’être exposée en 2046."
                : "This museum isn’t finished: you are writing the next room. Imagine an invention, a discovery or a human adventure worth exhibiting in 2046."}
            </p>
          </div>

          {/* Sparks */}
          <section aria-labelledby="sparks-title" className="mt-10">
            <h2 id="sparks-title" className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-[#8EDCE8]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              {fr ? "Besoin d’une étincelle ?" : "Need a spark?"}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SPARKS.map((spark) => (
                <li key={spark.title.fr}>
                  <button
                    type="button"
                    onClick={() => applySpark(spark)}
                    className="flex h-full w-full min-h-[64px] cursor-pointer items-center rounded-[4px] border border-dashed border-[#8EDCE8]/50 bg-[#0A101B] px-4 py-3 text-left text-[15px] text-white transition-colors hover:border-[#8EDCE8] hover:bg-[#27364B]/60"
                  >
                    {spark.title[locale]}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form */}
            <section aria-labelledby="form-title" className="lg:col-span-5">
              <form
                ref={formRef}
                onSubmit={onSubmit}
                noValidate
                aria-describedby={error ? errorId : undefined}
                className="scroll-mt-24 rounded-[6px] border border-[#27364B] bg-[#27364B]/40 p-6 sm:p-7"
              >
                <h2 id="form-title" className="inline-flex items-center gap-2 font-heading text-[24px] font-semibold">
                  <PenLine className="h-5 w-5 text-[#D9B66F]" aria-hidden="true" />
                  {fr ? "Proposer mon invention" : "Propose my invention"}
                </h2>

                <label className="mt-5 block text-[14px] font-semibold">
                  {fr ? "Nom de l’invention" : "Name of the invention"} <span aria-hidden="true" className="text-[#D9B66F]">*</span>
                  <input
                    ref={titleRef}
                    name="title"
                    required
                    maxLength={90}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={inputClass}
                    placeholder={fr ? "Ex. : la gourde attrape-brume" : "e.g. the fog-catcher bottle"}
                  />
                </label>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <label className="block text-[14px] font-semibold">
                    {fr ? "Année" : "Year"}
                    <select name="year" defaultValue={2046} className={inputClass}>
                      {YEARS.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-[14px] font-semibold">
                    {fr ? "Salle" : "Room"}
                    <select
                      name="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as CategorySlug)}
                      className={inputClass}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.label[locale]}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="mt-4 block text-[14px] font-semibold">
                  {fr ? "Qui l’a rendue possible ?" : "Who made it happen?"}
                  <select name="origin" defaultValue="collective" className={inputClass}>
                    {ORIGINS.map((o) => (
                      <option key={o.slug} value={o.slug}>
                        {o.label[locale]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="mt-4 block text-[14px] font-semibold">
                  {fr ? "Ce qu’elle change pour l’Humanité" : "What it changes for humanity"} <span aria-hidden="true" className="text-[#D9B66F]">*</span>
                  <textarea
                    name="description"
                    required
                    maxLength={500}
                    rows={4}
                    className={`${inputClass} py-3`}
                    placeholder={
                      fr
                        ? "Quel problème résout-elle ? Pour qui ?"
                        : "Which problem does it solve? For whom?"
                    }
                  />
                </label>

                <label className="mt-4 block text-[14px] font-semibold">
                  {fr ? "Signature (facultatif)" : "Signature (optional)"}
                  <input
                    name="author"
                    maxLength={40}
                    className={inputClass}
                    placeholder={fr ? "Prénom, pseudo ou équipe" : "First name, nickname or team"}
                  />
                </label>

                {error && (
                  <p id={errorId} role="alert" className="mt-4 rounded-[2px] border border-[#F2A68C] bg-[#F2A68C]/10 p-3 text-[14px] text-[#FFD2C2]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-5 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#D9B66F] px-6 text-[13px] font-bold uppercase tracking-[0.1em] text-[#101827] hover:bg-[#e3c68a]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {fr ? "Exposer dans le musée" : "Exhibit in the museum"}
                </button>

                <p className="mt-3 text-[12px] leading-[1.5] text-[#B8C0CC]">
                  {fr
                    ? "Vos propositions restent uniquement sur cet appareil : rien n’est envoyé sur Internet. N’y mettez pas d’informations personnelles."
                    : "Your proposals stay on this device only: nothing is sent over the Internet. Don’t include personal information."}
                </p>
                <p role="status" aria-live="polite" className="mt-3 text-[14px] font-semibold text-[#8EDCE8]">
                  {status}
                </p>
              </form>
            </section>

            {/* Wall */}
            <section aria-labelledby="wall-title" className="lg:col-span-7">
              <h2 id="wall-title" className="font-heading text-[24px] font-semibold">
                {fr ? "Le mur des Nuitudiants" : "The Nuitudiants’ wall"}
                <span className="ml-2 text-[16px] font-normal text-[#B8C0CC]">({proposals.length})</span>
              </h2>

              {proposals.length === 0 ? (
                <div className="mt-5 rounded-[6px] border border-dashed border-[#4A5A72] px-6 py-14 text-center">
                  <p className="text-[16px] text-[#DDE3EA]">
                    {fr
                      ? "Le mur est encore vide. Votre invention sera la première exposée !"
                      : "The wall is still empty. Your invention will be the first on display!"}
                  </p>
                </div>
              ) : (
                <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {proposals.map((p) => {
                    const cat = CATEGORIES.find((c) => c.slug === p.category);
                    return (
                      <li key={p.id}>
                        <article className="flex h-full flex-col rounded-[4px] border border-dashed border-[#8EDCE8]/60 bg-[#0A101B] p-5">
                          <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#8EDCE8] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#8EDCE8]">
                              ✦ {fr ? "Proposition de visiteur" : "Visitor proposal"}
                            </span>
                            <button
                              type="button"
                              onClick={() => remove(p.id)}
                              aria-label={fr ? `Retirer « ${p.title} » du mur` : `Remove “${p.title}” from the wall`}
                              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full text-[#B8C0CC] hover:text-[#F2A68C]"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                          <h3 className="mt-2 font-heading text-[20px] font-semibold leading-snug text-white">
                            {p.title}
                          </h3>
                          <p className="mt-1 text-[13px] font-semibold text-[#D9B66F]">
                            {p.year} · {cat?.label[locale]}
                          </p>
                          <OriginBadge origin={p.origin} className="mt-1 text-[12px]" />
                          <p className="mt-3 flex-1 whitespace-pre-line text-[14px] leading-[1.6] text-[#DDE3EA]">
                            {p.description}
                          </p>
                          {p.author && (
                            <p className="mt-3 text-[13px] italic text-[#B8C0CC]">— {p.author}</p>
                          )}
                        </article>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
