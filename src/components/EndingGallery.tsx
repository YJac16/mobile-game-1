"use client";

import { story } from "@/content/story";
import { useGameStore } from "@/store/game";

export function EndingGallery() {
  const unlocked = useGameStore((s) => s.endingsUnlocked);
  const setScreen = useGameStore((s) => s.setScreen);

  return (
    <div className="flex h-full flex-col bg-asphalt px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))]">
      <p className="text-[10px] uppercase tracking-[0.3em] text-amber-glow/80">
        Collected weather
      </p>
      <h2 className="font-display text-3xl text-fog">Endings</h2>
      <ul className="mt-4 flex-1 space-y-3 overflow-y-auto">
        {story.endings.map((e) => {
          const open = unlocked.includes(e.id);
          return (
            <li
              key={e.id}
              className="border border-fog/15 bg-ink/60 p-3"
            >
              <p className="font-display text-lg text-fog">
                {open ? e.title : "••••••"}
              </p>
              <p className="mt-1 font-body text-sm text-fog/60">
                {open ? e.summary : "Still sealed in the Case."}
              </p>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        className="btn-primary mt-4"
        onClick={() => setScreen("splash")}
      >
        Back
      </button>
    </div>
  );
}
