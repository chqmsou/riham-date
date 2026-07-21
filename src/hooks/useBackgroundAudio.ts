"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Controls a single looping <audio> element for background music.
 * Autoplay-with-sound is blocked by browsers, so we start muted and
 * only unmute after the first user interaction (or explicit toggle).
 */
export function useBackgroundAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.35;
    audio.muted = true;
    audioRef.current = audio;

    audio
      .play()
      .then(() => setReady(true))
      .catch(() => setReady(true));

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
        if (!next) {
          audioRef.current.play().catch(() => {});
        }
      }
      return next;
    });
  }, []);

  return { muted, toggleMute, ready };
}
