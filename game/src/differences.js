// differences.js — the hidden changes in every scene, easiest first.
// Story mode uses the first five, Classic seven, Expert all ten; the
// later ones are smaller, quieter, and hidden by design.

export const SCENES = [
  {
    id: "harbor",
    name: "Harbor Dawn",
    tagline: "First light, last gulls, one boat dressed wrong.",
    differences: [
      { id: "sail-color", x: 300, y: 298, r: 48, label: "The big sail changed colour" },
      { id: "extra-gull", x: 238, y: 140, r: 27, label: "An extra gull joined the sky" },
      { id: "boat-flag", x: 280, y: 246, r: 25, label: "The boat's flag is missing" },
      { id: "buoy-color", x: 170, y: 390, r: 30, label: "The buoy was repainted" },
      { id: "crate-count", x: 380, y: 372, r: 33, label: "A crate vanished from the stack" },
      { id: "lighthouse-stripe", x: 77, y: 288, r: 31, label: "A lighthouse stripe is gone" },
      { id: "sign-text", x: 242, y: 381, r: 35, label: "The harbour sign says something new" },
      { id: "barrel-color", x: 73, y: 406, r: 29, label: "The barrel changed colour" },
      { id: "sun-size", x: 428, y: 128, r: 50, label: "The sun shrank" },
      { id: "lamp-lit", x: 77, y: 190, r: 25, label: "The lighthouse lamp is lit" },
    ],
  },
  {
    id: "market",
    name: "Night Market",
    tagline: "Lanterns, steam, and a cat who knows something.",
    differences: [
      { id: "lantern-color", x: 440, y: 346, r: 35, label: "The middle lantern changed colour" },
      { id: "sign-open", x: 426, y: 395, r: 37, label: "The shop sign flipped" },
      { id: "awning-stripe", x: 106, y: 281, r: 33, label: "One awning stripe is teal" },
      { id: "bowl-count", x: 184, y: 352, r: 27, label: "A bowl left the counter" },
      { id: "cat-tail", x: 66, y: 238, r: 31, label: "The cat's tail came down" },
      { id: "moon-phase", x: 486, y: 62, r: 37, label: "The moon lost a bite" },
      { id: "bulb-missing", x: 375, y: 132, r: 27, label: "A string-light bulb is out" },
      { id: "window-dark", x: 360, y: 240, r: 27, label: "One window went dark" },
      { id: "jar-count", x: 330, y: 382, r: 27, label: "A jar is missing" },
      { id: "umbrella-dots", x: 500, y: 412, r: 45, label: "The umbrella lost its dots" },
    ],
  },
  {
    id: "cabin",
    name: "Mountain Cabin",
    tagline: "Snow, smoke rings, and a deer holding still.",
    differences: [
      { id: "smoke-rings", x: 364, y: 156, r: 29, label: "A smoke ring drifted away" },
      { id: "wreath", x: 284, y: 352, r: 25, label: "The door wreath is gone" },
      { id: "curtain-color", x: 232, y: 344, r: 33, label: "The curtains changed colour" },
      { id: "log-count", x: 428, y: 348, r: 31, label: "The top logs are missing" },
      { id: "deer-antlers", x: 488, y: 282, r: 35, label: "The deer shed its antlers" },
      { id: "pond-crack", x: 104, y: 416, r: 41, label: "The pond ice healed" },
      { id: "birdhouse-color", x: 161, y: 340, r: 35, label: "The birdhouse was repainted" },
      { id: "icicle-count", x: 349, y: 312, r: 31, label: "Two icicles melted" },
      { id: "snow-cap", x: 370, y: 104, r: 45, label: "A peak lost its snow" },
      { id: "snowman-scarf", x: 512, y: 412, r: 29, label: "The snowman lost his scarf" },
    ],
  },
  {
    id: "garden",
    name: "Garden Teahouse",
    tagline: "Koi, blossom, and tea going cold.",
    differences: [
      { id: "blossom-color", x: 124, y: 180, r: 62, label: "The blossom turned violet" },
      { id: "koi-count", x: 168, y: 398, r: 31, label: "A koi slipped away" },
      { id: "bridge-rail", x: 414, y: 372, r: 45, label: "The bridge rail is gone" },
      { id: "butterfly-color", x: 251, y: 174, r: 35, label: "The butterfly changed colour" },
      { id: "door-open", x: 414, y: 319, r: 45, label: "The tea-house door slid open" },
      { id: "lily-flower", x: 300, y: 424, r: 27, label: "The lily flower closed" },
      { id: "lantern-lit", x: 513, y: 377, r: 31, label: "The stone lantern is lit" },
      { id: "cup-count", x: 302, y: 340, r: 23, label: "A tea cup is missing" },
      { id: "window-shape", x: 469, y: 299, r: 31, label: "The round window squared off" },
      { id: "koi-color", x: 196, y: 424, r: 31, label: "One koi turned midnight blue" },
    ],
  },
  {
    id: "observatory",
    name: "The Observatory",
    tagline: "Star charts, candlelight, and one wrong hour.",
    differences: [
      { id: "telescope-angle", x: 280, y: 278, r: 54, label: "The telescope swung to a new star" },
      { id: "clock-time", x: 87, y: 74, r: 41, label: "The clock tells a different hour" },
      { id: "moon-flip", x: 330, y: 104, r: 37, label: "The crescent moon flipped" },
      { id: "comet", x: 218, y: 184, r: 37, label: "The comet has passed" },
      { id: "book-color", x: 74, y: 167, r: 31, label: "One book lost its colour" },
      { id: "candle-count", x: 494, y: 386, r: 29, label: "A candle burned out" },
      { id: "gear-count", x: 424, y: 100, r: 29, label: "A gear is missing" },
      { id: "globe-land", x: 136, y: 318, r: 27, label: "An island sank off the globe" },
      { id: "book-gap", x: 476, y: 250, r: 31, label: "A book left a gap on the shelf" },
      { id: "extra-star", x: 232, y: 196, r: 25, label: "A new star appeared" },
    ],
  },
];

export const DIFFICULTIES = [
  { id: "story", name: "Story", count: 5, seconds: 180, hints: 5, radiusScale: 1.25 },
  { id: "classic", name: "Classic", count: 7, seconds: 150, hints: 3, radiusScale: 1 },
  { id: "expert", name: "Expert", count: 10, seconds: 120, hints: 2, radiusScale: 0.82 },
];

export function differencesFor(scene, difficulty) {
  return scene.differences.slice(0, difficulty.count);
}

export function totalDifferences() {
  return SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);
}
