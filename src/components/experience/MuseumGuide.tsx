"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Dices, MessageCircleQuestion, Send, X } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { askGuide, GUIDE_SUGGESTIONS, surpriseMe, type GuideAnswer } from "@/lib/guide";
import { cn } from "@/lib/utils";

type Turn = { id: number; question: string; answer: GuideAnswer };

/**
 * « Le guide 2046 » — floating museum guide. Answers questions by searching the
 * collections locally (see lib/guide.ts); nothing typed here leaves the browser.
 */
export function MuseumGuide() {
  const { locale } = useMuseum();
  const fr = locale === "fr";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [value, setValue] = useState("");
  const titleId = useId();

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [turns]);

  const push = (question: string, answer: GuideAnswer) =>
    setTurns((t) => [...t.slice(-9), { id: Date.now(), question, answer }]);

  const ask = (q: string) => {
    const question = q.trim();
    if (!question) return;
    push(question, askGuide(question, locale));
    setValue("");
  };

  const open = () => {
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="fixed bottom-24 right-4 z-40 inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-full border border-[#8EDCE8] bg-[#101827] px-4 text-[14px] font-semibold text-[#8EDCE8] shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#8EDCE8] hover:text-[#101827] md:bottom-6 md:right-6"
      >
        <MessageCircleQuestion className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">{fr ? "Demander au guide" : "Ask the guide"}</span>
        <span className="sr-only sm:hidden">{fr ? "Demander au guide" : "Ask the guide"}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto flex h-[min(86vh,680px)] w-[min(94vw,560px)] flex-col rounded-[6px] border border-[#8EDCE8] bg-[#101827] p-0 text-white backdrop:bg-[#0A101B]/80 [&:not([open])]:hidden"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#27364B] p-5">
          <div>
            <h2 id={titleId} className="font-heading text-[22px] font-semibold">
              {fr ? "Le guide 2046" : "The 2046 guide"}
            </h2>
            <p className="mt-1 text-[13px] text-[#DDE3EA]">
              {fr
                ? "Il cherche dans les collections du musée. Rien de ce que vous écrivez ne quitte votre appareil."
                : "It searches the museum’s collections. Nothing you type leaves your device."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={fr ? "Fermer le guide" : "Close the guide"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full hover:text-[#8EDCE8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div ref={logRef} aria-live="polite" className="flex-1 space-y-5 overflow-y-auto p-5">
          {turns.length === 0 && (
            <div>
              <p className="text-[15px] leading-[1.6] text-[#DDE3EA]">
                {fr
                  ? "Bonjour, Nuitudiant ! Je reviens moi aussi de 2046. Demandez-moi un thème, une année, une origine… ou laissez-moi vous surprendre."
                  : "Hello, Nuitudiant! I’m back from 2046 too. Ask me about a theme, a year, an origin… or let me surprise you."}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {GUIDE_SUGGESTIONS[locale].map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => ask(s)}
                      className="min-h-[40px] cursor-pointer rounded-full border border-[#4A5A72] px-3 text-[13px] hover:border-[#8EDCE8]"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {turns.map((turn) => (
            <div key={turn.id} className="space-y-2">
              <p className="ml-auto w-fit max-w-[85%] rounded-[12px] rounded-br-[2px] bg-[#27364B] px-3.5 py-2 text-[14px]">
                <span className="sr-only">{fr ? "Vous : " : "You: "}</span>
                {turn.question}
              </p>
              <div className="max-w-[92%] rounded-[12px] rounded-bl-[2px] border border-[#8EDCE8]/40 bg-[#0A101B] px-3.5 py-3 text-[14px] leading-[1.6]">
                <span className="sr-only">{fr ? "Guide : " : "Guide: "}</span>
                <p>{turn.answer.text}</p>
                {(turn.answer.artifacts.length > 0 || turn.answer.links.length > 0) && (
                  <ul className="mt-3 space-y-1.5">
                    {turn.answer.artifacts.map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/artifacts/${a.slug}`}
                          onClick={() => dialogRef.current?.close()}
                          className="group flex min-h-[44px] items-center justify-between gap-3 rounded-[4px] border border-[#27364B] px-3 py-2 hover:border-[#D9B66F]"
                        >
                          <span>
                            <span className="block font-semibold text-white">{a.name[locale]}</span>
                            <span
                              className={cn(
                                "text-[12px] font-semibold",
                                a.type === "fictional" ? "text-[#8EDCE8]" : "text-[#D9B66F]"
                              )}
                            >
                              {a.year} · {a.type === "fictional" ? (fr ? "✦ Futur imaginé" : "✦ Imagined future") : fr ? "Historique" : "Historical"}
                            </span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#D9B66F]" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                    {turn.answer.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          onClick={() => dialogRef.current?.close()}
                          className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#D9B66F] underline-offset-4 hover:underline"
                        >
                          {l.label}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(value);
          }}
          className="flex items-center gap-2 border-t border-[#27364B] p-4"
        >
          <button
            type="button"
            onClick={() => push(fr ? "Surprenez-moi !" : "Surprise me!", surpriseMe(locale))}
            aria-label={fr ? "Surprenez-moi" : "Surprise me"}
            title={fr ? "Surprenez-moi" : "Surprise me"}
            className="inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full border border-[#4A5A72] text-[#D9B66F] hover:border-[#D9B66F]"
          >
            <Dices className="h-5 w-5" aria-hidden="true" />
          </button>
          <label className="sr-only" htmlFor={`${titleId}-q`}>
            {fr ? "Votre question" : "Your question"}
          </label>
          <input
            id={`${titleId}-q`}
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            maxLength={160}
            autoComplete="off"
            placeholder={fr ? "Ex. : l’espace, 2035, hasards heureux…" : "e.g. space, 2035, happy accidents…"}
            className="min-h-[48px] flex-1 rounded-full border-[1.5px] border-[#4A5A72] bg-[#27364B] px-4 text-[15px] text-white placeholder:text-[#B8C0CC] focus:border-[#8EDCE8]"
          />
          <button
            type="submit"
            aria-label={fr ? "Envoyer" : "Send"}
            className="inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full bg-[#8EDCE8] text-[#101827] hover:bg-[#b4ebf3]"
          >
            <Send className="h-5 w-5" aria-hidden="true" />
          </button>
        </form>
      </dialog>
    </>
  );
}
