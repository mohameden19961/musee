import { getProduct, listSlugs } from "@/lib/product";
import { compareTable } from "@/lib/compare";
import { Logo, MorphLink } from "@/components/brand";
import { Advisor, MorphDial } from "@/components/home";
import { Icon } from "@/components/icon";
import { MUSEUM_URL } from "@/lib/base";

const WIPE: Record<string, string> = { technique: "#0f1113", essentiel: "#3643ba" };

export default function Home() {
  const products = listSlugs().map((s) => getProduct(s)!);
  const minis = products
    .map((p) => ({ slug: p.slug, name: p.name, kind: p.kind, score: p.complexityScore, image: p.colors[0].images[0], color: WIPE[p.kind] }))
    .sort((a, b) => a.score - b.score);

  return (
    <div className="bg-[#f6f3ec] text-[#16181d]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <p className="flex items-center gap-2 font-display text-lg font-black">
          <Logo className="h-8 w-8 text-[#3643ba]" /> Caméléon
        </p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- lien vers le site du musée (autre domaine) */}
        <a href={MUSEUM_URL} className="flex items-center gap-2 rounded-full border border-[#e6dfd0] bg-white px-4 py-2 text-sm font-semibold hover:border-[#3643ba]">
          <Icon name="museum" className="text-[#3643ba]" /> Retour au musée 2046
        </a>
      </header>

      <main id="contenu">
        {/* HERO — split: la même fiche, deux peaux */}
        <section className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e6dfd0] bg-white px-4 py-2 text-sm text-[#555b6b]">
            <Icon name="museum" className="text-[#3643ba]" />
            Musée des réussites de l&apos;Humanité 2006 → 2046 · <span className="font-semibold text-[#16181d]">salle « le commerce qui s&apos;adapte à chacun »</span>
          </p>
          <h1 className="morph-in font-display text-[clamp(2.8rem,8vw,6.5rem)] font-extrabold leading-[0.9] tracking-tight">
            Une fiche produit
            <br />
            qui change de{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#3643ba] via-[#2f9e6e] to-[#c8a46b] bg-clip-text text-transparent">peau</span>
              <svg aria-hidden viewBox="0 0 200 20" className="absolute -bottom-2 left-0 w-full" preserveAspectRatio="none">
                <path d="M2 14 Q 50 2 100 12 T 198 8" stroke="#ffd23f" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>
          <p className="morph-in-2 mt-6 max-w-2xl text-lg text-[#555b6b]">
            Même code, même format JSON. La page lit le produit, comprend s&apos;il s&apos;agit d&apos;une paire de chaussettes à 1,26 € ou d&apos;un vélo
            gravel à 1 149 €, puis adapte sa forme, son discours et ses outils. Elle s&apos;adapte ensuite à vous : votre niveau, votre objectif, votre
            confort de lecture.
          </p>
        </section>

        <ul className="morph-in-3 mx-auto grid max-w-6xl gap-4 px-4 pt-6 sm:px-6 md:grid-cols-2">
          {products.map((p) => {
            const tech = p.kind === "technique";
            return (
              <li key={p.slug}>
                <MorphLink
                  href={`/produit/${p.slug}`}
                  color={WIPE[p.kind]}
                  className={`group relative block h-full overflow-hidden border transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    tech ? "blueprint rounded-md border-[#2c3036] bg-[#0f1113] text-[#ecebe6]" : "knit rounded-[30px] border-[#e6dfd0] bg-white"
                  }`}
                  style={tech ? ({ "--line": "#1d2125" } as React.CSSProperties) : undefined}
                >
                  <div className={`overflow-hidden ${tech ? "bg-[#e9e6df]" : "bg-[#e9ecff]"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.colors[0].images[0]} alt="" className="aspect-[4/3] w-full object-contain transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="space-y-2 p-6">
                    <p className={`font-mono text-xs uppercase tracking-[0.2em] ${tech ? "text-[#c8f169]" : "text-[#3643ba]"}`}>
                      <Icon name={tech ? "bike" : "socks"} /> Interface « {p.kind} » · score {p.complexityScore}
                    </p>
                    <h2 className={`text-2xl font-extrabold ${tech ? "font-[family-name:var(--font-archivo)] uppercase [font-stretch:120%]" : "font-display"}`}>{p.name}</h2>
                    <p className={tech ? "text-[#a3a7ae]" : "text-[#555b6b]"}>
                      {tech
                        ? "Géométrie par taille, composants, préparation de sortie, atelier, seconde vie, coût d'entretien."
                        : "Lots, pointure, zones renforcées, entretien, impact carbone. Rien de plus."}
                    </p>
                    <p className="flex items-center gap-2 pt-2 font-bold">
                      Ouvrir la fiche <Icon name="arrow" className="transition group-hover:translate-x-1" />
                    </p>
                  </div>
                </MorphLink>
              </li>
            );
          })}
        </ul>

        <MorphDial products={minis} />
        <Advisor products={products.map((p) => minis.find((m) => m.slug === p.slug)!)} rows={compareTable(products)} />

        {/* Niveaux du défi */}
        <section aria-labelledby="levels-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="levels-title" className="font-display text-3xl font-extrabold">
            Ce que fait la page, niveau par niveau
          </h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              { n: "01", t: "Géométrie variable", d: "Score de complexité → deux interfaces, deux thèmes, deux jeux d'outils.", i: "compare" as const },
              { n: "02", t: "Écosystème sportif", d: "Guides de taille, accessoires selon niveau, seconde vie, coût d'entretien, sortie simulée.", i: "bike" as const },
              { n: "03", t: "Accessibilité augmentée", d: "Lecture épurée, police lisible, contraste, taille du texte, lecture vocale, clavier.", i: "eye" as const },
              { n: "04", t: "IA contextuelle", d: "Fiche réécrite selon votre niveau, avis triés, conseiller et comparatif.", i: "ai" as const },
            ].map((l) => (
              <li key={l.n} className="rounded-[26px] border border-[#e6dfd0] bg-white p-5">
                <p className="flex items-center justify-between font-mono text-sm text-[#3643ba]">
                  {l.n} <Icon name={l.i} className="text-xl" />
                </p>
                <p className="mt-3 font-display text-lg font-bold">{l.t}</p>
                <p className="text-sm text-[#555b6b]">{l.d}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
