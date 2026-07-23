"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SplashScreen } from "@/components/SplashScreen";
import { PlayScreen } from "@/components/PlayScreen";
import { MemoryCase } from "@/components/MemoryCase";
import { EndingGallery } from "@/components/EndingGallery";
import { DevInspector } from "@/components/DevInspector";
import { useGameStore } from "@/store/game";

function useHasHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useGameStore.persist.onFinishHydration(onStoreChange),
    () => useGameStore.persist.hasHydrated(),
    () => false,
  );
}

function AmbientRain() {
  const muted = useGameStore((s) => s.soundMuted);
  const toggleMute = useGameStore((s) => s.toggleMute);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodeRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    if (muted) {
      nodeRef.current?.stop();
      nodeRef.current = null;
      return;
    }

    let cancelled = false;
    const run = async () => {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = ctxRef.current ?? new AudioCtx();
      ctxRef.current = ctx;
      if (ctx.state === "suspended") await ctx.resume();

      const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.015;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 800;
      const gain = ctx.createGain();
      gain.gain.value = 0.35;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      if (cancelled) return;
      src.start();
      nodeRef.current = src;
    };
    void run();
    return () => {
      cancelled = true;
      nodeRef.current?.stop();
      nodeRef.current = null;
    };
  }, [muted]);

  return (
    <button
      type="button"
      className="icon-btn absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-30"
      onClick={toggleMute}
      aria-label={muted ? "Unmute rain" : "Mute rain"}
    >
      {muted ? "Sound" : "Mute"}
    </button>
  );
}

export function GameShell() {
  const screen = useGameStore((s) => s.screen);
  const reduce = useReducedMotion();
  const ready = useHasHydrated();

  if (!ready) {
    return (
      <div className="stage">
        <div className="phone-frame">
          <div className="flex h-full items-end bg-alley px-6 pb-10">
            <h1 className="font-display text-5xl text-fog">
              ASH
              <br />
              ARCHIVE
            </h1>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stage">
      <div className="phone-frame">
        {(screen === "splash" || screen === "play") && <AmbientRain />}
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            className="h-full"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            {screen === "splash" && <SplashScreen />}
            {(screen === "play" || screen === "ending") && <PlayScreen />}
            {screen === "case" && <MemoryCase />}
            {screen === "gallery" && <EndingGallery />}
            {screen === "inspector" && <DevInspector />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
