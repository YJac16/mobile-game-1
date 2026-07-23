import type { Scene } from "@/types/story";

export const prologueScenes: Scene[] = [
  {
    id: "prologue.intro",
    chapter: "Prologue",
    title: "Glass & Bone",
    background: "alley",
    lines: [
      {
        text: "Rain needles the alley behind Glass & Bone. Neon bleeds pink into black water.",
      },
      {
        speaker: "You",
        text: "Another night. Another skull with a door in it.",
      },
      {
        speaker: "Vera",
        text: "You're late, Ash. The city doesn't tip for punctual thieves — but I do.",
      },
    ],
    choices: [
      {
        id: "p_greet",
        text: "Keep it professional.",
        next: "prologue.brief",
        setFlags: ["tone_pro"],
      },
      {
        id: "p_flirt",
        text: "Tell her the rain's better company.",
        next: "prologue.brief",
        setFlags: ["tone_wry", "trust_vera"],
      },
    ],
  },
  {
    id: "prologue.brief",
    chapter: "Prologue",
    background: "alley",
    lines: [
      {
        speaker: "Vera",
        text: "Training pull. Soft target. He thinks he's meeting a fence. You're the fence.",
      },
      {
        speaker: "Vera",
        text: "Extract the key-memory — the one that opens the Distillery's back stair. Don't keep souvenirs. Don't get clever.",
      },
      {
        text: "She presses a brass key into your glove. For a second her eyes go blank — then she smiles like nothing happened.",
      },
    ],
    choices: [
      {
        id: "p_take",
        text: "Pocket the key. Ask no questions.",
        next: "prologue.extract",
        grantMemory: "mem.rain_key",
        openCase: true,
        setFlags: ["prologue_started"],
      },
    ],
  },
  {
    id: "prologue.extract",
    chapter: "Prologue",
    background: "alley",
    lines: [
      {
        text: "The mark staggers out, whistling. You touch his temple with two fingers and a lie.",
      },
      {
        speaker: "Mark",
        text: "I— the stair— I was going to—",
      },
      {
        text: "The memory comes loose like a tooth. Warm. Metallic. Yours for a breath.",
      },
      {
        speaker: "Vera",
        text: "Good. First job sticks to the ribs. What you do with residue is what makes a thief… or a problem.",
      },
    ],
    choices: [
      {
        id: "p_done",
        text: "Follow Vera into the rain.",
        next: "ch1.arrive",
        setFlags: ["prologue_done"],
      },
    ],
  },
];
