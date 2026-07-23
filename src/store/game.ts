"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MemoryAction } from "@/types/story";
import { story } from "@/content/story";
import {
  applyChoiceEffects,
  getAvailableChoices,
  indexScenes,
  resolveEnding,
} from "@/lib/engine";

const scenes = indexScenes(story);

export type Screen =
  | "splash"
  | "play"
  | "case"
  | "ending"
  | "gallery"
  | "inspector";

interface GameState {
  screen: Screen;
  sceneId: string;
  lineIndex: number;
  flags: string[];
  memories: string[];
  memoryStates: Record<string, MemoryAction | "held">;
  endingsUnlocked: string[];
  soundMuted: boolean;
  pendingNext: string | null;
  caseFocus: string | null;
  caseRequiredId: string | null;

  startNewGame: () => void;
  continueGame: () => void;
  advanceLine: () => void;
  choose: (choiceId: string) => void;
  openCase: (focus?: string | null, pendingNext?: string | null) => void;
  closeCase: () => void;
  actOnMemory: (memoryId: string, action: MemoryAction) => void;
  setScreen: (screen: Screen) => void;
  toggleMute: () => void;
  resetAll: () => void;
  hasSave: () => boolean;
}

const initialRun = {
  screen: "splash" as Screen,
  sceneId: story.startScene,
  lineIndex: 0,
  flags: [] as string[],
  memories: [] as string[],
  memoryStates: {} as Record<string, MemoryAction | "held">,
  pendingNext: null as string | null,
  caseFocus: null as string | null,
  caseRequiredId: null as string | null,
};

function goToScene(
  set: (partial: Partial<GameState>) => void,
  get: () => GameState,
  sceneId: string,
) {
  const scene = scenes.get(sceneId);
  if (!scene) return;

  if (scene.isEnding && scene.endingId) {
    const unlocked = new Set(get().endingsUnlocked);
    unlocked.add(scene.endingId);
    set({
      sceneId,
      lineIndex: 0,
      screen: "ending",
      endingsUnlocked: Array.from(unlocked),
      pendingNext: null,
      caseFocus: null,
      caseRequiredId: null,
    });
    return;
  }

  set({
    sceneId,
    lineIndex: 0,
    screen: "play",
    pendingNext: null,
    caseFocus: null,
    caseRequiredId: null,
  });
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialRun,
      endingsUnlocked: [],
      soundMuted: true,

      hasSave: () => {
        const s = get();
        return s.sceneId !== story.startScene || s.flags.length > 0 || s.lineIndex > 0;
      },

      startNewGame: () => {
        set({
          ...initialRun,
          endingsUnlocked: get().endingsUnlocked,
          soundMuted: get().soundMuted,
          screen: "play",
        });
      },

      continueGame: () => {
        const scene = scenes.get(get().sceneId);
        set({
          screen: scene?.isEnding ? "ending" : "play",
        });
      },

      advanceLine: () => {
        const { sceneId, lineIndex } = get();
        const scene = scenes.get(sceneId);
        if (!scene) return;

        if (lineIndex < scene.lines.length - 1) {
          set({ lineIndex: lineIndex + 1 });
          return;
        }

        if (scene.casePrompt) {
          const memId = scene.casePrompt.memoryId;
          const memories = new Set(get().memories);
          memories.add(memId);
          const memoryStates = { ...get().memoryStates };
          if (!memoryStates[memId]) memoryStates[memId] = "held";
          set({
            memories: Array.from(memories),
            memoryStates,
            screen: "case",
            caseFocus: memId,
            caseRequiredId: memId,
            pendingNext: scene.autoNext ?? null,
          });
          return;
        }

        if (scene.autoNext) {
          goToScene(set, get, scene.autoNext);
          return;
        }

        // At finale resolver scene — jump to resolved ending
        if (sceneId === "finale.resolve") {
          const flagSet = new Set(get().flags);
          const ending = resolveEnding(story.endings, flagSet);
          const target = ending?.sceneId ?? "ending.quiet";
          goToScene(set, get, target);
        }
      },

      choose: (choiceId: string) => {
        const { sceneId, flags } = get();
        const scene = scenes.get(sceneId);
        if (!scene) return;
        const flagSet = new Set(flags);
        const choice = getAvailableChoices(scene, flagSet).find(
          (c) => c.id === choiceId,
        );
        if (!choice) return;

        const nextFlags = applyChoiceEffects(flagSet, choice);
        const memories = new Set(get().memories);
        const memoryStates = { ...get().memoryStates };

        if (choice.grantMemory) {
          memories.add(choice.grantMemory);
          if (!memoryStates[choice.grantMemory]) {
            memoryStates[choice.grantMemory] = "held";
          }
        }

        set({
          flags: Array.from(nextFlags),
          memories: Array.from(memories),
          memoryStates,
        });

        if (choice.openCase) {
          set({
            screen: "case",
            caseFocus: choice.grantMemory ?? get().caseFocus,
            caseRequiredId: choice.grantMemory ?? null,
            pendingNext: choice.next,
          });
          return;
        }

        goToScene(set, get, choice.next);
      },

      openCase: (focus = null, pendingNext = null) => {
        set({
          screen: "case",
          caseFocus: focus,
          caseRequiredId: null,
          pendingNext,
        });
      },

      closeCase: () => {
        const { pendingNext, caseRequiredId, memoryStates } = get();
        if (
          pendingNext &&
          caseRequiredId &&
          memoryStates[caseRequiredId] === "held"
        ) {
          return;
        }
        if (pendingNext) {
          goToScene(set, get, pendingNext);
          return;
        }
        set({ screen: "play", caseFocus: null, caseRequiredId: null });
      },

      actOnMemory: (memoryId: string, action: MemoryAction) => {
        const mem = story.memories.find((m) => m.id === memoryId);
        if (!mem) return;
        const state = get().memoryStates[memoryId];
        if (state && state !== "held") return;

        const flags = new Set(get().flags);
        for (const f of mem.actions[action]) flags.add(f);
        flags.add(`acted_${memoryId}`);

        const memoryStates = {
          ...get().memoryStates,
          [memoryId]: action,
        };

        set({
          flags: Array.from(flags),
          memoryStates,
        });
      },

      setScreen: (screen) => set({ screen }),
      toggleMute: () => set({ soundMuted: !get().soundMuted }),

      resetAll: () => {
        set({
          ...initialRun,
          endingsUnlocked: get().endingsUnlocked,
          soundMuted: get().soundMuted,
        });
      },
    }),
    {
      name: "ash-archive-save-v1",
      partialize: (s) => ({
        sceneId: s.sceneId,
        lineIndex: s.lineIndex,
        flags: s.flags,
        memories: s.memories,
        memoryStates: s.memoryStates,
        endingsUnlocked: s.endingsUnlocked,
        soundMuted: s.soundMuted,
        pendingNext: s.pendingNext,
        caseFocus: s.caseFocus,
        caseRequiredId: s.caseRequiredId,
        screen: s.screen === "splash" ? "splash" : s.screen,
      }),
    },
  ),
);

export function getScene(sceneId: string) {
  return scenes.get(sceneId);
}
