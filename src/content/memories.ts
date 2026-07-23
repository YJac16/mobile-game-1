import type { MemoryFragment } from "@/types/story";

export const memories: MemoryFragment[] = [
  {
    id: "mem.rain_key",
    title: "The Rain Key",
    who: "Unknown handler",
    when: "Prologue — alley behind Glass & Bone",
    tone: "hollow",
    risk: "low",
    description:
      "A contact presses a brass key into your palm, then forgets why they came. The key still remembers the door.",
    echo: "Somewhere a lock clicks in sympathy every time it rains.",
    actions: {
      keep: ["kept_rain_key", "identity_curious"],
      sell: ["sold_rain_key", "favor_fence"],
      burn: ["burned_rain_key", "scar_clean"],
      plant: ["planted_rain_key", "trust_vera"],
    },
  },
  {
    id: "mem.alibi_glass",
    title: "Alibi in Amber",
    who: "Councilor Rhee",
    when: "Chapter 1 — The Distillery",
    tone: "guilty",
    risk: "high",
    description:
      "Rhee's night at the Distillery, sealed in warm liquor light. He was never at the vote. He was never alone.",
    echo: "The glass sweats. A second glass sweats beside it.",
    actions: {
      keep: ["kept_alibi", "identity_archivist", "evidence_rhee"],
      sell: ["sold_alibi", "favor_rhee", "cash_heavy"],
      burn: ["burned_alibi", "scar_clean", "rhee_safe"],
      plant: ["planted_alibi", "frame_choir", "trust_broken"],
    },
  },
  {
    id: "mem.choir_name",
    title: "Your Name in Harmony",
    who: "The Choir",
    when: "Chapter 2 — The Choir",
    tone: "electric",
    risk: "high",
    description:
      "Six voices singing a name you sold years ago. The harmony knows the syllables better than you do.",
    echo: "Ash. Archive. Ash again — softer.",
    actions: {
      keep: ["kept_choir_name", "identity_named", "mirror_ready"],
      sell: ["sold_choir_name", "favor_syndicate"],
      burn: ["burned_choir_name", "scar_mute", "ghost_path"],
      plant: ["planted_choir_name", "double_agent", "trust_vera"],
    },
  },
  {
    id: "mem.vault_self",
    title: "The Shelf With Your Face",
    who: "You (archived)",
    when: "Chapter 3 — The Archive",
    tone: "tender",
    risk: "medium",
    description:
      "A drawer labeled with a birthday you do not claim. Inside: a laugh you forgot how to make.",
    echo: "The laugh fits like a coat left in the rain.",
    actions: {
      keep: ["kept_vault_self", "identity_whole", "mirror_ready"],
      sell: ["sold_vault_self", "favor_archive", "cash_heavy"],
      burn: ["burned_vault_self", "ghost_path", "scar_clean"],
      plant: ["planted_vault_self", "collapse_risk", "trust_broken"],
    },
  },
  {
    id: "mem.handler_lie",
    title: "Vera's Second Contract",
    who: "Vera Quill",
    when: "Finale approach",
    tone: "bitter",
    risk: "medium",
    description:
      "Your handler signed two contracts for the same night. One named you. One named your replacement.",
    echo: "Ink still wet on both. Rain on neither.",
    actions: {
      keep: ["kept_handler_lie", "evidence_vera", "identity_wary"],
      sell: ["sold_handler_lie", "favor_vera", "cash_heavy"],
      burn: ["burned_handler_lie", "scar_loyal", "trust_vera"],
      plant: ["planted_handler_lie", "double_agent", "vera_exposed"],
    },
  },
];
