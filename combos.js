// combos.js
// Little-Alchemy-style dataset: starts from air / earth / fire / water,
// then introduces derived elements via combinations.
// You can expand this file freely without touching index.html.

const ALL_ELEMENTS = [
  "air", "earth", "fire", "water",
  // simple derivatives
  "dust", "lava", "mud", "steam", "rain", "cloud", "stone", "sand",
  "energy", "metal", "plant", "life", "smoke", "storm", "sea", "river",
  "glass", "brick", "clay", "ash", "snow", "ice", "wind", "pressure",
  "lightning", "fog", "mist", "geyser", "island", "seaweed", "tree",
  "forest", "swamp", "river delta", "ocean", "mountain", "desert",
  "volcano", "explosion", "obsidian", "wave", "tsunami", "hurricane",
  "cloudburst", "puddle", "lake", "pond", "stream", "soil"
];

// Each key is elements sorted alphabetically and joined by "+".
// Values are simple descriptors; you can add more fields if needed.
const COMBO_RULES = {
  // base 2-element combos
  "air+earth":   { result: "dust",    tier: "basic",   hint: "Dry soil in the wind." },
  "air+fire":    { result: "smoke",   tier: "basic",   hint: "Fire that reaches the sky." },
  "air+water":   { result: "rain",    tier: "basic",   hint: "Moist air falling down." },
  "earth+fire":  { result: "lava",    tier: "advanced",hint: "Earth made liquid by fire." },
  "earth+water": { result: "mud",     tier: "basic",   hint: "Wet earth." },
  "fire+water":  { result: "steam",   tier: "basic",   hint: "Water heated until it becomes air." },

  // combos with derivatives
  "air+dust":       { result: "sand",        tier: "basic",    hint: "Lighter, finer dust." },
  "air+lava":       { result: "stone",       tier: "advanced", hint: "Lava that cools quickly." },
  "air+rain":       { result: "cloud",       tier: "basic",    hint: "Rain that hasn't fallen yet." },
  "air+steam":      { result: "cloud",       tier: "basic",    hint: "Vapor gathering in the sky." },
  "air+water+water":{ result: "cloud",       tier: "basic",    hint: "Lots of water in the air." },
  "earth+rain":     { result: "soil",        tier: "basic",    hint: "Earth nourished by rain." },
  "earth+cloud":    { result: "fog",         tier: "basic",    hint: "Clouds hugging the ground." },
  "earth+snow":     { result: "ice",         tier: "basic",    hint: "Snow compressed into ice." },
  "earth+steam":    { result: "geyser",      tier: "advanced", hint: "Steam erupting from the ground." },
  "earth+water+water": { result: "swamp",    tier: "advanced", hint: "Too much water for solid land." },
  "fire+rain":      { result: "steam",       tier: "basic",    hint: "Rain falling on a flame." },
  "fire+stone":     { result: "lava",        tier: "advanced", hint: "Stone melted again." },
  "fire+water+water": { result: "steam",     tier: "basic",    hint: "Fire boiling a lot of water." },

  // water-centric
  "earth+sea":      { result: "island",      tier: "advanced", hint: "A piece of land surrounded by water." },
  "earth+seaweed":  { result: "plant",       tier: "basic",    hint: "Life clinging to the shore." },
  "water+lava":     { result: "stone",       tier: "advanced", hint: "Lava cooled in the ocean." },
  "water+stone":    { result: "pebble",      tier: "basic",    hint: "Stone smoothed by water." },
  "water+water":    { result: "puddle",      tier: "basic",    hint: "A small amount of water." },
  "puddle+water":   { result: "pond",        tier: "basic",    hint: "A bigger body of standing water." },
  "pond+water":     { result: "lake",        tier: "basic",    hint: "A still larger body of water." },
  "lake+water":     { result: "sea",         tier: "advanced", hint: "Huge body of water." },
  "sea+sea":        { result: "ocean",       tier: "advanced", hint: "Connected seas." },
  "water+earth":    { result: "mud",         tier: "basic",    hint: "We already know this one." },
  "water+fire+air": { result: "storm",       tier: "advanced", hint: "Warm water feeding the sky." },

  // air-centric
  "air+cloud":    { result: "wind",        tier: "basic",    hint: "Clouds carried by the sky." },
  "air+fog":      { result: "mist",        tier: "basic",    hint: "Very light fog." },
  "air+mist":     { result: "fog",         tier: "basic",    hint: "Mist gathering together." },
  "air+storm":    { result: "hurricane",   tier: "advanced", hint: "Storm given a spin." },
  "air+sea":      { result: "wave",        tier: "basic",    hint: "Wind pushing the ocean." },
  "air+wave":     { result: "tsunami",     tier: "legendary",hint: "Wave with too much energy." },
  "air+pressure": { result: "wind",        tier: "basic",    hint: "Difference in pressure." },
  "air+cloud+cloud": { result: "storm",    tier: "advanced", hint: "Too many clouds in one place." },

  // fire-centric / energy
  "fire+air":       { result: "smoke",       tier: "basic",    hint: "Already seen." },
  "fire+earth+air": { result: "volcano",     tier: "advanced", hint: "Mountain breathing fire." },
  "fire+plant":     { result: "ash",         tier: "basic",    hint: "Plant burned away." },
  "fire+tree":      { result: "ash",         tier: "basic",    hint: "Large plant burned away." },
  "fire+stone+air": { result: "explosion",   tier: "legendary",hint: "Stone that bursts violently." },
  "fire+water+air": { result: "steam",       tier: "basic",    hint: "Same idea, more dramatic." },
  "fire+energy":    { result: "lightning",   tier: "advanced", hint: "Fire focused into the sky." },

  // life / plant
  "earth+water+sun": { result: "plant",      tier: "advanced", hint: "Nurtured earth." },
  "earth+plant":     { result: "forest",     tier: "advanced", hint: "Many plants together." },
  "water+plant":     { result: "seaweed",    tier: "basic",    hint: "Plant adapted to the sea." },
  "plant+plant":     { result: "tree",       tier: "basic",    hint: "Bigger plant." },
  "tree+tree":       { result: "forest",     tier: "advanced", hint: "Group of trees." },
  "earth+life":      { result: "soil",       tier: "basic",    hint: "Living earth." },

  // sand / glass / brick
  "earth+sand":    { result: "desert",     tier: "advanced", hint: "Too much sand, too little water." },
  "sand+fire":     { result: "glass",      tier: "advanced", hint: "Sand melted and cooled." },
  "earth+mud":     { result: "clay",       tier: "basic",    hint: "Sticky, moldable earth." },
  "clay+fire":     { result: "brick",      tier: "advanced", hint: "Clay hardened by fire." },

  // snow / ice
  "air+water+cold": { result: "snow",      tier: "basic",    hint: "Frozen water in the air." },
  "snow+water":     { result: "ice",       tier: "basic",    hint: "Snow that has melted and frozen again." },

  // simple 3- and 4-element mixes from basics
  "air+earth+fire":      { result: "ash storm",         tier: "advanced", hint: "Dust and ash swirling." },
  "air+earth+water":     { result: "erosion",           tier: "advanced", hint: "Land carved by wind and rain." },
  "air+fire+water":      { result: "cloudburst",        tier: "advanced", hint: "Violent condensed rain." },
  "earth+fire+water":    { result: "geyser",            tier: "advanced", hint: "Boiling water from underground." },
  "air+earth+fire+water":{ result: "elemental storm",   tier: "legendary",hint: "All basics in chaos." }
};