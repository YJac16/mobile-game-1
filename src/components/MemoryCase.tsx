"use client";

import { motion, useReducedMotion } from "framer-motion";
import { story } from "@/content/story";
import type { MemoryAction } from "@/types/story";
import { useGameStore } from "@/store/game";

const ACTIONS: { id: MemoryAction; label: string; blurb: string }[] = [
  { id: "keep", label: "Keep", blurb: "Shift who you are" },
  { id: "sell", label: "Sell", blurb: "Cash or favor" },
  { id: "burn", label: "Burn", blurb: "Erase the trail" },
  { id: "plant", label: "Plant", blurb: "Inject into another" },
];

export function MemoryCase() {
  const reduce = useReducedMotion();
  const memories = useGameStore((s) => s.memories);
  const memoryStates = useGameStore((s) => s.memoryStates);
  const caseFocus = useGameStore((s) => s.caseFocus);
  const caseRequiredId = useGameStore((s) => s.caseRequiredId);
  const pendingNext = useGameStore((s) => s.pendingNext);
  const actOnMemory = useGameStore((s) => s.actOnMemory);
  const closeCase = useGameStore((s) => s.closeCase);
  const setFocus = (id: string) =>
    useGameStore.setState({ caseFocus: id });

  const fragments = story.memories.filter((m) => memories.includes(m.id));
  const focusId = caseFocus ?? fragments[0]?.id;
  const focus = fragments.find((m) => m.id === focusId) ?? fragments[0];
  const state = focus ? memoryStates[focus.id] : undefined;
  const acted = state && state !== "held";
  const requiredHeld =
    !!pendingNext &&
    !!caseRequiredId &&
    memoryStates[caseRequiredId] === "held";

  return (
    <div className="relative flex h-full flex-col bg-asphalt">
      <div className="pointer-events-none absolute inset-0 bg-case" aria-hidden />
      <header className="relative z-10 px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <p className="text-[10px] uppercase tracking-[0.3em] text-amber-glow/80">
          Memory Case
        </p>
        <h2 className="font-display text-3xl text-fog">Residue</h2>
        <p className="mt-1 font-body text-sm text-fog/60">
          Keep, sell, burn, or plant. Each choice closes a door and opens another.
        </p>
      </header>

      <div className="relative z-10 flex gap-2 overflow-x-auto px-4 py-3">
        {fragments.map((m) => {
          const st = memoryStates[m.id];
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setFocus(m.id)}
              className={`shrink-0 rounded-sm border px-3 py-2 text-left transition ${
                focus?.id === m.id
                  ? "border-amber-glow bg-amber-glow/10 text-fog"
                  : "border-fog/20 text-fog/70"
              }`}
            >
              <span className="block font-display text-sm">{m.title}</span>
              <span className="text-[10px] uppercase tracking-wider text-fog/40">
                {st === "held" || !st ? "held" : st}
              </span>
            </button>
          );
        })}
      </div>

      {focus ? (
        <motion.div
          key={focus.id}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 mx-4 flex-1 overflow-y-auto rounded-sm border border-fog/15 bg-ink/80 p-4"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] text-amber-glow">
            {focus.tone} · {focus.risk} risk
          </p>
          <h3 className="mt-1 font-display text-2xl text-fog">{focus.title}</h3>
          <p className="mt-2 text-xs text-fog/50">
            {focus.who} · {focus.when}
          </p>
          <p className="mt-3 font-body text-sm leading-relaxed text-fog/85">
            {focus.description}
          </p>
          <p className="mt-3 border-l-2 border-amber-glow/40 pl-3 font-body text-sm italic text-fog/60">
            {focus.echo}
          </p>

          {!acted ? (
            <div className="mt-5 grid grid-cols-2 gap-2">
              {ACTIONS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className="choice-btn !py-3"
                  onClick={() => actOnMemory(focus.id, a.id)}
                >
                  <span className="block font-display text-base">{a.label}</span>
                  <span className="text-[10px] text-fog/50">{a.blurb}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-5 text-sm text-amber-glow">
              Filed as <span className="uppercase">{state}</span>.
            </p>
          )}
        </motion.div>
      ) : (
        <p className="px-4 text-fog/50">The Case is empty.</p>
      )}

      <div className="relative z-10 px-4 py-[max(1rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          className="btn-primary w-full"
          disabled={requiredHeld}
          onClick={closeCase}
        >
          {pendingNext
            ? requiredHeld
              ? "Choose an action first"
              : "Continue the job"
            : "Close Case"}
        </button>
      </div>
    </div>
  );
}
