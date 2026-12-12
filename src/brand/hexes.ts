/**
 * The Devin hex: the rounded, pointy-top hexagon of the Devin symbol, used as
 * each speaker's avatar and as the honeycomb on covers. A hex is a color plus
 * a small "agent" glyph (prompt, cursor, node graph…). Pure geometry: no fonts
 * or bitmaps, identical in React, tests and standalone SVG export.
 */

/**
 * Devin only. Ink and paper come from the brand kit; the accents are the
 * colors devin.ai itself uses: its blue, the faces of its agent characters
 * (cyan, green, coral, lavender) and its orange. No colors from other brands.
 */
export const HEX_PALETTE = {
  ink: "#191919",
  paper: "#ededed",
  blue: "#317cff",
  /** Devin blue at 20% on white: soft fills, bars. */
  mist: "#d6e4ff",
  sky: "#5dcfee",
  green: "#10b552",
  coral: "#ff5833",
  lavender: "#a59dff",
  orange: "#f58e3a",
} as const;

export type HexColor = keyof typeof HEX_PALETTE;
export type HexGlyph = "blank" | "prompt" | "cursor" | "dot" | "ring" | "node" | "spark" | "check" | "braces";

export type HexConfig = {
  color: string;
  glyph: HexGlyph;
  /** Degrees; rotates the glyph only, the hexagon keeps the symbol's orientation. */
  rotation?: number;
};

export const HEX_PRESETS: Record<HexGlyph, HexConfig> = {
  blank: { color: HEX_PALETTE.ink, glyph: "blank" },
  prompt: { color: HEX_PALETTE.ink, glyph: "prompt" },
  cursor: { color: HEX_PALETTE.blue, glyph: "cursor" },
  dot: { color: HEX_PALETTE.paper, glyph: "dot" },
  ring: { color: HEX_PALETTE.sky, glyph: "ring" },
  node: { color: HEX_PALETTE.lavender, glyph: "node" },
  spark: { color: HEX_PALETTE.orange, glyph: "spark" },
  check: { color: HEX_PALETTE.green, glyph: "check" },
  braces: { color: HEX_PALETTE.coral, glyph: "braces" },
};

const GLYPHS = Object.keys(HEX_PRESETS) as HexGlyph[];
const round = (value: number) => Number(value.toFixed(3));
const HEX_COLOR = /^#[\da-f]{3}(?:[\da-f]{3})?$/i;

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */

/** Pointy-top hexagon around (cx, cy) with circumradius r and rounded corners. */
export function hexPath(cx: number, cy: number, r: number, corner = 0.16): string {
  const vertices = Array.from({ length: 6 }, (_, index) => {
    const angle = ((60 * index - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });
  const t = Math.min(0.45, Math.max(0, corner));
  const lerp = (a: { x: number; y: number }, b: { x: number; y: number }, k: number) => ({
    x: round(a.x + (b.x - a.x) * k),
    y: round(a.y + (b.y - a.y) * k),
  });
  let d = "";
  vertices.forEach((vertex, index) => {
    const prev = vertices[(index + 5) % 6];
    const next = vertices[(index + 1) % 6];
    const a = lerp(vertex, prev, t);
    const b = lerp(vertex, next, t);
    d += `${index === 0 ? "M" : "L"}${a.x} ${a.y}Q${round(vertex.x)} ${round(vertex.y)} ${b.x} ${b.y}`;
  });
  return `${d}Z`;
}

/** Horizontal distance between neighbouring pointy-top hexes of circumradius r. */
export const hexWidth = (r: number) => Math.sqrt(3) * r;

/* ------------------------------------------------------------------ */
/* Glyphs (100 × 100 box, centered on 50, 50)                          */
/* ------------------------------------------------------------------ */

type ShapeAttributes = Record<string, string | number>;
export type HexShape = { tag: "path" | "rect" | "circle"; attrs: ShapeAttributes };

const stroke = (d: string, width = 6): HexShape => ({
  tag: "path",
  attrs: { d, fill: "none", stroke: "currentColor", strokeWidth: width, strokeLinecap: "round", strokeLinejoin: "round" },
});
const dot = (cx: number, cy: number, r: number): HexShape => ({ tag: "circle", attrs: { cx, cy, r, fill: "currentColor" } });

export function glyphShapes(glyph: HexGlyph): HexShape[] {
  switch (glyph) {
    case "prompt":
      return [stroke("M34 39L45 50L34 61", 6.4), { tag: "rect", attrs: { x: 51, y: 58, width: 16, height: 6, rx: 3, fill: "currentColor" } }];
    case "cursor":
      return [{ tag: "rect", attrs: { x: 43, y: 34, width: 14, height: 32, rx: 2.5, fill: "currentColor" } }];
    case "dot":
      return [dot(50, 50, 9)];
    case "ring":
      return [{ tag: "circle", attrs: { cx: 50, cy: 50, r: 13, fill: "none", stroke: "currentColor", strokeWidth: 6 } }];
    case "node":
      return [stroke("M50 36L36 60M50 36L64 60M36 60H64", 4), dot(50, 36, 6.5), dot(36, 60, 6.5), dot(64, 60, 6.5)];
    case "spark":
      return [stroke("M50 33V67M35.3 41.5L64.7 58.5M35.3 58.5L64.7 41.5", 6)];
    case "check":
      return [stroke("M35 51L45.5 61L66 39", 7)];
    case "braces":
      return [stroke("M42 34C35 34 37 47 31 50C37 53 35 66 42 66M58 34C65 34 63 47 69 50C63 53 65 66 58 66", 5.4)];
    default:
      return [];
  }
}

const channels = (color: string) => {
  const hex = HEX_COLOR.test(color) ? color.slice(1) : "191919";
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
};

/** Blends two hex colors: amount 0 keeps `color`, 1 gives `other`. */
export function mixColor(color: string, other: string, amount: number): string {
  const a = channels(color);
  const b = channels(other);
  return `#${a.map((c, i) => Math.round(c + (b[i] - c) * amount).toString(16).padStart(2, "0")).join("")}`;
}

/** Glyph ink: white on dark fills, near-black on light ones. */
export function inkFor(color: string): string {
  const [r, g, b] = channels(color).map((c) => c / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return luminance > 0.36 ? "#0d0d09" : "#ffffff";
}

export type HexScene = { color: string; ink: string; path: string; transform: string; glyph: HexShape[] };

/** Shared scene used by the React component and the SVG export. */
export function hexScene(config: HexConfig): HexScene {
  const glyph = GLYPHS.includes(config.glyph) ? config.glyph : "blank";
  const color = HEX_COLOR.test(config.color) ? config.color : HEX_PALETTE.ink;
  const rotation = round(typeof config.rotation === "number" && Number.isFinite(config.rotation) ? config.rotation : 0);
  return {
    color,
    ink: inkFor(color),
    path: hexPath(50, 50, 50),
    transform: `rotate(${rotation} 50 50)`,
    glyph: glyphShapes(glyph),
  };
}

/* ------------------------------------------------------------------ */
/* Seeded variety                                                      */
/* ------------------------------------------------------------------ */

/** Deterministic 0–1 generator: same seed, same hexes on server, client and tests. */
export function seededRandom(seed: number) {
  let state = (Number.isFinite(seed) ? Math.trunc(seed) : 0) >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** An audience avatar from the participant's seed. */
export function createHex(seed: number): HexConfig {
  const next = seededRandom(seed);
  const glyphs = GLYPHS.filter((glyph) => glyph !== "blank");
  const colors = Object.values(HEX_PALETTE);
  return {
    glyph: glyphs[Math.floor(next() * glyphs.length)],
    color: colors[Math.floor(next() * colors.length)],
  };
}

/* ------------------------------------------------------------------ */
/* Standalone SVG                                                      */
/* ------------------------------------------------------------------ */

const escape = (value: string | number) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!);
const attribute = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
export const shapeToSvg = ({ tag, attrs }: HexShape) =>
  `<${tag} ${Object.entries(attrs).map(([key, value]) => `${attribute(key)}="${escape(value)}"`).join(" ")}/>`;

export function hexToSvg(config: HexConfig, options: { label?: string } = {}): string {
  const scene = hexScene(config);
  const title = options.label ? `<title>${escape(options.label)}</title>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" ${options.label ? 'role="img"' : 'aria-hidden="true"'}>${title}<path d="${scene.path}" fill="${scene.color}"/><g transform="${scene.transform}" color="${scene.ink}">${scene.glyph.map(shapeToSvg).join("")}</g></svg>`;
}
