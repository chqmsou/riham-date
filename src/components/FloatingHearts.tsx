"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

type Heart = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
};

export function FloatingHearts({ count = 22 }: { count?: number }) {
  const hearts = useMemo<Heart[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 10 + Math.random() * 22,
      duration: 10 + Math.random() * 12,
      delay: Math.random() * 10,
      opacity: 0.15 + Math.random() * 0.45,
    }));
  }, [count]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{ y: "-15vh", opacity: [0, heart.opacity, heart.opacity, 0] }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            position: "absolute",
            filter: "drop-shadow(0 0 8px rgba(232,87,138,0.55))",
          }}
        >
          ❤
        </motion.span>
      ))}
    </div>
  );
}
