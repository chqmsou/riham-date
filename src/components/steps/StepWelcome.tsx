"use client";

import { motion } from "framer-motion";
import { GlassCard } from "../GlassCard";
import { HeartbeatSignature } from "../HeartbeatSignature";
import { NAME } from "@/lib/constants";

export function StepWelcome({ onNext }: { onNext: () => void }) {
  return (
    <GlassCard className="text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: "backOut" }}
        className="flex justify-center"
      >
        <HeartbeatSignature size={110} />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-4 font-display text-5xl sm:text-6xl font-semibold text-gradient-romantic"
      >
        Hey {NAME} ❤️
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.6 }}
        className="mx-auto mt-5 max-w-sm text-balance text-base sm:text-lg leading-relaxed text-pearl/80"
      >
        I made you a little something. It won&apos;t take long, but I hope
        it makes you smile at least once.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={onNext}
        className="mt-8 rounded-full bg-gradient-to-r from-gold via-rose to-orchid px-8 py-3 font-semibold text-void shadow-glow transition-shadow hover:shadow-[0_0_55px_rgba(232,87,138,0.5)]"
      >
        Continue
      </motion.button>
    </GlassCard>
  );
}
