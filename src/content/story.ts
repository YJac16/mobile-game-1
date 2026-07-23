import type { StoryManifest } from "@/types/story";
import { memories } from "@/content/memories";
import { endings } from "@/content/endings";
import { prologueScenes } from "@/content/chapters/prologue";
import { chapter1Scenes } from "@/content/chapters/chapter1";
import { chapter2Scenes } from "@/content/chapters/chapter2";
import { chapter3Scenes } from "@/content/chapters/chapter3";
import { endingScenes, finaleScenes } from "@/content/chapters/finale";

export const story: StoryManifest = {
  title: "ASH ARCHIVE",
  startScene: "prologue.intro",
  memories,
  endings,
  scenes: [
    ...prologueScenes,
    ...chapter1Scenes,
    ...chapter2Scenes,
    ...chapter3Scenes,
    ...finaleScenes,
    ...endingScenes,
  ],
};
