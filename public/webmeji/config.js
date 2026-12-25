// ✰ webmeji ✰
// little creatures that walk around your website =w=b
// inspired by shimeji, originally by Lars de Rooij
// not affiliated with any other shimeji projects
// vendored from https://github.com/lars-rooij/webmeji (Unlicense)
//
// Character: Capoo the Bugcat (Shimeji-ee pack, 40 frames at 128x128).
// The original pack is desktop Shimeji-ee format with actions.xml/behaviors.xml;
// this config maps its frames onto webmeji's animation slots.

// Resolve sprite frames relative to this script so the pet works from any
// route, including nested post pages and the GitHub Pages base path.
const WEBMEJI_FRAME_BASE = new URL("./capoo/", document.currentScript.src).href;
const wmFrame = name => `${WEBMEJI_FRAME_BASE}${name}`;

// spawning setup --------------------------------------------------
window.SPAWNING = [
  { id: "webmeji-0", config: "CAPOO_CONFIG" },
  { id: "webmeji-1", config: "CAPOO_CONFIG" },
];

window.CAPOO_CONFIG = {
  ALLOWANCES: ["pet", "drag", "bottom", "top", "left", "right"],

  // movement and physics -------------------------------------------
  walkspeed: 42,
  fallspeed: 170,
  jumpspeed: 140,
  gettingupspeed: 1800,

  // common idle and movement animations on the bottom edge ---------
  walk: {
    frames: [wmFrame("shime2.png"), wmFrame("shime3.png")],
    interval: 180,
    loops: 6,
  },
  stand: {
    frames: [wmFrame("shime1.png")],
    interval: 300,
    loops: 1,
  },
  sit: {
    frames: [wmFrame("shime11.png")],
    interval: 1000,
    loops: 1,
    randomizeDuration: true,
    min: 3000,
    max: 9000,
  },
  spin: {
    frames: [wmFrame("shime18.png"), wmFrame("shime19.png")],
    interval: 150,
    loops: 3,
  },
  dance: {
    frames: [wmFrame("shime15.png"), wmFrame("shime16.png"), wmFrame("shime17.png")],
    interval: 260,
    loops: 4,
  },
  trip: {
    frames: [
      wmFrame("shime19.png"),
      wmFrame("shime18.png"),
      wmFrame("shime19.png"),
      wmFrame("shime18.png"),
      wmFrame("shime11.png"),
    ],
    interval: 220,
    loops: 1,
  },

  // behavior flow control ------------------------------------------
  forcewalk: { loops: 6 },
  forcethink: {
    frames: [wmFrame("shime45.png"), wmFrame("shime46.png")],
    interval: 550,
    loops: 2,
  },

  // user interaction animations ------------------------------------
  pet: {
    frames: [
      wmFrame("shime42.png"),
      wmFrame("shime43.png"),
      wmFrame("shime44.png"),
    ],
    interval: 180,
  },
  drag: {
    frames: [
      wmFrame("shime9.png"),
      wmFrame("shime7.png"),
      wmFrame("shime5.png"),
      wmFrame("shime6.png"),
      wmFrame("shime8.png"),
      wmFrame("shime10.png"),
    ],
    interval: 210,
  },

  // falling and recovery animations --------------------------------
  falling: {
    frames: [wmFrame("shime4.png")],
    interval: 200,
    loops: 2,
  },
  fallen: {
    frames: [wmFrame("shime20.png"), wmFrame("shime21.png")],
    interval: 250,
    loops: 1,
  },

  // action frequency and decision logic ----------------------------
  ORIGINAL_ACTIONS: [
    "walk", "walk", "walk", "walk", "walk", "walk",
    "spin",
    "sit", "sit",
    "dance", "dance",
    "trip",
  ],

  EDGE_ACTIONS: [
    "hang", "hang",
    "climb", "climb", "climb",
    "fall", "fall",
  ],

  JUMP_CHANCE: 0.18,

  // edge-specific animations ---------------------------------------
  climbSide: {
    frames: [wmFrame("shime12.png"), wmFrame("shime13.png"), wmFrame("shime14.png")],
    interval: 200,
    loops: 2,
  },
  hangstillSide: {
    frames: [wmFrame("shime13.png")],
    interval: 200,
    loops: 2,
    randomizeDuration: true,
    min: 3000,
    max: 9000,
  },
  climbTop: {
    frames: [wmFrame("shime23.png"), wmFrame("shime24.png"), wmFrame("shime25.png")],
    interval: 200,
    loops: 6,
  },
  hangstillTop: {
    frames: [wmFrame("shime23.png")],
    interval: 200,
    loops: 2,
    randomizeDuration: true,
    min: 3000,
    max: 9000,
  },
  jump: {
    frames: [wmFrame("shime22.png")],
    interval: 200,
  },
};
