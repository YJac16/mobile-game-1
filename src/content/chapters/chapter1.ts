import type { Scene } from "@/types/story";

export const chapter1Scenes: Scene[] = [
  {
    id: "ch1.arrive",
    chapter: "Chapter 1",
    title: "The Distillery",
    background: "distillery",
    lines: [
      {
        text: "The Distillery smells like sugar, solvent, and old applause. Councilor Rhee's private booth glows amber behind smoked glass.",
      },
      {
        speaker: "Vera",
        text: "Client wants his alibi extracted clean — the night of the waterfront vote. Rhee keeps it warm behind the liquor.",
      },
      {
        speaker: "Vera",
        text: "You get in as staff. You get out before the choir downstairs finishes their set.",
      },
    ],
    choices: [
      {
        id: "c1_bar",
        text: "Take the bar route — smile, pour, listen.",
        next: "ch1.bar",
        setFlags: ["approach_bar"],
      },
      {
        id: "c1_stair",
        text: "Use the Rain Key's echo on the back stair.",
        next: "ch1.stair",
        requires: ["kept_rain_key"],
        setFlags: ["approach_stair"],
      },
      {
        id: "c1_stair_sold",
        text: "Bribe the stair guard with fence credit.",
        next: "ch1.stair",
        requires: ["favor_fence"],
        setFlags: ["approach_stair", "used_favor_fence"],
      },
      {
        id: "c1_force",
        text: "Force the service door. Loud. Fast.",
        next: "ch1.scar",
        setFlags: ["approach_force", "scar_noise"],
      },
    ],
  },
  {
    id: "ch1.bar",
    chapter: "Chapter 1",
    background: "distillery",
    lines: [
      {
        text: "You pour rye like you've always belonged here. Rhee's laugh is practiced. His hands are not.",
      },
      {
        speaker: "Rhee",
        text: "Another. And tell the band to keep it soft. Soft nights make honest mornings.",
      },
      {
        text: "When you lean in to take the empty glass, your knuckle brushes his temple. The alibi blooms.",
      },
    ],
    choices: [
      {
        id: "c1_bar_pull",
        text: "Pull the memory — clean and whole.",
        next: "ch1.got_alibi",
        grantMemory: "mem.alibi_glass",
        openCase: true,
        setFlags: ["got_alibi", "job_clean"],
      },
    ],
  },
  {
    id: "ch1.stair",
    chapter: "Chapter 1",
    background: "distillery",
    lines: [
      {
        text: "The back stair remembers the key even if the lock does not. You rise into Rhee's booth like a rumor.",
      },
      {
        speaker: "Rhee",
        text: "You're not the usual girl.",
      },
      {
        speaker: "You",
        text: "Usual girls don't ask about the waterfront.",
      },
      {
        text: "He reaches for a panic stud. Too slow. The amber night peels free.",
      },
    ],
    choices: [
      {
        id: "c1_stair_pull",
        text: "Take the alibi before he finishes screaming.",
        next: "ch1.got_alibi",
        grantMemory: "mem.alibi_glass",
        openCase: true,
        setFlags: ["got_alibi", "job_stealth"],
      },
    ],
  },
  {
    id: "ch1.scar",
    chapter: "Chapter 1",
    background: "distillery",
    lines: [
      {
        text: "The service door shrieks. Heads turn. You still reach Rhee — but the extraction tears.",
      },
      {
        speaker: "You",
        text: "Got it. Mostly.",
      },
      {
        text: "The alibi arrives cracked: enough to sell, enough to haunt.",
      },
    ],
    choices: [
      {
        id: "c1_scar_pull",
        text: "Bag the damaged memory anyway.",
        next: "ch1.got_alibi",
        grantMemory: "mem.alibi_glass",
        openCase: true,
        setFlags: ["got_alibi", "job_botched", "scar_noise"],
      },
    ],
  },
  {
    id: "ch1.got_alibi",
    chapter: "Chapter 1",
    background: "street",
    lines: [
      {
        text: "Outside, the rain applauds no one. Vera waits under a sodium lamp, cigarette unlit.",
      },
      {
        speaker: "Vera",
        text: "Client's courier will take delivery at dawn. Unless you've grown sentimental.",
      },
    ],
    choices: [
      {
        id: "c1_echo_keep",
        text: "Mention you kept something warm from Rhee's night.",
        next: "ch1.close",
        requires: ["kept_alibi"],
        setFlags: ["vera_knows_kept"],
      },
      {
        id: "c1_echo_burn",
        text: "Tell her the alibi is ash. Literally.",
        next: "ch1.close",
        requires: ["burned_alibi"],
        setFlags: ["vera_knows_burn"],
      },
      {
        id: "c1_echo_sell",
        text: "Say the courier can expect a clean package.",
        next: "ch1.close",
        requires: ["sold_alibi"],
        setFlags: ["vera_knows_sold"],
      },
      {
        id: "c1_echo_plant",
        text: "Smile. Don't mention where you planted it.",
        next: "ch1.close",
        requires: ["planted_alibi"],
        setFlags: ["vera_suspicious"],
      },
      {
        id: "c1_echo_held",
        text: "Stay quiet. Decision still cooling in the Case.",
        next: "ch1.close",
        forbids: [
          "kept_alibi",
          "sold_alibi",
          "burned_alibi",
          "planted_alibi",
        ],
        setFlags: ["vera_waits"],
      },
    ],
  },
  {
    id: "ch1.close",
    chapter: "Chapter 1",
    background: "street",
    lines: [
      {
        speaker: "Vera",
        text: "Next mark's different. They call themselves the Choir. They already know a version of you.",
      },
      {
        text: "Thunder walks the avenue like it owns the lease.",
      },
    ],
    choices: [
      {
        id: "c1_to_ch2",
        text: "Walk toward the harmony.",
        next: "ch2.arrive",
        setFlags: ["ch1_done"],
      },
    ],
  },
];
