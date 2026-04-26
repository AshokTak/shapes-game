export type Point = { x: number; y: number };
export type Stroke = { points: Point[]; closed?: boolean };
export type ShapeDef = {
  name: string;
  emoji: string;
  colorName: string;
  fill: string;
  outline: string;
  strokes: Stroke[];
};

const p = (x: number, y: number): Point => ({ x, y });

function arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, steps = 36): Point[] {
  const out: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = a0 + (a1 - a0) * t;
    out.push(p(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry));
  }
  return out;
}

function star(cx: number, cy: number, R: number, r: number, points = 5): Point[] {
  const out: Point[] = [];
  for (let i = 0; i <= points * 2; i++) {
    const a = (i * Math.PI) / points - Math.PI / 2;
    const rr = i % 2 === 0 ? R : r;
    out.push(p(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr));
  }
  return out;
}

function heart(): Point[] {
  // Heart traced as one closed loop, starting at top dip.
  const pts: Point[] = [];
  pts.push(p(0.50, 0.30));
  // left lobe (semicircle around (0.30, 0.30) r=0.20)
  pts.push(...arc(0.30, 0.30, 0.20, 0.20, 0, -Math.PI, 18));
  // down to bottom point
  pts.push(p(0.10, 0.45), p(0.20, 0.60), p(0.50, 0.88));
  // up via right
  pts.push(p(0.80, 0.60), p(0.90, 0.45));
  // right lobe (semicircle around (0.70, 0.30) r=0.20) going around top
  pts.push(...arc(0.70, 0.30, 0.20, 0.20, Math.PI, 0, 18));
  pts.push(p(0.50, 0.30));
  return pts;
}

export const SHAPES: ShapeDef[] = [
  {
    name: "Circle", emoji: "⭕", colorName: "Red",
    fill: "#ff4b4b", outline: "#cc3030",
    strokes: [{ closed: true, points: arc(0.50, 0.50, 0.36, 0.36, -Math.PI / 2, Math.PI * 1.5, 40) }],
  },
  {
    name: "Square", emoji: "🟦", colorName: "Blue",
    fill: "#1cb0f6", outline: "#1480b8",
    strokes: [{ closed: true, points: [
      p(0.20, 0.20), p(0.80, 0.20), p(0.80, 0.80), p(0.20, 0.80), p(0.20, 0.20),
    ]}],
  },
  {
    name: "Rectangle", emoji: "🟩", colorName: "Green",
    fill: "#58cc02", outline: "#3f9300",
    strokes: [{ closed: true, points: [
      p(0.10, 0.32), p(0.90, 0.32), p(0.90, 0.68), p(0.10, 0.68), p(0.10, 0.32),
    ]}],
  },
  {
    name: "Triangle", emoji: "🔺", colorName: "Yellow",
    fill: "#ffc800", outline: "#cc9c00",
    strokes: [{ closed: true, points: [
      p(0.50, 0.14), p(0.86, 0.84), p(0.14, 0.84), p(0.50, 0.14),
    ]}],
  },
  {
    name: "Oval", emoji: "🥚", colorName: "Purple",
    fill: "#ce82ff", outline: "#9a52cc",
    strokes: [{ closed: true, points: arc(0.50, 0.50, 0.40, 0.28, -Math.PI / 2, Math.PI * 1.5, 36) }],
  },
  {
    name: "Star", emoji: "⭐", colorName: "Orange",
    fill: "#ff9600", outline: "#cc6f00",
    strokes: [{ closed: true, points: star(0.50, 0.52, 0.40, 0.18, 5) }],
  },
  {
    name: "Heart", emoji: "❤️", colorName: "Pink",
    fill: "#ff6fb5", outline: "#cc4d8e",
    strokes: [{ closed: true, points: heart() }],
  },
  {
    name: "Diamond", emoji: "💎", colorName: "Cyan",
    fill: "#1ee6c8", outline: "#14a892",
    strokes: [{ closed: true, points: [
      p(0.50, 0.12), p(0.86, 0.50), p(0.50, 0.88), p(0.14, 0.50), p(0.50, 0.12),
    ]}],
  },
];
