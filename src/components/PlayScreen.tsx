"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { story } from "@/content/story";
import { getAvailableChoices } from "@/lib/engine";
import { getScene, useGameStore } from "@/store/game";

export function PlayScreen() {
  const reduce = useReducedMotion();
  const sceneId = useGameStore((s) => s.sceneId);
  const lineIndex = useGameStore((s) => s.lineIndex);
  const flags = useGameStore((s) => s.flags);
  const advanceLine = useGameStore((s) => s.advanceLine);
  const choose = useGameStore((s) => s.choose);
  const openCase = useGameStore((s) => s.openCase);
  const setScreen = useGameStore((s) => s.setScreen);
  const memories = useGameStore((s) => s.memories);

  const scene = getScene(sceneId);
  if (!scene) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-fog">
        Scene missing: {sceneId}
      </div>
    );
  }

  const line = scene.lines[lineIndex];
  const atEnd = lineIndex >= scene.lines.length - 1;
  const flagSet = new Set(flags);
  const choices =
    atEnd && scene.id !== "finale.resolve"
      ? getAvailableChoices(scene, flagSet)
      : [];
  const showAdvance =
    !atEnd ||
    scene.id === "finale.resolve" ||
    (!!scene.autoNext && choices.length === 0) ||
    !!scene.casePrompt;

  const bgClass: Record<string, string> = {
    alley: "bg-alley",
    distillery: "bg-distillery",
    street: "bg-street",
    choir: "bg-choir",
    archive: "bg-archive",
    rain: "bg-rain",
  };
  const bg = bgClass[scene.background ?? "alley"] ?? "bg-alley";

  return (
    <div className="relative flex h-full flex-col">
      <div className={`pointer-events-none absolute inset-0 ${bg}`} aria-hidden />
      <div className="rain-layer opacity-60" aria-hidden />

      <header className="relative z-10 flex items-center justify-between px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-amber-glow/70">
            {scene.chapter}
          </p>
          {scene.title && (
            <p className="font-display text-lg text-fog">{scene.title}</p>
          )}
        </div>
        <div className="flex gap-2">
          {memories.length > 0 && (
            <button
              type="button"
              className="icon-btn"
              onClick={() => openCase()}
              aria-label="Open Memory Case"
            >
              Case
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            onClick={() => setScreen("splash")}
            aria-label="Title"
          >
            Menu
          </button>
        </div>
      </header>

      <button
        type="button"
        className="relative z-10 flex min-h-0 flex-1 flex-col justify-end px-4 pb-4 text-left"
        onClick={() => {
          if (!atEnd || scene.id === "finale.resolve" || scene.casePrompt || scene.autoNext) {
            if (choices.length === 0) advanceLine();
          }
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${sceneId}-${lineIndex}`}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="dialogue-panel w-full"
          >
            {line?.speaker && (
              <p className="mb-1 text-[11px] uppercase tracking-[0.22em] text-amber-glow">
                {line.speaker}
              </p>
            )}
            <p className="font-body text-[1.05rem] leading-relaxed text-fog">
              {line?.text}
            </p>
            {showAdvance && choices.length === 0 && (
              <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-fog/40">
                Tap to continue
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </button>

      {choices.length > 0 && (
        <div className="relative z-10 flex flex-col gap-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {choices.map((c, i) => (
            <motion.button
              key={c.id}
              type="button"
              className="choice-btn"
              initial={reduce ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => {
                if (c.next === "prologue.intro" && scene.isEnding) {
                  useGameStore.getState().resetAll();
                  useGameStore.getState().setScreen("splash");
                  return;
                }
                choose(c.id);
              }}
            >
              {c.text}
            </motion.button>
          ))}
        </div>
      )}

      {process.env.NODE_ENV === "development" && (
        <button
          type="button"
          className="absolute bottom-1 left-1 z-20 text-[9px] text-fog/30"
          onClick={() => setScreen("inspector")}
        >
          dbg · {flags.length}f · {story.memories.length}m
        </button>
      )}
    </div>
  );
}
