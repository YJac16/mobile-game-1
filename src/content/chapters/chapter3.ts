import type { Scene } from "@/types/story";

export const chapter3Scenes: Scene[] = [
  {
    id: "ch3.arrive",
    chapter: "Chapter 3",
    title: "The Archive",
    background: "archive",
    lines: [
      {
        text: "The Archive is a library that breathes. Drawers sigh. Labels rewrite themselves when you blink.",
      },
      {
        speaker: "Vera",
        text: "Client wants a purge order executed: shelf 9-Ash. That's you. Was you. Might still be you.",
      },
      {
        speaker: "Vera",
        text: "Pull the self-file. Then we walk. No browsing.",
      },
    ],
    choices: [
      {
        id: "c3_direct",
        text: "Go straight to shelf 9-Ash.",
        next: "ch3.shelf",
        setFlags: ["archive_direct"],
      },
      {
        id: "c3_key",
        text: "Let the Rain Key hum toward a quieter corridor.",
        next: "ch3.side",
        requires: ["kept_rain_key"],
        setFlags: ["archive_side"],
      },
      {
        id: "c3_favor",
        text: "Flash Archive favor — walk like you belong.",
        next: "ch3.shelf",
        requires: ["favor_archive"],
        setFlags: ["archive_vip"],
      },
    ],
  },
  {
    id: "ch3.side",
    chapter: "Chapter 3",
    background: "archive",
    lines: [
      {
        text: "The quieter corridor holds Vera's second contract, ink still pretending to be dry.",
      },
      {
        speaker: "You",
        text: "Two jobs. Same night. One of them replaces me.",
      },
      {
        text: "The lie fits in your Case like a knife that knows your pocket.",
      },
    ],
    choices: [
      {
        id: "c3_take_lie",
        text: "Take Vera's lie into the Case.",
        next: "ch3.shelf",
        grantMemory: "mem.handler_lie",
        openCase: true,
        setFlags: ["got_handler_lie"],
      },
      {
        id: "c3_leave_lie",
        text: "Leave it. Some doors should stay shut.",
        next: "ch3.shelf",
        setFlags: ["ignored_handler_lie"],
      },
    ],
  },
  {
    id: "ch3.shelf",
    chapter: "Chapter 3",
    background: "archive",
    lines: [
      {
        text: "Shelf 9-Ash. A drawer with your face — or a face that used to borrow your bones.",
      },
      {
        text: "Inside: a laugh you forgot how to make. A birthday you do not claim. A rain that falls upward.",
      },
      {
        speaker: "Archive",
        text: "Retrieval logged. Disposition required.",
      },
    ],
    choices: [
      {
        id: "c3_pull_self",
        text: "Extract the self-file.",
        next: "ch3.got_self",
        grantMemory: "mem.vault_self",
        openCase: true,
        setFlags: ["got_vault_self"],
      },
    ],
  },
  {
    id: "ch3.got_self",
    chapter: "Chapter 3",
    background: "archive",
    lines: [
      {
        text: "Alarms taste like copper. Somewhere a clerk begins to scream in alphabetical order.",
      },
      {
        speaker: "Vera",
        text: "Exit. Now. Sentiment is a billing error.",
      },
    ],
    choices: [
      {
        id: "c3_echo_kept",
        text: "The kept laugh opens a maintenance stair.",
        next: "ch3.echo",
        requires: ["kept_vault_self"],
        setFlags: ["echo_laugh"],
      },
      {
        id: "c3_echo_burn",
        text: "Ash where the drawer was — walk through the smoke.",
        next: "finale.approach",
        requires: ["burned_vault_self"],
        setFlags: ["echo_ash"],
      },
      {
        id: "c3_run",
        text: "Run the main hall with Vera.",
        next: "finale.approach",
        forbids: ["kept_vault_self", "burned_vault_self"],
      },
    ],
  },
  {
    id: "ch3.echo",
    chapter: "Chapter 3",
    background: "archive",
    lines: [
      {
        text: "The maintenance stair smells like childhood you cannot prove. At the bottom: a second drawer, empty, labeled READY.",
      },
      {
        speaker: "You",
        text: "It's waiting for whoever I decide to be.",
      },
    ],
    choices: [
      {
        id: "c3_echo_out",
        text: "Climb into the rain.",
        next: "finale.approach",
        setFlags: ["ch3_done", "ready_drawer"],
      },
    ],
  },
];
