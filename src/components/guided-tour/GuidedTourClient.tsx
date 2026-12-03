"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  X,
} from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";
import { GUIDED_TOUR_STEPS } from "@/data/guided-tour";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { ReadAloudButton } from "@/components/experience/ReadAloudButton";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ClassificationBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function GuidedTourClient() {
  const { locale, markRoomVisited } = useMuseum();
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);

  const currentStep = GUIDED_TOUR_STEPS[stepIndex];
  const progressPercent = (stepIndex / (GUIDED_TOUR_STEPS.length - 1)) * 100;

  const handleNext = () => {
    markRoomVisited(currentStep.exhibitionSlug);
    if (stepIndex < GUIDED_TOUR_STEPS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      setCompleted(true);
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <Header tone="dark" />

      <main className="flex-1 pb-20 pt-10 lg:pt-14">
        <Container>
          {/* Header */}
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#D9B66F]">
            {locale === "fr" ? "VISITE GUIDÉE" : "GUIDED TOUR"}
          </p>
          <h1 className="mt-3 font-heading text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[56px]">
            {locale === "fr" ? "Parcours recommandé" : "Recommended itinerary"}
          </h1>
          <p className="mt-2.5 text-[15px] text-[#B8C0CC] sm:text-[16px]">
            {locale === "fr"
              ? "Cinq étapes, environ 15 minutes. Vous pouvez en sortir à tout moment."
              : "Five curated stops, approximately 15 minutes. You may leave at any time."}
          </p>

          {/* Progress Stepper — matches 06-guided-tour.svg & 11-composants-ui.svg */}
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="absolute left-4 right-4 top-4 h-[2px] bg-[#4A5A72]"
            />
            <div
              aria-hidden="true"
              className="absolute left-4 top-4 h-[3px] bg-[#D9B66F] transition-all duration-300"
              style={{
                width: completed
                  ? "calc(100% - 2rem)"
                  : `calc(${progressPercent}% - ${
                      progressPercent === 100 ? "2rem" : "0px"
                    })`,
              }}
            />

            <div className="relative z-10 grid grid-cols-5 gap-2">
              {GUIDED_TOUR_STEPS.map((step, idx) => {
                const isDone = completed || idx <= stepIndex;
                const isCurrent = !completed && idx === stepIndex;
                return (
                  <button
                    key={step.slug}
                    type="button"
                    onClick={() => {
                      setCompleted(false);
                      setStepIndex(idx);
                    }}
                    aria-current={isCurrent ? "step" : undefined}
                    className="flex min-h-[44px] flex-col items-center gap-2 cursor-pointer"
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full border-2 text-[13px] font-bold transition-colors",
                        isDone
                          ? "border-[#D9B66F] bg-[#D9B66F] text-[#101827]"
                          : "border-[#D9B66F] bg-[#101827] text-[#D9B66F]"
                      )}
                    >
                      {step.stepNumber}
                    </span>
                    <span
                      className={cn(
                        "text-center text-[11px] sm:text-[14px]",
                        isCurrent
                          ? "font-bold text-white"
                          : "font-normal text-[#DDE3EA]"
                      )}
                    >
                      {step.shortLabel[locale]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {completed ? (
            /* Completion State */
            <div className="mt-12 rounded-[8px] border border-[#D9B66F]/60 bg-[#27364B] p-8 text-center lg:p-12">
              <CheckCircle2
                className="mx-auto h-12 w-12 text-[#D9B66F]"
                aria-hidden="true"
              />
              <h2 className="mt-4 font-heading text-[32px] font-semibold text-white">
                {locale === "fr"
                  ? "Visite guidée terminée !"
                  : "Guided tour complete!"}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-[16px] leading-[1.6] text-[#DDE3EA]">
                {locale === "fr"
                  ? "Vous avez traversé quarante ans d’ingéniosité humaine, des réussites réelles de 2006–2026 aux futurs imaginés de 2027–2046. Testez maintenant vos connaissances ou continuez l’exploration libre."
                  : "You have journeyed across forty years of human ingenuity, from real 2006–2026 breakthroughs to imagined 2027–2046 futures. Test your knowledge or continue exploring freely."}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button href="/passport" variant="primary" size="lg">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === "fr"
                      ? "PASSER LE QUIZ & PASSEPORT"
                      : "TAKE QUIZ & PASSPORT"}
                  </span>
                </Button>
                <Button href="/explorer" variant="outline-light" size="lg">
                  {locale === "fr"
                    ? "EXPLORER TOUTES LES SALLES"
                    : "EXPLORE ALL ROOMS"}
                </Button>
                <Button
                  onClick={() => {
                    setCompleted(false);
                    setStepIndex(0);
                  }}
                  variant="ghost"
                  size="lg"
                >
                  {locale === "fr" ? "RECOMMENCER" : "RESTART TOUR"}
                </Button>
              </div>
            </div>
          ) : (
            /* Active Step Content — matches 06-guided-tour.svg */
            <div className="mt-10">
              <p className="text-[13px] font-bold uppercase tracking-[0.15em] text-[#D9B66F]">
                {locale === "fr"
                  ? `Étape ${currentStep.stepNumber} sur ${GUIDED_TOUR_STEPS.length}`
                  : `Step ${currentStep.stepNumber} of ${GUIDED_TOUR_STEPS.length}`}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <ImagePlaceholder
                    imageId={currentStep.imageId}
                    className="h-[260px] w-full rounded-[4px] sm:h-[380px] lg:h-[460px]"
                  />
                </div>

                <div className="lg:col-span-5">
                  <h2 className="font-heading text-[32px] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[40px]">
                    {currentStep.title[locale]}
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.6] text-[#DDE3EA] sm:text-[17px]">
                    {currentStep.description[locale]}
                  </p>

                  <div className="mt-5">
                    {/* key: switching step stops the previous narration */}
                    <ReadAloudButton
                      key={`${currentStep.stepNumber}-${locale}`}
                      text={`${currentStep.title[locale]}. ${currentStep.description[locale]}`}
                    />
                  </div>

                  <div className="mt-6">
                    <ClassificationBadge
                      type={currentStep.classification}
                      withTooltip
                    />
                  </div>

                  <div className="mt-7">
                    <p className="text-[14px] font-bold text-[#D9B66F]">
                      {locale === "fr"
                        ? "Objets à explorer :"
                        : "Artifacts to explore:"}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {currentStep.artifactsToExplore.map((item) => (
                        <li key={item.name.fr}>
                          {item.artifactSlug ? (
                            <Link
                              href={`/artifacts/${item.artifactSlug}`}
                              className="inline-flex min-h-[36px] items-center gap-2 text-[15px] text-white hover:text-[#D9B66F] transition-colors"
                            >
                              <span>
                                • {item.name[locale]} ({item.year}){" "}
                                {item.type === "fictional" ? "✦" : ""}
                              </span>
                              <ArrowRight
                                className="h-3.5 w-3.5 text-[#D9B66F]"
                                aria-hidden="true"
                              />
                            </Link>
                          ) : (
                            <span className="text-[15px] text-white">
                              • {item.name[locale]} ({item.year})
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/exhibitions/${currentStep.exhibitionSlug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-[#8EDCE8] hover:underline"
                    >
                      <span>
                        {locale === "fr"
                          ? "Visiter la salle complète"
                          : "Visit the full room"}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Tour Controls — matches 06-guided-tour.svg */}
              <div className="mt-10 flex flex-col gap-4 border-t border-[#27364B] pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    onClick={handlePrev}
                    disabled={stepIndex === 0}
                    variant="outline-light"
                    size="lg"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {locale === "fr" ? "PRÉCÉDENT" : "PREVIOUS"}
                    </span>
                  </Button>

                  {stepIndex < GUIDED_TOUR_STEPS.length - 1 && (
                    <span className="text-[14px] text-[#B8C0CC]">
                      {locale === "fr" ? "Prochaine étape :" : "Next stop:"}{" "}
                      <strong className="text-white">
                        {GUIDED_TOUR_STEPS[stepIndex + 1].shortLabel[locale]}
                      </strong>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Button onClick={handleNext} variant="primary" size="lg">
                    <span>
                      {stepIndex === GUIDED_TOUR_STEPS.length - 1
                        ? locale === "fr"
                          ? "TERMINER LA VISITE"
                          : "FINISH TOUR"
                        : locale === "fr"
                        ? "SUIVANT"
                        : "NEXT"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>

                  <Button
                    onClick={() => setExitModalOpen(true)}
                    variant="outline-light"
                    size="lg"
                  >
                    {locale === "fr" ? "QUITTER LA VISITE" : "EXIT TOUR"}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Container>
      </main>

      {/* Exit Confirmation Modal — faithful to 11-composants-ui.svg */}
      {exitModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div className="relative w-full max-w-[500px] rounded-[8px] border border-[#D9B66F] bg-[#27364B] p-7 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setExitModalOpen(false)}
              aria-label={locale === "fr" ? "Fermer" : "Close"}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-[#B8C0CC] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <h2
              id="exit-modal-title"
              className="font-heading text-[24px] font-semibold text-white"
            >
              {locale === "fr" ? "Quitter la visite ?" : "Exit the guided tour?"}
            </h2>
            <p className="mt-3 text-[15px] text-[#DDE3EA]">
              {locale === "fr"
                ? "Votre progression dans les salles est conservée."
                : "Your room progress in the Visitor Passport is saved."}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => {
                  setExitModalOpen(false);
                  router.push("/explorer");
                }}
                variant="primary"
                size="md"
                className="flex-1"
              >
                {locale === "fr" ? "QUITTER" : "EXIT"}
              </Button>
              <Button
                onClick={() => setExitModalOpen(false)}
                variant="outline-light"
                size="md"
                className="flex-1"
              >
                {locale === "fr" ? "CONTINUER" : "CONTINUE"}
              </Button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
