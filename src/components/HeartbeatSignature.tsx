"use client";

import { motion } from "framer-motion";

/**
 * The signature visual motif of the experience: an ECG pulse line that
 * resolves into a heart outline, as if a heartbeat is drawing the shape
 * of love itself. Appears (at different scales) across every step.
 */
export function HeartbeatSignature({
  className = "",
  size = 160,
}: {
  className?: string;
  size?: number;
}) {
  const path =
    "M20 60 L45 60 L52 40 L60 80 L68 30 L76 60 L85 60 " +
    "C85 45 72 34 60 44 C48 34 35 45 35 60 " +
    "C35 78 55 92 60 96 C65 92 85 78 85 60";

  return (
    <div className={className} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} fill="none">
        <motion.path
          d={path}
          stroke="url(#heartbeatGradient)"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="heartbeatGradient" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stopColor="#f0c987" />
            <stop offset="50%" stopColor="#e8578a" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
