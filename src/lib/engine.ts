import type { Choice, EndingDef, Scene, StoryManifest } from "@/types/story";

export function hasFlags(flags: Set<string>, required?: string[]): boolean {
  if (!required || required.length === 0) return true;
  return required.every((f) => flags.has(f));
}

export function lacksFlags(flags: Set<string>, forbidden?: string[]): boolean {
  if (!forbidden || forbidden.length === 0) return true;
  return forbidden.every((f) => !flags.has(f));
}

export function choiceAvailable(choice: Choice, flags: Set<string>): boolean {
  return hasFlags(flags, choice.requires) && lacksFlags(flags, choice.forbids);
}

export function getAvailableChoices(
  scene: Scene,
  flags: Set<string>,
): Choice[] {
  return (scene.choices ?? []).filter((c) => choiceAvailable(c, flags));
}

export function applyChoiceEffects(
  flags: Set<string>,
  choice: Choice,
): Set<string> {
  const next = new Set(flags);
  for (const f of choice.clearFlags ?? []) next.delete(f);
  for (const f of choice.setFlags ?? []) next.add(f);
  return next;
}

export function resolveEnding(
  endings: EndingDef[],
  flags: Set<string>,
): EndingDef | null {
  const matches = endings
    .filter((e) => {
      if (!lacksFlags(flags, e.forbids)) return false;
      if (e.requiresAll && !hasFlags(flags, e.requiresAll)) return false;
      if (e.requiresAny && e.requiresAny.length > 0) {
        const anyOk = e.requiresAny.some((group) => hasFlags(flags, group));
        if (!anyOk) return false;
      }
      return true;
    })
    .sort((a, b) => b.priority - a.priority);

  return matches[0] ?? null;
}

export function indexScenes(story: StoryManifest): Map<string, Scene> {
  return new Map(story.scenes.map((s) => [s.id, s]));
}

export function findOrphans(story: StoryManifest): string[] {
  const referenced = new Set<string>([story.startScene]);
  for (const scene of story.scenes) {
    if (scene.autoNext) referenced.add(scene.autoNext);
    for (const c of scene.choices ?? []) referenced.add(c.next);
  }
  for (const e of story.endings) referenced.add(e.sceneId);

  return story.scenes
    .map((s) => s.id)
    .filter((id) => !referenced.has(id) && !id.startsWith("ending."));
}

export function findBrokenLinks(story: StoryManifest): string[] {
  const ids = new Set(story.scenes.map((s) => s.id));
  const broken: string[] = [];

  if (!ids.has(story.startScene)) {
    broken.push(`startScene missing: ${story.startScene}`);
  }

  for (const scene of story.scenes) {
    if (scene.autoNext && !ids.has(scene.autoNext)) {
      broken.push(`${scene.id} autoNext -> ${scene.autoNext}`);
    }
    for (const c of scene.choices ?? []) {
      if (!ids.has(c.next)) {
        broken.push(`${scene.id} choice ${c.id} -> ${c.next}`);
      }
    }
  }

  for (const e of story.endings) {
    if (!ids.has(e.sceneId)) {
      broken.push(`ending ${e.id} scene -> ${e.sceneId}`);
    }
  }

  return broken;
}

export function findDeadMemories(story: StoryManifest): string[] {
  const granted = new Set<string>();
  for (const scene of story.scenes) {
    for (const c of scene.choices ?? []) {
      if (c.grantMemory) granted.add(c.grantMemory);
    }
    if (scene.casePrompt) granted.add(scene.casePrompt.memoryId);
  }
  return story.memories.map((m) => m.id).filter((id) => !granted.has(id));
}
