export type MemoryRisk = "low" | "medium" | "high";
export type MemoryTone =
  | "bitter"
  | "tender"
  | "violent"
  | "hollow"
  | "electric"
  | "guilty";

export type MemoryAction = "keep" | "sell" | "burn" | "plant";

export interface DialogueLine {
  speaker?: string;
  text: string;
}

export interface Choice {
  id: string;
  text: string;
  next: string;
  requires?: string[];
  forbids?: string[];
  setFlags?: string[];
  clearFlags?: string[];
  grantMemory?: string;
  /** Open Memory Case before continuing to next */
  openCase?: boolean;
}

export interface Scene {
  id: string;
  chapter: string;
  title?: string;
  background?: string;
  lines: DialogueLine[];
  choices?: Choice[];
  autoNext?: string;
  isEnding?: boolean;
  endingId?: string;
  /** Prompt the player to act on a newly granted memory */
  casePrompt?: {
    memoryId: string;
    hint: string;
  };
}

export interface MemoryFragment {
  id: string;
  title: string;
  who: string;
  when: string;
  tone: MemoryTone;
  risk: MemoryRisk;
  description: string;
  echo: string;
  /** Flags set when each action is taken */
  actions: Record<MemoryAction, string[]>;
}

export interface EndingDef {
  id: string;
  title: string;
  summary: string;
  requiresAny?: string[][];
  requiresAll?: string[];
  forbids?: string[];
  priority: number;
  sceneId: string;
}

export interface StoryManifest {
  title: string;
  startScene: string;
  memories: MemoryFragment[];
  endings: EndingDef[];
  scenes: Scene[];
}
