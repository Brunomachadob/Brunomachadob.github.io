import * as React from 'react';

type Point = [number, number];
type Tri = { pts: [Point, Point, Point]; fill: string };
type Pixel = { x: number; y: number; size: number; fill: string; opacity?: number };

const W = 1200;
const H = 360;
const FLOOR = '#0a3f3a';

// Deterministic PRNG so SVG markup matches identically across SSR and client hydration
function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function inside(pts: Point[], x: number, y: number): boolean {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      c = !c;
    }
  }
  return c;
}

function yAt(pts: Point[], x: number): number {
  const idx = Math.max(0, pts.findIndex(([px]) => px > x) - 1);
  const [x0, y0] = pts[idx];
  const [x1, y1] = pts[Math.min(idx + 1, pts.length - 1)];
  return x1 === x0 ? y0 : y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
}

function buildFacets(
  rand: () => number,
  ridge: Point[],
  baseY: number,
  jag: number,
  tones: string[],
  lit: string[],
): Tri[] {
  const pick = (arr: string[]) => arr[Math.floor(rand() * arr.length)];
  const tris: Tri[] = [];
  const base: Point[] = ridge.map(([x]) => [x, baseY + (rand() - 0.5) * jag]);

  for (let i = 0; i < ridge.length - 1; i++) {
    const [a, b, c, d] = [ridge[i], ridge[i + 1], base[i], base[i + 1]];
    const rising = b[1] < a[1];
    const toneFor = () => (rand() < 0.3 ? pick(lit) : pick(tones));
    tris.push({ pts: [a, b, c], fill: rising ? toneFor() : pick(tones) });
    tris.push({ pts: [b, d, c], fill: toneFor() });
  }
  return tris;
}

function buildDissolve(
  rand: () => number,
  ridge: Point[],
  tris: { pts: Point[]; fill: string }[],
  x0: number,
  x1: number,
  maxHeight: (x: number) => number,
  palette: string[],
  { size = 10, exp = 2.4, foot = 0.42, own = 56 } = {},
): Pixel[] {
  const pick = (arr: string[]) => arr[Math.floor(rand() * arr.length)];
  const out: Pixel[] = [];
  for (let x = Math.floor(x0 / size) * size; x < x1; x += size) {
    const top = yAt(ridge, x + size / 2);
    const h = maxHeight(x + size / 2);
    if (h <= 0) continue;
    for (let y = Math.floor((top - h) / size) * size; y < top + size; y += size) {
      const d = top - (y + size / 2);
      if (d < -size / 2) continue;
      const p = d <= size * 2 ? foot : Math.max(0, 1 - d / h) ** exp;
      if (rand() >= p) continue;
      const base = tris.find((t) => inside(t.pts, x + size / 2, top + 6))?.fill ?? '#007978';
      out.push({
        x,
        y,
        size,
        fill: rand() < Math.max(0, 1 - d / own) ? base : pick([...palette, base]),
      });
    }
  }
  return out;
}

function generateLandscape() {
  const rand = createRng(42);
  const pick = (arr: string[]) => arr[Math.floor(rand() * arr.length)];

  const farRidge: Point[] = [
    [0, 292],
    [110, 258],
    [220, 224],
    [340, 178],
    [470, 206],
    [590, 152],
    [720, 198],
    [830, 170],
    [940, 126],
    [1060, 168],
    [1140, 118],
    [1200, 102],
  ];
  const midRidge: Point[] = [
    [0, 304],
    [95, 286],
    [195, 260],
    [290, 274],
    [400, 214],
    [515, 252],
    [630, 210],
    [740, 248],
    [850, 220],
    [960, 186],
    [1055, 224],
    [1135, 162],
    [1200, 146],
  ];
  const frontRidge: Point[] = [
    [0, 258],
    [75, 270],
    [155, 242],
    [245, 292],
    [330, 308],
    [420, 268],
    [505, 306],
    [600, 272],
    [695, 310],
    [785, 276],
    [880, 304],
    [955, 240],
    [1040, 292],
    [1120, 278],
    [1200, 212],
  ];

  const far = buildFacets(
    rand,
    farRidge,
    315,
    22,
    ['#0f6256', '#10685b', '#0e5d51', '#126e60'],
    ['#168070', '#14796a'],
  );
  const mid = buildFacets(
    rand,
    midRidge,
    328,
    28,
    ['#0f6b5c', '#127a66', '#15896f', '#007978', '#0d5a50'],
    ['#00B871', '#5fe0a8', '#1a9a7a'],
  );
  const frontPoly: Point[] = [...frontRidge, [W, H], [0, H]];

  const peak = (center: number, reach: number, height: number) => (x: number) =>
    Math.max(0, height * (1 - Math.abs(x - center) / reach));

  const mintPixels = ['#3be08f', '#1fbf7c', '#7af0b8', '#2bb5a0'];
  const darkPixels = ['#0d5a50', '#0f6b5c', '#127a66', '#0b4a44'];

  const farPixels = buildDissolve(rand, farRidge, far, 900, 1200, peak(1180, 280, 74), mintPixels);
  const midPixels = buildDissolve(rand, midRidge, mid, 960, 1200, peak(1200, 240, 78), mintPixels);
  const frontPixels = buildDissolve(
    rand,
    frontRidge,
    [{ pts: frontPoly, fill: FLOOR }],
    1000,
    1200,
    peak(1200, 200, 82),
    darkPixels,
    { own: 28 },
  );

  // Subtle upward drifting pixels fanning toward top-right corner
  const drift: Pixel[] = [];
  for (let i = 0; i < 42; i++) {
    const u = rand() ** 1.3;
    const x = Math.round((860 + u * 330) / 8) * 8;
    const y = Math.round((16 + rand() * (135 - u * 55)) / 8) * 8;
    const size = pick(['8', '8', '12']) === '12' ? 12 : 8;
    drift.push({
      x,
      y,
      size,
      fill: pick(mintPixels),
      opacity: Number((0.22 + (1 - u) * 0.55).toFixed(2)),
    });
  }

  // Subtle pixel stars — quiet nod to astronomy
  const stars: Pixel[] = [
    { x: 310, y: 44, size: 4, fill: '#eafff5', opacity: 0.45 },
    { x: 422, y: 78, size: 3, fill: '#8fd9b8', opacity: 0.38 },
    { x: 518, y: 36, size: 4, fill: '#eafff5', opacity: 0.55 },
    { x: 644, y: 66, size: 3, fill: '#7af0b8', opacity: 0.42 },
    { x: 702, y: 28, size: 5, fill: '#eafff5', opacity: 0.6 },
    { x: 790, y: 54, size: 3, fill: '#8fd9b8', opacity: 0.4 },
    { x: 856, y: 24, size: 4, fill: '#eafff5', opacity: 0.52 },
    { x: 974, y: 48, size: 3, fill: '#7af0b8', opacity: 0.48 },
    { x: 1096, y: 30, size: 4, fill: '#eafff5', opacity: 0.58 },
    { x: 1158, y: 62, size: 3, fill: '#3be08f', opacity: 0.45 },
  ];

  return { far, mid, frontPoly, farPixels, midPixels, frontPixels, drift, stars };
}

const LANDSCAPE = generateLandscape();

const pointsAttr = (pts: Point[]) => pts.map(([x, y]) => `${x},${y.toFixed(1)}`).join(' ');

export const LandscapeGround: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`relative w-full overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 -32 ${W} ${H + 32}`}
        preserveAspectRatio="xMaxYMax meet"
        className="block w-full h-[220px] sm:h-[280px] md:h-[340px] lg:h-[380px] lg:landscape-mask"
      >
        <defs>
          <radialGradient id="landscape-mint-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#3be08f" stopOpacity="0.32" />
            <stop offset="0.55" stopColor="#1fbf7c" stopOpacity="0.1" />
            <stop offset="1" stopColor="#00B871" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="970" cy="145" rx="340" ry="180" fill="url(#landscape-mint-glow)" />

        <g shapeRendering="crispEdges">
          {LANDSCAPE.stars.map((s, i) => (
            <rect
              key={`star-${i}`}
              x={s.x}
              y={s.y}
              width={s.size}
              height={s.size}
              fill={s.fill}
              opacity={s.opacity}
            />
          ))}
          {LANDSCAPE.drift.map((p, i) => (
            <rect
              key={`drift-${i}`}
              x={p.x}
              y={p.y}
              width={p.size}
              height={p.size}
              fill={p.fill}
              opacity={p.opacity}
            />
          ))}
        </g>

        <g>
          {LANDSCAPE.far.map((t, i) => (
            <polygon key={`far-${i}`} points={pointsAttr(t.pts)} fill={t.fill} />
          ))}
        </g>
        <g shapeRendering="crispEdges">
          {LANDSCAPE.farPixels.map((p, i) => (
            <rect key={`farp-${i}`} x={p.x} y={p.y} width={p.size} height={p.size} fill={p.fill} />
          ))}
        </g>

        <g>
          {LANDSCAPE.mid.map((t, i) => (
            <polygon key={`mid-${i}`} points={pointsAttr(t.pts)} fill={t.fill} />
          ))}
        </g>
        <g shapeRendering="crispEdges">
          {LANDSCAPE.midPixels.map((p, i) => (
            <rect key={`midp-${i}`} x={p.x} y={p.y} width={p.size} height={p.size} fill={p.fill} />
          ))}
        </g>

        <polygon points={pointsAttr(LANDSCAPE.frontPoly)} fill={FLOOR} />
        <g shapeRendering="crispEdges">
          {LANDSCAPE.frontPixels.map((p, i) => (
            <rect
              key={`frontp-${i}`}
              x={p.x}
              y={p.y}
              width={p.size}
              height={p.size}
              fill={p.fill}
            />
          ))}
        </g>
        <rect x="0" y="316" width={W} height={H - 316} fill={FLOOR} />
      </svg>
    </div>
  );
};
