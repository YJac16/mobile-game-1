"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useGameStore } from "@/store/game";

export function SplashScreen() {
  const reduce = useReducedMotion();
  const startNewGame = useGameStore((s) => s.startNewGame);
  const continueGame = useGameStore((s) => s.continueGame);
  const setScreen = useGameStore((s) => s.setScreen);
  const endingsUnlocked = useGameStore((s) => s.endingsUnlocked);
  const sceneId = useGameStore((s) => s.sceneId);
  const flags = useGameStore((s) => s.flags);
  const hasSave = sceneId !== "prologue.intro" || flags.length > 0;

  return (
    <div className="relative flex h-full flex-col justify-end overflow-hidden px-6 pb-10 pt-16">
      <div className="pointer-events-none absolute inset-0 bg-alley" aria-hidden />
      <div className="rain-layer" aria-hidden />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <p className="mb-2 text-[11px] uppercase tracking-[0.35em] text-amber-glow/80">
          A memory heist
        </p>
        <h1 className="font-display text-5xl leading-[0.95] text-fog sm:text-6xl">
          ASH
          <br />
          ARCHIVE
        </h1>
        <p className="mt-4 max-w-[18rem] font-body text-sm leading-relaxed text-fog/70">
          Steal memories. Keep, sell, burn, or plant them. The city only ends
          the way your Case allows.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <button type="button" className="btn-primary" onClick={startNewGame}>
            New job
          </button>
          {hasSave && (
            <button type="button" className="btn-ghost" onClick={continueGame}>
              Continue
            </button>
          )}
          {endingsUnlocked.length > 0 && (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setScreen("gallery")}
            >
              Ending gallery ({endingsUnlocked.length})
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
