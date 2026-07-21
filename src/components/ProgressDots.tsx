"use client";

export function ProgressDots({
  total,
  current,
}: {
  total: number;
  current: number;
}) {
  return (
    <div
      className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 gap-2"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current + 1}
    >
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 rounded-full transition-all duration-500 ${
            i === current
              ? "w-7 bg-gradient-to-r from-gold via-rose to-orchid"
              : i < current
              ? "w-2.5 bg-rose/50"
              : "w-2.5 bg-white/20"
          }`}
        />
      ))}
    </div>
  );
}
