// Level catalogue for Lantern Twins: four hand-built scenes, each with its
// own list of hidden differences. Coordinates live in panel space
// (590 x 488) so the painters and the click tester share one ruler.

export const PANEL_W = 590;
export const PANEL_H = 488;

// A difference: where it sits, how generous its click ring is, and the
// words the game whispers back when you find it.
const d = (id, x, y, r, label) => ({ id, x, y, r, label });

export const LEVELS = [
  {
    id: 'lantern-market',
    name: 'Lantern Night Market',
    tagline: 'Twelve tricks hide in the festival glow',
    seconds: 240,
    accent: '#ffb340',
    diffs: [
      d('moon', 508, 52, 34, 'The moon changed its face'),
      d('firework', 104, 66, 40, 'The firework burst a new colour'),
      d('big-lantern', 148, 152, 40, 'The big lantern swapped its silk'),
      d('gone-lantern', 432, 136, 34, 'A lantern slipped off its string'),
      d('flag', 352, 208, 32, 'The stall flag turned around'),
      d('sign-glyph', 92, 258, 34, 'The noodle sign rewrote itself'),
      d('awning', 296, 302, 44, 'The middle awning changed stripes'),
      d('balloons', 52, 348, 36, 'One balloon floated away'),
      d('fruit', 202, 408, 38, 'Oranges became green apples'),
      d('steamers', 466, 368, 38, 'A steamer basket vanished'),
      d('cat', 536, 420, 34, 'The market cat wandered off'),
      d('window', 556, 238, 30, 'A window light went to sleep'),
    ],
  },
  {
    id: 'glass-reef',
    name: 'The Glass Reef Aquarium',
    tagline: 'The fish are not telling. Count again.',
    seconds: 270,
    accent: '#3fd9c0',
    diffs: [
      d('jelly', 96, 92, 38, 'A jellyfish drifted out of frame'),
      d('turtle', 452, 104, 44, 'The turtle lost its bow'),
      d('clownfish', 238, 168, 36, 'The clownfish changed costume'),
      d('seahorse', 540, 226, 32, 'The seahorse is hiding now'),
      d('school', 352, 238, 40, 'One silver fish left the school'),
      d('diver-lamp', 186, 256, 34, 'The diver lamp went dark'),
      d('plaque', 300, 322, 34, 'The reef plaque flipped its arrow'),
      d('shell', 104, 404, 38, 'The shell hid its pearl'),
      d('starfish', 252, 430, 34, 'The starfish blushed purple'),
      d('chest', 428, 416, 42, 'The treasure chest snapped shut'),
      d('coral', 524, 360, 36, 'The coral branch turned gold'),
      d('bubbles', 196, 330, 30, 'A bubble ring popped'),
    ],
  },
  {
    id: 'midnight-kitchen',
    name: 'Midnight Ramen Kitchen',
    tagline: 'Steam, spice, and eleven quiet swaps',
    seconds: 270,
    accent: '#ff7a59',
    diffs: [
      d('clock', 512, 74, 36, 'The kitchen clock jumped an hour'),
      d('curtain', 108, 104, 40, 'The window curtain changed cloth'),
      d('pan', 300, 128, 36, 'A copper pan left the rail'),
      d('jar', 464, 158, 32, 'The chilli jar turned to pickles'),
      d('menu', 196, 216, 36, 'Tonight\u2019s special rewrote itself'),
      d('herbs', 356, 224, 32, 'The herb bunch lost its ribbon'),
      d('lid', 128, 312, 40, 'The broth pot lost its lid'),
      d('eggs', 272, 376, 36, 'One egg rolled out of the bowl'),
      d('tomatoes', 404, 366, 38, 'Tomatoes became lemons'),
      d('mitt', 520, 316, 34, 'The oven mitt changed colour'),
      d('bottle', 486, 348, 30, 'The sauce bottle lost its label star'),
    ],
  },
  {
    id: 'autumn-station',
    name: 'Autumn Station, Last Train',
    tagline: 'Leaves fall. So do eleven details.',
    seconds: 300,
    accent: '#ffc857',
    diffs: [
      d('tower-clock', 84, 84, 38, 'The tower clock hurried ahead'),
      d('birds', 326, 84, 40, 'One bird left the wire'),
      d('sign-arrow', 452, 128, 36, 'The platform sign points the other way'),
      d('train-window', 196, 226, 38, 'A carriage window lit up'),
      d('lamp', 540, 250, 34, 'The platform lamp woke early'),
      d('scarf', 330, 336, 36, 'The forgotten scarf changed colour'),
      d('suitcase', 118, 404, 40, 'The suitcase swapped its stickers'),
      d('pumpkin', 262, 430, 36, 'A pumpkin joined the leaf pile'),
      d('cat-again', 436, 420, 34, 'The station cat moved on'),
      d('bicycle', 547, 398, 38, 'The bicycle lost its basket flowers'),
      d('puddle', 368, 452, 36, 'The puddle forgot the moon'),
    ],
  },
];

export const TOTAL_DIFFS = LEVELS.reduce((sum, lv) => sum + lv.diffs.length, 0);
