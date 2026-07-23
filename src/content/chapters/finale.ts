import type { Scene } from "@/types/story";

export const finaleScenes: Scene[] = [
  {
    id: "finale.approach",
    chapter: "Finale",
    title: "Sodium & Reckoning",
    background: "street",
    lines: [
      {
        text: "Rooftop above the tram yards. Vera lights the cigarette she never smoked in Chapter 1.",
      },
      {
        speaker: "Vera",
        text: "So. Who walked out of the vault with me?",
      },
    ],
    choices: [
      {
        id: "f_confront",
        text: "Confront her with the second contract.",
        next: "finale.confront",
        requires: ["got_handler_lie"],
        forbids: ["burned_handler_lie"],
        setFlags: ["confronted_vera"],
      },
      {
        id: "f_loyal",
        text: "Say nothing. Stay her thief.",
        next: "finale.loyal",
        setFlags: ["loyal_vera"],
      },
      {
        id: "f_walk",
        text: "Walk away without answering.",
        next: "finale.resolve",
        setFlags: ["walked_away"],
      },
    ],
  },
  {
    id: "finale.confront",
    chapter: "Finale",
    background: "street",
    lines: [
      {
        speaker: "You",
        text: "Two contracts. One replacement. Explain the weather, Vera.",
      },
      {
        speaker: "Vera",
        text: "Insurance. You're good. Good people get disappeared. I wanted a spare.",
      },
      {
        text: "Rain thickens. The city leans in to hear your verdict.",
      },
    ],
    choices: [
      {
        id: "f_expose",
        text: "Force the Case open — make her remember both contracts.",
        next: "finale.resolve",
        requires: ["planted_handler_lie"],
        setFlags: ["vera_exposed", "double_agent"],
      },
      {
        id: "f_keep_lie",
        text: "Keep the lie as leverage. Smile like a receipt.",
        next: "finale.resolve",
        requires: ["kept_handler_lie"],
        setFlags: ["leverage_vera"],
      },
      {
        id: "f_sell_peace",
        text: "Sell her the silence. Take the money.",
        next: "finale.resolve",
        requires: ["sold_handler_lie"],
        setFlags: ["paid_quiet"],
      },
      {
        id: "f_burn_trust",
        text: "You already burned it. Pretend this is loyalty.",
        next: "finale.resolve",
        requires: ["burned_handler_lie"],
        setFlags: ["scar_loyal"],
      },
      {
        id: "f_held_lie",
        text: "Leave the Case shut. Walk to judgment.",
        next: "finale.resolve",
        forbids: [
          "kept_handler_lie",
          "sold_handler_lie",
          "burned_handler_lie",
          "planted_handler_lie",
        ],
      },
    ],
  },
  {
    id: "finale.loyal",
    chapter: "Finale",
    background: "street",
    lines: [
      {
        speaker: "You",
        text: "Still your thief. Weather permitting.",
      },
      {
        speaker: "Vera",
        text: "Good. The city prefers simple stories.",
      },
      {
        text: "She does not know what your Case still holds. Or she does.",
      },
    ],
    choices: [
      {
        id: "f_loyal_end",
        text: "Let the night decide.",
        next: "finale.resolve",
      },
    ],
  },
  {
    id: "finale.resolve",
    chapter: "Finale",
    background: "rain",
    lines: [
      {
        text: "The Case clicks shut in your mind. Every keep, sell, burn, and plant settles into a single weather report.",
      },
      {
        text: "You step off the roof into whatever name the rain still uses for you.",
      },
    ],
    // Engine advances to resolved ending when lines complete
    autoNext: undefined,
    choices: [],
  },
];

export const endingScenes: Scene[] = [
  {
    id: "ending.collapse",
    chapter: "Ending",
    isEnding: true,
    endingId: "collapse",
    background: "rain",
    lines: [
      {
        text: "You planted your own face in the vault's hungry drawers. By dawn the city remembers every secret at once.",
      },
      {
        speaker: "City",
        text: "Thank you for the flood.",
      },
      {
        text: "ENDING — Collapse",
      },
    ],
    choices: [
      {
        id: "end_collapse_menu",
        text: "Return to title",
        next: "prologue.intro",
        setFlags: [],
      },
    ],
  },
  {
    id: "ending.mirror",
    chapter: "Ending",
    isEnding: true,
    endingId: "mirror",
    background: "archive",
    lines: [
      {
        text: "You kept the laugh. The Archive kept the copy. Two of you wave from opposite sides of the glass.",
      },
      {
        speaker: "Other You",
        text: "I'll take Tuesdays.",
      },
      {
        text: "ENDING — Mirror",
      },
    ],
    choices: [
      {
        id: "end_mirror_menu",
        text: "Return to title",
        next: "prologue.intro",
      },
    ],
  },
  {
    id: "ending.true_name",
    chapter: "Ending",
    isEnding: true,
    endingId: "true_name",
    background: "choir",
    lines: [
      {
        text: "The Choir's harmony sits in your throat like a key that finally fits. People say your name and mean you.",
      },
      {
        speaker: "You",
        text: "Ash was a job. This is a person.",
      },
      {
        text: "ENDING — True Name",
      },
    ],
    choices: [
      {
        id: "end_true_menu",
        text: "Return to title",
        next: "prologue.intro",
      },
    ],
  },
  {
    id: "ending.double_agent",
    chapter: "Ending",
    isEnding: true,
    endingId: "double_agent",
    background: "street",
    lines: [
      {
        text: "Both sides wire you payment for memories you salted with fiction. Sleep becomes a rumor.",
      },
      {
        speaker: "Vera",
        text: "You're expensive. Stay that way.",
      },
      {
        text: "ENDING — Double Agent",
      },
    ],
    choices: [
      {
        id: "end_double_menu",
        text: "Return to title",
        next: "prologue.intro",
      },
    ],
  },
  {
    id: "ending.kingmaker",
    chapter: "Ending",
    isEnding: true,
    endingId: "kingmaker",
    background: "distillery",
    lines: [
      {
        text: "Rhee's alibi buys a throne. Your cut buys silence, rye, and a coat that never quite dries.",
      },
      {
        speaker: "Rhee",
        text: "I forget who helped me. That's the point.",
      },
      {
        text: "ENDING — Kingmaker",
      },
    ],
    choices: [
      {
        id: "end_king_menu",
        text: "Return to title",
        next: "prologue.intro",
      },
    ],
  },
  {
    id: "ending.ghost",
    chapter: "Ending",
    isEnding: true,
    endingId: "ghost",
    background: "rain",
    lines: [
      {
        text: "You burned the name, the laugh, the leverage. Cameras slide off you like water. So do mirrors.",
      },
      {
        speaker: "You",
        text: "…",
      },
      {
        text: "ENDING — Ghost",
      },
    ],
    choices: [
      {
        id: "end_ghost_menu",
        text: "Return to title",
        next: "prologue.intro",
      },
    ],
  },
  {
    id: "ending.quiet",
    chapter: "Ending",
    isEnding: true,
    endingId: "quiet",
    background: "alley",
    lines: [
      {
        text: "No coronation. No erasure. Vera texts a new address. You go. The rain keeps its opinions to itself.",
      },
      {
        speaker: "Vera",
        text: "Same time tomorrow, Ash.",
      },
      {
        text: "ENDING — Quiet Exit",
      },
    ],
    choices: [
      {
        id: "end_quiet_menu",
        text: "Return to title",
        next: "prologue.intro",
      },
    ],
  },
];
