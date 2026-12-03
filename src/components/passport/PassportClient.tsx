"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Lock, RotateCcw, ArrowRight } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { QUIZ_QUESTIONS } from "@/data/quiz";
import { EXHIBITIONS } from "@/data/exhibitions";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { MemoryJournal } from "@/components/experience/MemoryJournal";

export function PassportClient() {
  const { locale, visitedRooms, setQuizScore } = useMuseum();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctOptionId;

  const handleSelect = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOption(optionId);
    if (optionId === currentQuestion.correctOptionId) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setQuestionIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      setQuizScore(score);
    }
  };

  const handleRestart = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const stampedCount = EXHIBITIONS.filter((room) =>
    visitedRooms.includes(room.slug)
  ).length;

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />

      <main className="flex-1 pb-20 pt-10 lg:pt-14">
        <Container>
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
            {locale === "fr" ? "QUIZ DU MUSÉE" : "MUSEUM QUIZ"}
          </p>
          <h1 className="mt-3 font-heading text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px]">
            {locale === "fr"
              ? "Testez ce que vous avez appris"
              : "Test what you discovered"}
          </h1>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Quiz Card — matches 14-quiz-passeport.svg */}
            <section className="rounded-[8px] bg-[#27364B] p-6 sm:p-8 lg:col-span-7">
              {finished ? (
                <div className="py-6 text-center">
                  <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#D9B66F]">
                    {locale === "fr" ? "RÉSULTAT FINAL" : "FINAL SCORE"}
                  </p>
                  <h2 className="mt-3 font-heading text-[44px] font-semibold text-white">
                    {score} / {QUIZ_QUESTIONS.length}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-[16px] leading-[1.6] text-[#DDE3EA]">
                    {score >= 4
                      ? locale === "fr"
                        ? "Bravo ! Vous distinguez parfaitement les réussites historiques de 2006–2026 et les futurs imaginés de 2027–2046."
                        : "Excellent! You clearly distinguish documented 2006–2026 history from imagined 2027–2046 concepts."
                      : locale === "fr"
                      ? "Belle exploration ! Continuez votre visite dans les salles pour découvrir chaque objet en détail."
                      : "Great start! Keep exploring the museum rooms to discover every artifact in detail."}
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Button onClick={handleRestart} variant="primary" size="md">
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {locale === "fr"
                          ? "RECOMMENCER LE QUIZ"
                          : "RETAKE QUIZ"}
                      </span>
                    </Button>
                    <Button href="/explorer" variant="outline-light" size="md">
                      {locale === "fr"
                        ? "EXPLORER LES SALLES"
                        : "EXPLORE ROOMS"}
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-[13px] font-bold uppercase tracking-[0.15em] text-[#D9B66F]">
                      {locale === "fr"
                        ? `Question ${questionIndex + 1} sur ${QUIZ_QUESTIONS.length}`
                        : `Question ${questionIndex + 1} of ${QUIZ_QUESTIONS.length}`}
                    </p>
                    <p className="text-[13px] font-semibold text-[#B8C0CC]">
                      {locale === "fr" ? "Score :" : "Score:"} {score}
                    </p>
                  </div>

                  <h2 className="mt-4 font-heading text-[24px] font-semibold leading-snug tracking-[-0.015em] text-white sm:text-[28px]">
                    {currentQuestion.question[locale]}
                  </h2>

                  <div className="mt-6 space-y-3.5">
                    {currentQuestion.options.map((opt) => {
                      const isThisSelected = selectedOption === opt.id;
                      const isThisCorrect =
                        opt.id === currentQuestion.correctOptionId;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelect(opt.id)}
                          disabled={isAnswered}
                          className={cn(
                            "flex min-h-[62px] w-full items-center justify-between gap-3 rounded-[6px] bg-[#101827] px-5 py-3 text-left text-[15px] transition-all sm:text-[16px]",
                            !isAnswered &&
                              "border border-[#4A5A72] hover:border-[#D9B66F] cursor-pointer",
                            isAnswered &&
                              isThisCorrect &&
                              "border-[3px] border-[#D9B66F] font-bold text-white",
                            isAnswered &&
                              isThisSelected &&
                              !isThisCorrect &&
                              "border-2 border-[#f87171] text-white",
                            isAnswered &&
                              !isThisCorrect &&
                              !isThisSelected &&
                              "border border-[#4A5A72] opacity-65"
                          )}
                        >
                          <span>{opt.label[locale]}</span>
                          {isAnswered && isThisCorrect && (
                            <span className="shrink-0 text-[13px] font-bold text-[#8EDCE8]">
                              ✓{" "}
                              {locale === "fr"
                                ? "Bonne réponse"
                                : "Correct"}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="mt-6 rounded-[6px] border border-[#8EDCE8]/40 bg-[#101827] p-4">
                      <p className="text-[14px] leading-[1.6] text-[#DDE3EA]">
                        <strong
                          className={
                            isCorrect ? "text-[#8EDCE8]" : "text-[#D9B66F]"
                          }
                        >
                          {isCorrect
                            ? locale === "fr"
                              ? "Exact ! "
                              : "Correct! "
                            : locale === "fr"
                            ? "Explication : "
                            : "Explanation: "}
                        </strong>
                        {currentQuestion.explanation[locale]}
                      </p>
                      <div className="mt-4">
                        <Button
                          onClick={handleNext}
                          variant="primary"
                          size="md"
                        >
                          <span>
                            {questionIndex === QUIZ_QUESTIONS.length - 1
                              ? locale === "fr"
                                ? "VOIR MON SCORE"
                                : "SEE FINAL SCORE"
                              : locale === "fr"
                              ? "QUESTION SUIVANTE"
                              : "NEXT QUESTION"}
                          </span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Right Visitor Passport — matches 14-quiz-passeport.svg */}
            <aside className="lg:col-span-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
                {locale === "fr" ? "PASSEPORT DU VISITEUR" : "VISITOR PASSPORT"}
              </p>
              <h2 className="mt-2 font-heading text-[28px] font-semibold text-white sm:text-[32px]">
                {locale === "fr"
                  ? `${stampedCount} salle${stampedCount > 1 ? "s" : ""} sur ${EXHIBITIONS.length}`
                  : `${stampedCount} of ${EXHIBITIONS.length} rooms`}
              </h2>
              <p className="mt-2 text-[14px] text-[#B8C0CC]">
                {locale === "fr"
                  ? "Chaque salle visitée débloque son tampon officiel dans votre passeport."
                  : "Visiting each thematic room unlocks its official stamp in your passport."}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-x-4 gap-y-7">
                {EXHIBITIONS.map((room) => {
                  const unlocked = visitedRooms.includes(room.slug);
                  return (
                    <Link
                      key={room.id}
                      href={`/exhibitions/${room.slug}`}
                      className="group flex flex-col items-center text-center"
                    >
                      <div
                        className={cn(
                          "flex h-24 w-24 items-center justify-center rounded-full border-2 transition-transform duration-200 group-hover:scale-105 sm:h-28 sm:w-28",
                          unlocked
                            ? "border-[#D9B66F] bg-[#D9B66F] text-[#101827]"
                            : "border-dashed border-[#D9B66F] bg-transparent text-[#8791A0]"
                        )}
                      >
                        {unlocked ? (
                          <Check className="h-8 w-8 stroke-[2.75]" aria-hidden="true" />
                        ) : (
                          <Lock className="h-6 w-6" aria-hidden="true" />
                        )}
                      </div>
                      <span
                        className={cn(
                          "mt-3 text-[13px]",
                          unlocked
                            ? "font-semibold text-white"
                            : "text-[#B8C0CC] group-hover:text-white"
                        )}
                      >
                        {room.shortTitle[locale]}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </aside>
          </div>
        </Container>

        <MemoryJournal />
      </main>

      <Footer />
    </div>
  );
}
