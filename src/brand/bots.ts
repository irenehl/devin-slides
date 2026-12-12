import { seededRandom } from "./hexes";

/**
 * Devin's 24 bots, as devin.ai publishes them (public/brand/bots/). Each bot
 * has a fixed body color; `color` is that body color, used to tint the slides
 * of the speaker who picks it.
 */
export const BOTS = {
  octagon: { file: "g01-octagon", name: "Octagon", color: "#1fb0d1" },
  "top-tab": { file: "g02-top-tab", name: "Top tab", color: "#797edc" },
  hexagon: { file: "g03-hexagon", name: "Hexagon", color: "#176953" },
  triangle: { file: "g11b-rounded-triangle", name: "Rounded triangle", color: "#d1c03e" },
  teardrop: { file: "g12-teardrop-tapered-recess", name: "Teardrop", color: "#e2572b" },
  "chamfered-drop": { file: "g13-chamfered-drop", name: "Chamfered drop", color: "#5d5e5b" },
  "three-pad": { file: "n05-2e-three-pad-carrier", name: "Three-pad carrier", color: "#d0be36" },
  "four-lobe": { file: "n07-four-lobe-plate", name: "Four-lobe plate", color: "#21add0" },
  oval: { file: "p01-rounded-oval", name: "Rounded oval", color: "#dd5027" },
  dome: { file: "p02-dome", name: "Dome", color: "#26ae6c" },
  "notched-plate": { file: "p03c-notched-plate", name: "Notched plate", color: "#afb2af" },
  mushroom: { file: "p04-mushroom", name: "Mushroom", color: "#2c5bd0" },
  gear: { file: "p05-gear", name: "Gear", color: "#7a84e2" },
  cloud: { file: "p07-cloud", name: "Cloud", color: "#15614e" },
  squircle: { file: "p09-squircle", name: "Squircle", color: "#ea63d9" },
  parallelogram: { file: "r3-03-parallelogram-plate", name: "Parallelogram", color: "#de5329" },
  cross: { file: "r3-04-b-cross-plate", name: "Cross", color: "#27ac6b" },
  "wide-hexagon": { file: "r3-05-wide-hexagon-v2", name: "Wide hexagon", color: "#6a1836" },
  "split-disc": { file: "r3-06-split-disc", name: "Split disc", color: "#dd5027" },
  "dog-bone": { file: "r3-07-dog-bone-plate", name: "Dog bone", color: "#575855" },
  rhombus: { file: "r3-08-rhombus", name: "Rhombus", color: "#6c193a" },
  "disc-knob": { file: "r3-13-disc-with-knob-v3", name: "Disc with knob", color: "#b4b6b3" },
  trapezoid: { file: "r3-16-trapezoid", name: "Trapezoid", color: "#eb67da" },
  blossom: { file: "r6-t04-blossom-a", name: "Blossom", color: "#225ce1" },
} as const;

export type BotId = keyof typeof BOTS;
export const BOT_IDS = Object.keys(BOTS) as BotId[];

/** Image URL: eyes on (default) or off. */
export const botSrc = (bot: BotId, eyes: "on" | "off" = "on") =>
  `/brand/bots/${BOTS[bot].file}${eyes === "off" ? ".off" : ""}.webp`;

/** A participant's bot, stable for their seed. */
export function createBot(seed: number): BotId {
  const next = seededRandom(seed);
  return BOT_IDS[Math.floor(next() * BOT_IDS.length)];
}
