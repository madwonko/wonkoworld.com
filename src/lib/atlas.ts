import { isIsle, sites, type Layout, type Point, type RegionId, type Site } from "../data/sites";

type Rect = readonly [x: number, y: number, w: number, h: number];

type LayoutSpec = {
  width: number;
  /** First y coordinate of the map. The tall title sits above the map, not on it. */
  top: number;
  height: number;
  gridSize: number;
  nameSize: number;
  symbolScale: number;
  showKinds: boolean;
  continent: Point[];
  borders: Point[][];
  rivers: Point[][];
  /** Extra rectangles for peaks, because the Bandlands wrap around the east coast. */
  extraPeaks?: { rect: Rect; count: number };
  soundings: { rect: Rect; count: number }[];
  base: Point;
  /** Where sea routes to the isles set off, so they do not have to cross the mainland labels. */
  harbour: Point;
  /** The Campaign Isle. It has no routes: its places have no public road. */
  island: Point[];
  terrain: Record<Exclude<RegionId, "logic" | "travel" | "rpg">, { rect: Rect; count: number }>;
  regionLabels: { region: RegionId; path: string; size: number }[];
  /** "region" sets a place name in the region voice; plain labels name water. */
  waterLabels: { text: string; path: string; size: number; voice?: "region" }[];
  /** Areas of open map that terrain symbols must stay out of. */
  keepClear: Rect[];
};

const specs: Record<Layout, LayoutSpec> = {
  wide: {
    width: 1600,
    top: 0,
    height: 1000,
    gridSize: 200,
    nameSize: 26,
    symbolScale: 1,
    showKinds: true,
    continent: [
      [640, 120], [860, 70], [1120, 95], [1370, 80], [1520, 190], [1500, 400], [1530, 560], [1420, 722],
      [1190, 752], [1040, 765], [820, 800], [640, 720], [590, 560], [660, 430], [560, 300],
    ],
    borders: [
      [[1060, 40], [1040, 160], [985, 300], [1040, 435]],
      [[540, 440], [760, 405], [930, 430], [1040, 435]],
      [[1040, 435], [1000, 540], [990, 680], [950, 810]],
      [[1040, 435], [1180, 418], [1490, 462], [1500, 735]],
    ],
    rivers: [
      [[815, 572], [730, 585], [640, 612], [545, 640]],
      [[1405, 345], [1450, 395], [1505, 430], [1545, 470]],
    ],
    soundings: [
      { rect: [510, 790, 560, 190], count: 8 },
      { rect: [1240, 700, 330, 90], count: 4 },
      { rect: [1420, 930, 150, 50], count: 2 },
      { rect: [480, 40, 90, 240], count: 3 },
      { rect: [980, 930, 600, 40], count: 5 },
    ],
    base: [1040, 435],
    harbour: [1120, 738],
    island: [[515, 850], [640, 818], [800, 830], [950, 820], [1012, 860], [1008, 935], [880, 972], [680, 982], [525, 972]],
    terrain: {
      signal: { rect: [590, 110, 380, 255], count: 13 },
      bands: { rect: [1078, 100, 432, 300], count: 26 },
      fret: { rect: [600, 450, 380, 350], count: 90 },
      wired: { rect: [1005, 505, 490, 228], count: 0 },
    },
    regionLabels: [
      { region: "signal", path: "M 640 178 Q 820 136 1000 172", size: 27 },
      { region: "bands", path: "M 1120 150 Q 1290 124 1470 170", size: 27 },
      { region: "fret", path: "M 690 748 Q 840 782 1010 738", size: 27 },
      { region: "wired", path: "M 1200 478 Q 1350 468 1492 540", size: 25 },
      { region: "rpg", path: "M 610 852 Q 780 830 975 856", size: 24 },
    ],
    waterLabels: [
      { text: "The Sea of Unfinished Business", path: "M 52 706 Q 240 728 445 702", size: 21 },
      { text: "The Isles of Reasonable Doubt", path: "M 1300 932 Q 1440 922 1590 934", size: 15.5, voice: "region" },
      { text: "The Slow Isle", path: "M 1370 838 Q 1450 848 1545 834", size: 15.5, voice: "region" },
      { text: "Bay of Bugs", path: "M 470 410 Q 545 395 625 420", size: 21 },
    ],
    keepClear: [
      [630, 125, 390, 70], [1110, 110, 380, 70], [680, 722, 335, 62], [1196, 452, 300, 72], [985, 400, 200, 60],
    ],
  },
  tall: {
    width: 800,
    top: 390,
    height: 1872,
    gridSize: 200,
    nameSize: 29,
    symbolScale: 1.25,
    showKinds: false,
    continent: [
      [70, 520], [300, 440], [560, 455], [745, 560], [760, 850], [730, 1090], [610, 1270], [330, 1320],
      [110, 1240], [45, 1000], [85, 790], [40, 640],
    ],
    borders: [
      [[420, 410], [392, 620], [432, 760], [410, 875]],
      [[10, 835], [130, 810], [270, 815], [410, 875]],
      [[410, 875], [290, 1030], [270, 1190], [290, 1340]],
      [[410, 875], [590, 925], [800, 985]],
    ],
    extraPeaks: { rect: [610, 860, 140, 65], count: 3 },
    rivers: [[[275, 1115], [200, 1120], [120, 1118], [40, 1135]]],
    soundings: [
      { rect: [40, 1320, 720, 40], count: 3 },
      { rect: [560, 1450, 200, 90], count: 3 },
      { rect: [40, 1450, 180, 90], count: 2 },
    ],
    base: [410, 875],
    harbour: [380, 1315],
    island: [[60, 1670], [300, 1650], [560, 1660], [745, 1690], [750, 1860], [640, 1950], [300, 1960], [90, 1930], [45, 1780]],
    terrain: {
      signal: { rect: [55, 480, 325, 350], count: 8 },
      bands: { rect: [440, 470, 315, 385], count: 14 },
      fret: { rect: [55, 890, 225, 425], count: 34 },
      wired: { rect: [290, 1255, 400, 45], count: 0 },
    },
    regionLabels: [
      { region: "signal", path: "M 72 555 Q 230 490 396 505", size: 25 },
      { region: "bands", path: "M 424 496 Q 590 490 735 590", size: 25 },
      { region: "fret", path: "M 85 1238 Q 210 1282 345 1258", size: 25 },
      { region: "wired", path: "M 442 978 Q 600 955 752 1022", size: 24 },
      { region: "rpg", path: "M 120 1715 Q 400 1668 695 1722", size: 25 },
    ],
    waterLabels: [
      { text: "The Sea of Unfinished Business", path: "M 90 1576 Q 410 1631 720 1571", size: 28 },
      { text: "The Isles of Reasonable Doubt", path: "M 24 1541 Q 205 1555 410 1537", size: 19, voice: "region" },
      { text: "The Slow Isle", path: "M 455 1442 Q 560 1454 700 1440", size: 19, voice: "region" },
    ],
    keepClear: [
      [60, 490, 340, 75], [420, 485, 320, 72], [610, 555, 135, 40], [80, 1222, 262, 62], [438, 950, 318, 75], [365, 830, 190, 60],
    ],
  },
};

const atOf = (slug: string, layout: Layout) => sites.find((site) => site.slug === slug)!.at[layout];

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Midpoint displacement: turns a few control points into a surveyed-looking line. */
function roughen(points: readonly Point[], rng: () => number, closed: boolean, rounds = 5, spread = 0.2): Point[] {
  let line = [...points];
  for (let round = 0; round < rounds; round++) {
    const next: Point[] = [];
    const segments = closed ? line.length : line.length - 1;
    for (let i = 0; i < segments; i++) {
      const [ax, ay] = line[i];
      const [bx, by] = line[(i + 1) % line.length];
      const dx = bx - ax;
      const dy = by - ay;
      const push = (rng() - 0.5) * spread;
      next.push(line[i], [(ax + bx) / 2 - dy * push, (ay + by) / 2 + dx * push]);
    }
    if (!closed) next.push(line[line.length - 1]);
    line = next;
  }
  return line;
}

const toPath = (points: readonly Point[], closed: boolean) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("") + (closed ? "Z" : "");

function insidePolygon([x, y]: Point, polygon: readonly Point[]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const insideRect = ([x, y]: Point, [rx, ry, rw, rh]: Rect) => x >= rx && x <= rx + rw && y >= ry && y <= ry + rh;

const glyphs = {
  mast: (x: number, y: number, k: number) =>
    `M${x} ${y - 13 * k}V${y + 6 * k}M${x - 5 * k} ${y + 6 * k}L${x} ${y - 6 * k}L${x + 5 * k} ${y + 6 * k}` +
    `M${x - 7 * k} ${y - 17 * k}A10 10 0 0 0 ${x - 7 * k} ${y - 9 * k}M${x + 7 * k} ${y - 17 * k}A10 10 0 0 1 ${x + 7 * k} ${y - 9 * k}`,
  peak: (x: number, y: number, k: number) =>
    `M${x - 13 * k} ${y + 6 * k}L${x - 3 * k} ${y - 9 * k}L${x + 2 * k} ${y - k}L${x + 5 * k} ${y - 5 * k}L${x + 13 * k} ${y + 6 * k}` +
    `M${x - k} ${y - 4 * k}L${x + k} ${y + 5 * k}M${x + 3 * k} ${y - 2 * k}L${x + 5 * k} ${y + 5 * k}M${x + 7 * k} ${y - k}L${x + 9 * k} ${y + 5 * k}`,
  tower: (x: number, y: number, k: number) =>
    `M${x - 6 * k} ${y + 6 * k}V${y - 8 * k}H${x - 3 * k}V${y - 5 * k}H${x - k}V${y - 8 * k}H${x + k}V${y - 5 * k}H${x + 3 * k}V${y - 8 * k}H${x + 6 * k}V${y + 6 * k}ZM${x - 2 * k} ${y + 6 * k}V${y + k}H${x + 2 * k}V${y + 6 * k}`,
  scales: (x: number, y: number, k: number) =>
    `M${x} ${y - 9 * k}V${y + 8 * k}M${x - 5 * k} ${y + 8 * k}H${x + 5 * k}M${x - 11 * k} ${y - 6 * k}H${x + 11 * k}M${x - 11 * k} ${y - 6 * k}L${x - 15 * k} ${y + 2 * k}H${x - 7 * k}ZM${x + 11 * k} ${y - 6 * k}L${x + 7 * k} ${y + 2 * k}H${x + 15 * k}Z`,
  boat: (x: number, y: number, k: number) =>
    `M${x - 11 * k} ${y + 3 * k}H${x + 11 * k}L${x + 7 * k} ${y + 8 * k}H${x - 7 * k}ZM${x} ${y + 3 * k}V${y - 11 * k}L${x + 9 * k} ${y}H${x}`,
  tree: (x: number, y: number, k: number) =>
    `M${x} ${y - 10 * k}L${x - 5 * k} ${y + 2 * k}H${x + 5 * k}ZM${x} ${y + 2 * k}V${y + 6 * k}`,
};

const KIND_SCALE = 0.72;

function labelBox(site: Site, layout: Layout) {
  const spec = specs[layout];
  const [x, y] = site.at[layout];
  const textX = x + (isIsle(site) ? (layout === "wide" ? 38 : 44) : 16);
  const hasKind = Boolean(spec.showKinds && site.kind);
  const nameWidth = site.name.length * spec.nameSize * (site.status === "survey" ? 0.38 : 0.5);
  const kindWidth = hasKind ? (site.kind ?? "").length * spec.nameSize * KIND_SCALE * 0.44 : 0;
  const width = textX - x + Math.max(nameWidth, kindWidth) + 26;
  const height = Math.max(hasKind ? spec.nameSize * 2.25 : spec.nameSize * 1.45, layout === "tall" ? 54 : 0);
  const top = hasKind ? y - spec.nameSize * 0.85 : y - height / 2;
  const box: Rect = [x - 16, top, width, height];
  return { box, textX, hasKind, kindSize: spec.nameSize * KIND_SCALE, kindY: y + spec.nameSize * 1.2 };
}

const pad = ([x, y, w, h]: Rect, by: number): Rect => [x - by, y - by, w + by * 2, h + by * 2];

function scatter(
  rect: Rect,
  count: number,
  spacing: number,
  ok: (p: Point) => boolean,
  rng: () => number,
): Point[] {
  const found: Point[] = [];
  for (let attempt = 0; attempt < count * 80 && found.length < count; attempt++) {
    const p: Point = [Math.round(rect[0] + rng() * rect[2]), Math.round(rect[1] + rng() * rect[3])];
    if (ok(p) && found.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > spacing)) found.push(p);
  }
  return found;
}

function telegraphLines(rect: Rect, k: number, ok: (p: Point) => boolean) {
  const step = 44 * k;
  let d = "";
  for (let y = rect[1] + 12 * k; y < rect[1] + rect[3]; y += 50 * k) {
    for (let x = rect[0] + 10; x < rect[0] + rect[2]; x += step) {
      const top = y - 10 * k;
      const links = ok([x + step, y]);
      const linkedBack = x - step >= rect[0] && ok([x - step, y]);
      if (!ok([x, y]) || (!links && !linkedBack)) continue;
      d += `M${x} ${y + 6 * k}V${top}M${x - 5 * k} ${top}H${x + 5 * k}`;
      if (links) d += `M${x} ${top}Q${x + step / 2} ${top + 7 * k} ${x + step} ${top}`;
    }
  }
  return d;
}

/** Builds one layout of the map. Everything here is deterministic, so builds are stable. */
export function buildMap(layout: Layout) {
  const spec = specs[layout];
  const rng = mulberry32(layout === "wide" ? 1977 : 2112);

  const coast = roughen(spec.continent, rng, true);
  const isles = sites
    .filter(isIsle)
    .map((site) => {
      const [x, y] = site.at[layout];
      const r = layout === "wide" ? 27 : 33;
      const seedShape: Point[] = [
        [x - r, y - r * 0.4], [x - r * 0.2, y - r * 0.9], [x + r * 0.8, y - r * 0.5], [x + r, y + r * 0.4], [x, y + r * 0.8], [x - r * 0.8, y + r * 0.6],
      ];
      return roughen(seedShape, rng, true, 3, 0.26);
    });

  const island = roughen(spec.island, mulberry32(1983), true, 4, 0.14);

  const clear = [...spec.keepClear, ...sites.map((site) => pad(labelBox(site, layout).box, 18))];
  const canDraw = (p: Point) => insidePolygon(p, coast) && !clear.some((rect) => insideRect(p, rect));
  const inland = (p: Point) => canDraw(p) && canDraw([p[0] - 14, p[1]]) && canDraw([p[0] + 14, p[1]]) && canDraw([p[0], p[1] + 12]);

  const nearClear = [...spec.keepClear, ...sites.map((site) => pad(labelBox(site, layout).box, 5))];
  const wireClear = (p: Point) =>
    [p, [p[0] - 10, p[1]] as Point, [p[0] + 10, p[1]] as Point, [p[0], p[1] + 8] as Point, [p[0], p[1] - 14] as Point].every(
      (q) => insidePolygon(q, coast) && !nearClear.some((rect) => insideRect(q, rect)),
    );
  const k = spec.symbolScale;
  const roadToHarbour = curveBetween(spec.base, spec.harbour, layout);
  const glyphRun = (glyph: keyof typeof glyphs, points: Point[]) => points.map(([x, y]) => glyphs[glyph](x, y, k)).join("");

  return {
    ...spec,
    layout,
    coastPath: toPath(coast, true),
    landPath: [coast, ...isles, island].map((shape) => toPath(shape, true)).join(""),
    borderPaths: spec.borders.map((line) => toPath(roughen(line, rng, false, 4, 0.1), false)),
    terrainPaths: {
      masts: glyphRun("mast", scatter(spec.terrain.signal.rect, spec.terrain.signal.count, 62 * k, inland, rng)),
      peaks: glyphRun("peak", [
        ...scatter(spec.terrain.bands.rect, spec.terrain.bands.count, 38 * k, inland, rng),
        ...(spec.extraPeaks ? scatter(spec.extraPeaks.rect, spec.extraPeaks.count, 38 * k, inland, rng) : []),
      ]),
      trees: glyphRun("tree", scatter(spec.terrain.fret.rect, spec.terrain.fret.count, 19 * k, inland, rng)),
      wires: telegraphLines(spec.terrain.wired.rect, k, (p) => wireClear(p)),
    },
    columns: Array.from({ length: Math.ceil(spec.width / spec.gridSize) }, (_, i) => i),
    rows: Array.from({ length: Math.ceil(spec.height / spec.gridSize) }, (_, i) => i),
    routes: sites.filter((site) => site.region !== "rpg").map((site) => ({ slug: site.slug, d: routeTo(site, layout, roadToHarbour) })),
    riverPaths: spec.rivers.map((line) => toPath(roughen(line, rng, false, 4, 0.16), false)),
    roadPaths: sites
      .filter((site) => site.href && !isIsle(site))
      .map((site) => curveBetween(spec.base, site.at[layout], layout, site))
      .concat(roadToHarbour),
    seaLanes: sites
      .filter((site) => site.href && isIsle(site))
      .map((site) => curveBetween(spec.harbour, site.at[layout], layout, site)),
    islandPath: toPath(island, true),
    islandTowers: glyphRun(
      "tower",
      scatter(layout === "wide" ? [860, 942, 130, 18] : [460, 1905, 220, 25], 3, 40, (p) => insidePolygon(p, island), rng),
    ),
    seaMarks: {
      scales: layout === "wide" ? glyphs.scales(1530, 900, 1) : glyphs.scales(356, 1400, 1.25),
      boat: layout === "wide" ? glyphs.boat(1558, 782, 1) : glyphs.boat(730, 1388, 1.25),
    },
    soundings: soundings(
      spec,
      [coast, ...isles, island],
      [
        ...clear,
        [0, 0, layout === "wide" ? 505 : 0, spec.top + spec.height],
        ...(layout === "wide"
          ? ([[480, 850, 640, 125], [1150, 925, 450, 75], [420, 0, 100, 60], [1360, 815, 190, 45], [1495, 880, 70, 40], [1300, 910, 290, 40], [1535, 750, 50, 55]] as Rect[])
          : ([[40, 1550, 720, 90], [340, 2210, 460, 50], [30, 1420, 720, 45], [30, 1510, 390, 45], [320, 1370, 70, 50], [700, 1365, 60, 50]] as Rect[])),
      ],
      rng,
    ),
    labels: Object.fromEntries(sites.map((site) => [site.slug, labelBox(site, layout)])),
  };
}

/** Finds the shortest single curve between two points that crosses no label, trying waypoints across the map. */
function curveBetween(from: Point, to: Point, layout: Layout, site?: Site) {
  const spec = specs[layout];
  const [ax, ay] = from;
  const [bx, by] = to;
  const base = spec.base;
  const blocked: Rect[] = [
    ...sites.filter((other) => other.region !== "rpg").flatMap((other) => {
      const label = labelBox(other, layout);
      const [x, y] = other.at[layout];
      // Tall hit boxes are taller than their text; routes only need to clear the text.
      const box: Rect = label.hasKind ? label.box : [label.box[0], y - spec.nameSize * 0.72, label.box[2], spec.nameSize * 1.45];
      const shore: Rect[] = isIsle(other) && other !== site ? [[x - 34, y - 34, 68, 68]] : [];
      return [other === site ? ([box[0] + 26, box[1], box[2] - 26, box[3]] as Rect) : box, ...shore];
    }),
    [base[0] + 8, base[1] - 34, 150, 30],
    ...spec.keepClear.filter((rect) => !insideRect(base, rect)),
    ...(layout === "wide" ? ([[0, 0, 500, spec.height]] as Rect[]) : []),
  ];
  let best = { hits: Infinity, length: Infinity, d: "" };
  for (let wx = 20; wx < spec.width; wx += 20) {
    for (let wy = spec.top + 20; wy < spec.top + spec.height; wy += 20) {
      // Control point that makes the curve pass through (wx, wy) at its midpoint.
      const cx = 2 * wx - (ax + bx) / 2;
      const cy = 2 * wy - (ay + by) / 2;
      let hits = 0;
      let length = 0;
      let last: Point = [ax, ay];
      for (let t = 0.02; t < 1; t += 0.02) {
        const u = 1 - t;
        const p: Point = [u * u * ax + 2 * u * t * cx + t * t * bx, u * u * ay + 2 * u * t * cy + t * t * by];
        if (blocked.some((rect) => insideRect(p, rect))) hits++;
        length += Math.hypot(p[0] - last[0], p[1] - last[1]);
        last = p;
      }
      if (hits < best.hits || (hits === best.hits && length < best.length)) {
        best = { hits, length, d: `M${ax} ${ay}Q${cx} ${cy} ${bx} ${by}` };
      }
    }
  }
  const name = site?.slug ?? "harbour";
  if (best.hits > 0) console.warn(`[atlas] ${layout} route to ${name} crosses a label`);
  const straight = Math.hypot(bx - ax, by - ay);
  if (straight > 150 && best.length > straight * 1.6) console.warn(`[atlas] ${layout} route to ${name} takes a long detour`);
  return best.d;
}

/** Land places get one curve from survey base. Isles go by road to the harbour, then by sea. */
function routeTo(site: Site, layout: Layout, roadToHarbour: string) {
  const spec = specs[layout];
  if (!isIsle(site)) return curveBetween(spec.base, site.at[layout], layout, site);
  return roadToHarbour + curveBetween(spec.harbour, site.at[layout], layout, site).replace(/^M[^Q]+/, "");
}

function soundings(spec: LayoutSpec, land: readonly Point[][], clear: Rect[], rng: () => number) {
  const nearLand = (p: Point) => land.some((shape) => shape.some(([x, y]) => Math.hypot(x - p[0], y - p[1]) < 74));
  const inset = 48;
  const onSheet = ([x, y]: Point) => x > inset && x < spec.width - inset && y > spec.top + inset && y < spec.top + spec.height - inset;
  const ok = (p: Point) => onSheet(p) && !nearLand(p) && !clear.some((rect) => insideRect(p, rect)) && !land.some((shape) => insidePolygon(p, shape));
  return spec.soundings.flatMap(({ rect, count }) =>
    scatter(rect, count, 55, ok, rng).map(([x, y]) => ({ x, y, depth: 3 + Math.floor(rng() * 27) })),
  );
}

/** A small terrain symbol for gazetteer headings, centred on 0,0. */
export function regionGlyph(region: RegionId) {
  if (region === "logic") return { d: glyphs.scales(0, 1, 0.9), fill: false };
  if (region === "travel") return { d: glyphs.boat(0, 1, 1.1), fill: false };
  if (region === "rpg") return { d: glyphs.tower(0, 0, 1.2), fill: false };
  if (region === "fret") return { d: glyphs.tree(-8, 2, 1.1) + glyphs.tree(7, 3, 1.3), fill: true };
  if (region === "signal") return { d: glyphs.mast(0, 4, 1.1), fill: false };
  if (region === "bands") return { d: glyphs.peak(0, 2, 1.2), fill: false };
  return { d: "M-11 8V-8M-16-8H-6M11 8V-8M6-8H16M-11-8Q0 0 11-8", fill: false };
}

export function gridRef(site: Site, layout: Layout) {
  const [x, y] = site.at[layout];
  const size = specs[layout].gridSize;
  return `${String.fromCharCode(65 + Math.floor(x / size))}${Math.floor((y - specs[layout].top) / size) + 1}`;
}
