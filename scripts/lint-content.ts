import { story } from "../src/content/story";
import {
  findBrokenLinks,
  findDeadMemories,
  findOrphans,
  resolveEnding,
} from "../src/lib/engine";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

const broken = findBrokenLinks(story);
const orphans = findOrphans(story);
const deadMemories = findDeadMemories(story);

console.log(`Scenes: ${story.scenes.length}`);
console.log(`Memories: ${story.memories.length}`);
console.log(`Endings: ${story.endings.length}`);

if (broken.length) {
  console.error("Broken links:\n", broken.join("\n"));
  process.exit(1);
}

if (orphans.length) {
  console.warn("Orphan scenes (not referenced):", orphans.join(", "));
}

if (deadMemories.length) {
  console.error("Ungranted memories:\n", deadMemories.join("\n"));
  process.exit(1);
}

// Reachability smoke: simulate flag sets for each ending
const probes: { name: string; flags: string[] }[] = [
  {
    name: "collapse",
    flags: ["collapse_risk", "planted_vault_self"],
  },
  {
    name: "mirror",
    flags: ["mirror_ready", "kept_vault_self"],
  },
  {
    name: "true_name",
    flags: ["identity_named", "kept_choir_name"],
  },
  {
    name: "double_agent",
    flags: ["double_agent"],
  },
  {
    name: "kingmaker",
    flags: ["sold_alibi", "favor_rhee"],
  },
  {
    name: "ghost",
    flags: ["ghost_path", "burned_choir_name"],
  },
  {
    name: "quiet",
    flags: [],
  },
];

for (const probe of probes) {
  const ending = resolveEnding(story.endings, new Set(probe.flags));
  assert(!!ending, `No ending for probe ${probe.name}`);
  assert(
    ending!.id === probe.name,
    `Probe ${probe.name} resolved to ${ending!.id}`,
  );
  console.log(`✓ ending probe: ${probe.name}`);
}

// Ensure every scene with choices has at least one unconstrained path or conditional coverage
for (const scene of story.scenes) {
  if (scene.id === "finale.resolve") continue;
  if (scene.isEnding) continue;
  if (scene.autoNext || scene.casePrompt) continue;
  const choices = scene.choices ?? [];
  assert(choices.length > 0, `Scene ${scene.id} has no exits`);
}

console.log("Content lint passed.");
