import type { Scene } from "@/types/story";

export const chapter2Scenes: Scene[] = [
  {
    id: "ch2.arrive",
    chapter: "Chapter 2",
    title: "The Choir",
    background: "choir",
    lines: [
      {
        text: "The Choir rehearses in a drowned chapel under the tram line. Six faces. One breath. No names spoken aloud.",
      },
      {
        speaker: "Lead",
        text: "We hired a thief to steal a thief. Funny weather tonight.",
      },
      {
        text: "They do not look at Vera. They look at the empty space where your old name used to sit.",
      },
    ],
    choices: [
      {
        id: "c2_honest",
        text: "Admit you sold a name years ago.",
        next: "ch2.admit",
        setFlags: ["choir_honest"],
      },
      {
        id: "c2_deny",
        text: "Deny everything. Play the hired hand.",
        next: "ch2.deny",
        setFlags: ["choir_deny"],
      },
      {
        id: "c2_plant_card",
        text: "Slide Rhee's planted alibi into their hymn book.",
        next: "ch2.frame",
        requires: ["planted_alibi"],
        setFlags: ["choir_framed"],
      },
    ],
  },
  {
    id: "ch2.admit",
    chapter: "Chapter 2",
    background: "choir",
    lines: [
      {
        speaker: "You",
        text: "I sold a name. It wasn't mine to keep. It still isn't yours to sing.",
      },
      {
        speaker: "Lead",
        text: "Then take it back. Extract the harmony. Decide if you can bear the sound.",
      },
      {
        text: "Six throats open. Your abandoned syllables pour into your palms like hot wire.",
      },
    ],
    choices: [
      {
        id: "c2_take_name",
        text: "Pull your name from the chord.",
        next: "ch2.got_name",
        grantMemory: "mem.choir_name",
        openCase: true,
        setFlags: ["got_choir_name"],
      },
    ],
  },
  {
    id: "ch2.deny",
    chapter: "Chapter 2",
    background: "choir",
    lines: [
      {
        speaker: "You",
        text: "I'm furniture with gloves. Point me at the memory you want gone.",
      },
      {
        speaker: "Lead",
        text: "Liar. Beautiful liar. Still — the job is the job.",
      },
      {
        text: "They force the harmony into you anyway. Denial doesn't dull the voltage.",
      },
    ],
    choices: [
      {
        id: "c2_forced_name",
        text: "Endure the extraction.",
        next: "ch2.got_name",
        grantMemory: "mem.choir_name",
        openCase: true,
        setFlags: ["got_choir_name", "scar_mute"],
      },
    ],
  },
  {
    id: "ch2.frame",
    chapter: "Chapter 2",
    background: "choir",
    lines: [
      {
        text: "The hymn book accepts Rhee's amber night like a confession. The Choir's next song will accuse the wrong man.",
      },
      {
        speaker: "Lead",
        text: "Something sour in the verse. No matter. Take what you came for.",
      },
      {
        text: "Your name still arrives — now laced with someone else's crime.",
      },
    ],
    choices: [
      {
        id: "c2_frame_name",
        text: "Take the tainted harmony.",
        next: "ch2.got_name",
        grantMemory: "mem.choir_name",
        openCase: true,
        setFlags: ["got_choir_name", "frame_choir"],
      },
    ],
  },
  {
    id: "ch2.got_name",
    chapter: "Chapter 2",
    background: "choir",
    lines: [
      {
        speaker: "Vera",
        text: "Cute reunion. We're due at the Archive before the vault cycle resets.",
      },
      {
        text: "An echo path opens only if you kept the name — a side door in the chord.",
      },
    ],
    choices: [
      {
        id: "c2_echo_named",
        text: "Follow the side door your kept name reveals.",
        next: "ch2.echo",
        requires: ["kept_choir_name"],
        setFlags: ["echo_named"],
      },
      {
        id: "c2_echo_ghost",
        text: "Feel the silence where the name used to be — then leave.",
        next: "ch2.close",
        requires: ["burned_choir_name"],
        setFlags: ["echo_silence"],
      },
      {
        id: "c2_onward",
        text: "Leave with Vera. No detours.",
        next: "ch2.close",
        forbids: ["kept_choir_name", "burned_choir_name"],
      },
    ],
  },
  {
    id: "ch2.echo",
    chapter: "Chapter 2",
    background: "choir",
    lines: [
      {
        text: "Behind the altar, a locker holds a photograph of you smiling at someone whose face has been sanded off.",
      },
      {
        speaker: "You",
        text: "I kept the sound. The picture kept the wound.",
      },
      {
        text: "You pocket neither. You pocket the certainty that the Archive shelves more of you.",
      },
    ],
    choices: [
      {
        id: "c2_echo_done",
        text: "Return to Vera.",
        next: "ch2.close",
        setFlags: ["saw_sanded_face"],
      },
    ],
  },
  {
    id: "ch2.close",
    chapter: "Chapter 2",
    background: "street",
    lines: [
      {
        speaker: "Vera",
        text: "Last stop. The city's memory vault. If you hesitate in there, it files you.",
      },
    ],
    choices: [
      {
        id: "c2_to_ch3",
        text: "Enter the Archive.",
        next: "ch3.arrive",
        setFlags: ["ch2_done"],
      },
    ],
  },
];
