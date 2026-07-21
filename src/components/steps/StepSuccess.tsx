"use client";

import { motion } from "framer-motion";
import { GlassCard } from "../GlassCard";
import { ConfettiBurst } from "../ConfettiBurst";
import { HeartbeatSignature } from "../HeartbeatSignature";
import { NAME } from "@/lib/constants";

export function StepSuccess() {
  return (
    <>
      <ConfettiBurst />
      <SuccessHearts />

      <GlassCard className="text-center">
        <motion.div
          initial={{ scale: 0.5, rotate: -8, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 12 }}
          className="flex justify-center"
        >
          <HeartbeatSignature size={110} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-4 font-display text-3xl sm:text-4xl font-semibold leading-snug text-gradient-romantic"
        >
          {NAME} ❤️, you made me the happiest person in the world.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-5 text-base text-pearl/80"
        >
          Thank you for saying yes. I can&apos;t wait for everything that
          comes next, with you.
        </motion.p>
      </GlassCard>
    </>
  );
}

function SuccessHearts() {
  const hearts = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {hearts.map((i) => {
        const left = Math.random() * 100;
        const size = 12 + Math.random() * 26;
        const duration = 4 + Math.random() * 4;
        const delay = Math.random() * 2.5;

        return (
          <motion.span
            key={i}
            initial={{ y: "110vh", opacity: 0, rotate: 0 }}
            animate={{
              y: "-15vh",
              opacity: [0, 1, 1, 0],
              rotate: Math.random() > 0.5 ? 25 : -25,
            }}
            transition={{ duration, delay, ease: "easeOut" }}
            style={{
              left: `${left}%`,
              fontSize: `${size}px`,
              position: "absolute",
              filter: "drop-shadow(0 0 10px rgba(232,87,138,0.6))",
            }}
          >
            {Math.random() > 0.5 ? "❤️" : "💖"}
          </motion.span>
        );
      })}
    </div>
  );
}
