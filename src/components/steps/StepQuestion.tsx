"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { GlassCard } from "../GlassCard";
import { NAME, NEAR_NO_MESSAGES } from "@/lib/constants";

const MAX_YES_SCALE = 1.9;
const BUTTON_W = 130;
const BUTTON_H = 56;

export function StepQuestion({ onYes }: { onYes: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [hint, setHint] = useState<string | null>(null);

  const yesScale = Math.min(1 + dodgeCount * 0.12, MAX_YES_SCALE);

  const escapeNo = () => {
    const container = containerRef.current;
    if (!container) return;
    const bounds = container.getBoundingClientRect();

    const maxX = Math.max(bounds.width - BUTTON_W, 0);
    const maxY = Math.max(bounds.height - BUTTON_H, 0);

    setNoPos({ x: Math.random() * maxX, y: Math.random() * maxY });
    setDodgeCount((c) => c + 1);
    setHint(
      NEAR_NO_MESSAGES[Math.floor(Math.random() * NEAR_NO_MESSAGES.length)]
    );
  };

  return (
    <GlassCard className="text-center">
      <p className="font-display text-3xl sm:text-4xl font-semibold leading-snug text-pearl">
        {NAME} ❤️, would you like to go out with me?
      </p>

      <div ref={containerRef} className="relative mt-10 h-56 w-full sm:h-48">
        {/* Buttons start centered in a flex row; NO leaves the flow the
            moment it first dodges, so growth/movement never fight the layout. */}
        <div className="flex h-full items-center justify-center gap-6">
          <motion.button
            type="button"
            onClick={onYes}
            animate={{ scale: yesScale }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative z-10 whitespace-nowrap rounded-full bg-gradient-to-r from-gold via-rose to-orchid px-7 py-3 font-semibold text-void shadow-glow"
          >
            YES 💖
          </motion.button>

          {!noPos && (
            <button
              type="button"
              onMouseEnter={escapeNo}
              onTouchStart={(e) => {
                e.preventDefault();
                escapeNo();
              }}
              onClick={(e) => {
                e.preventDefault();
                escapeNo();
              }}
              className="whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-7 py-3 font-semibold text-pearl/80"
            >
              NO 😅
            </button>
          )}
        </div>

        {noPos && (
          <motion.button
            type="button"
            onMouseEnter={escapeNo}
            onTouchStart={(e) => {
              e.preventDefault();
              escapeNo();
            }}
            onClick={(e) => {
              e.preventDefault();
              escapeNo();
            }}
            initial={false}
            animate={{ left: noPos.x, top: noPos.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ position: "absolute" }}
            className="whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-7 py-3 font-semibold text-pearl/80"
          >
            NO 😅
          </motion.button>
        )}
      </div>

      <div className="mt-4 h-6">
        {hint && (
          <motion.p
            key={hint}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm italic text-blush"
          >
            {hint}
          </motion.p>
        )}
      </div>
    </GlassCard>
  );
}
