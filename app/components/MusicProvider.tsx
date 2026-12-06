"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";
import { MusicIcon, PauseIcon } from "./Icons";

const MUSIC_SRC = "/music/SaiBaththa.mp3";

type MusicContextValue = {
  isPlaying: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

/**
 * Module-level singleton so the session always holds exactly one Audio
 * element — navigating between routes never creates or duplicates playback.
 */
let audioSingleton: HTMLAudioElement | null = null;

function getAudio(): HTMLAudioElement {
  if (!audioSingleton) {
    const audio = new Audio();
    audioSingleton = audio;
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.5;
    audio.src = MUSIC_SRC;
  }
  return audioSingleton;
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const play = useCallback(() => {
    const audio = getAudio();
    const promise = audio.play();
    if (promise) {
      promise.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, []);

  const pause = useCallback(() => {
    const audio = getAudio();
    audio.pause();
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    const audio = getAudio();
    if (!audio.paused && !audio.ended) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const promise = audio.play();
      if (promise) {
        promise.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }
  }, []);

  const value: MusicContextValue = { isPlaying, play, pause, toggle };

  return (
    <MusicContext.Provider value={value}>
      {children}
      <MusicToggle />
    </MusicContext.Provider>
  );
}

function MusicToggle() {
  const { isPlaying, toggle } = useMusic();

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
      title={isPlaying ? "Pause music" : "Play music"}
      className="fixed bottom-6 right-6 z-[70] flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 bg-forest text-cream shadow-lg transition-colors hover:border-gold-light"
    >
      {isPlaying ? (
        <PauseIcon className="h-5 w-5" />
      ) : (
        <MusicIcon className="h-5 w-5" />
      )}
    </motion.button>
  );
}

export function useMusic(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return ctx;
}
