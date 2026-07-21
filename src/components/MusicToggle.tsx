"use client";

import { motion } from "framer-motion";

export function MusicToggle({
  muted,
  onToggle,
}: {
  muted: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileTap={{ scale: 0.9 }}
      aria-label={muted ? "Unmute background music" : "Mute background music"}
      className="glass fixed top-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full text-lg shadow-glass"
    >
      <span aria-hidden>{muted ? "🔇" : "🎵"}</span>
    </motion.button>
  );
}
