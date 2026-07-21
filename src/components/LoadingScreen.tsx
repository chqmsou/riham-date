"use client";

import { motion } from "framer-motion";
import { HeartbeatSignature } from "./HeartbeatSignature";

export function LoadingScreen() {
  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-romantic-gradient"
    >
      <HeartbeatSignature size={120} />
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-4 font-display text-xl tracking-wide text-pearl/80"
      >
        preparing something for you…
      </motion.p>
    </motion.div>
  );
}
