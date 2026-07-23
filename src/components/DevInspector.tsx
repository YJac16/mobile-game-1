"use client";

import { useGameStore } from "@/store/game";

export function DevInspector() {
  const flags = useGameStore((s) => s.flags);
  const memories = useGameStore((s) => s.memories);
  const memoryStates = useGameStore((s) => s.memoryStates);
  const sceneId = useGameStore((s) => s.sceneId);
  const setScreen = useGameStore((s) => s.setScreen);

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-black p-4 font-mono text-xs text-green-400">
      <button type="button" className="mb-3 text-left underline" onClick={() => setScreen("play")}>
        ← back
      </button>
      <p>scene: {sceneId}</p>
      <p className="mt-2">flags:</p>
      <pre>{JSON.stringify(flags, null, 2)}</pre>
      <p className="mt-2">memories:</p>
      <pre>{JSON.stringify({ memories, memoryStates }, null, 2)}</pre>
    </div>
  );
}
