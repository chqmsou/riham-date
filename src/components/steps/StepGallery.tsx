"use client";

import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { useState } from "react";
import { GlassCard } from "../GlassCard";
import { GALLERY } from "@/lib/constants";

export function StepGallery({ onNext }: { onNext: () => void }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const go = (dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + GALLERY.length) % GALLERY.length);
  };

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  const moment = GALLERY[index];

  return (
    <GlassCard className="text-center">
      <p className="font-display text-2xl text-gold">A Few Moments</p>
      <p className="mt-1 text-sm text-pearl/60">Swipe or tap through them</p>

      <div className="relative mt-6 h-72 w-full overflow-hidden rounded-3xl">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={moment.id}
            custom={direction}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={handleDragEnd}
            initial={{ x: direction >= 0 ? 120 : -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction >= 0 ? -120 : 120, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 flex cursor-grab flex-col items-center justify-center gap-3 rounded-3xl bg-gradient-to-br ${moment.gradient} p-6 active:cursor-grabbing`}
          >
            <span className="text-5xl">{moment.emoji}</span>
            <p className="font-display text-2xl font-semibold text-white drop-shadow">
              {moment.title}
            </p>
            <p className="max-w-xs text-sm text-white/85">{moment.caption}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          aria-label="Previous moment"
          onClick={() => go(-1)}
          className="glass flex h-10 w-10 items-center justify-center rounded-full text-lg"
        >
          ‹
        </button>
        <div className="flex gap-1.5">
          {GALLERY.map((m, i) => (
            <span
              key={m.id}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                i === index ? "w-5 bg-rose" : "bg-white/25"
              }`}
            />
          ))}
        </div>
        <button
          aria-label="Next moment"
          onClick={() => go(1)}
          className="glass flex h-10 w-10 items-center justify-center rounded-full text-lg"
        >
          ›
        </button>
      </div>

      <button
        onClick={onNext}
        className="mt-8 rounded-full bg-gradient-to-r from-gold via-rose to-orchid px-8 py-3 font-semibold text-void shadow-glow"
      >
        One More Thing
      </button>
    </GlassCard>
  );
}
