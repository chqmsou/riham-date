"use client";

import { motion } from "framer-motion";
import { GlassCard } from "../GlassCard";
import { useTypewriter } from "@/hooks/useTypewriter";
import { LOVE_MESSAGE, NAME } from "@/lib/constants";

export function StepMessage({ onNext }: { onNext: () => void }) {
  const { displayed, done } = useTypewriter(LOVE_MESSAGE, 18, 400);

  return (
    <GlassCard>
      <p className="font-display text-2xl text-gold">Dear {NAME},</p>

      <p className="mt-4 min-h-[220px] text-lg leading-relaxed text-pearl/90 sm:min-h-[180px]">
        {displayed}
        <motion.span
          aria-hidden
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-rose align-middle"
          style={{ display: done ? "none" : "inline-block" }}
        />
      </p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: done ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="mt-8 flex justify-end"
      >
        <button
          onClick={onNext}
          disabled={!done}
          className="rounded-full bg-gradient-to-r from-gold via-rose to-orchid px-8 py-3 font-semibold text-void shadow-glow disabled:pointer-events-none"
        >
          Keep going
        </button>
      </motion.div>
    </GlassCard>
  );
}
