"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FloatingHearts } from "./FloatingHearts";
import { LoadingScreen } from "./LoadingScreen";
import { MusicToggle } from "./MusicToggle";
import { ProgressDots } from "./ProgressDots";
import { StepWelcome } from "./steps/StepWelcome";
import { StepMessage } from "./steps/StepMessage";
import { StepGallery } from "./steps/StepGallery";
import { StepQuestion } from "./steps/StepQuestion";
import { StepSuccess } from "./steps/StepSuccess";
import { useBackgroundAudio } from "@/hooks/useBackgroundAudio";

const TOTAL_STEPS = 5;

export function Experience() {
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(0);
  const { muted, toggleMute } = useBackgroundAudio("/audio/romantic-song.mp3");

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timeout);
  }, []);

  const next = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));

  return (
    <main className="relative min-h-dvh w-full bg-romantic-gradient">
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      {!loading && (
        <>
          <FloatingHearts />
          <MusicToggle muted={muted} onToggle={toggleMute} />
          {step < TOTAL_STEPS - 1 && (
            <ProgressDots total={TOTAL_STEPS - 1} current={step} />
          )}

          <div className="relative z-10 flex min-h-dvh w-full items-center justify-center px-4 py-16 sm:py-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                {step === 0 && <StepWelcome onNext={next} />}
                {step === 1 && <StepMessage onNext={next} />}
                {step === 2 && <StepGallery onNext={next} />}
                {step === 3 && <StepQuestion onYes={next} />}
                {step === 4 && <StepSuccess />}
              </motion.div>
            </AnimatePresence>
          </div>
        </>
      )}
    </main>
  );
}
