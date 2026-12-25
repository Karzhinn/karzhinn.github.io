/** The algorithms behind the Lab demos. No DOM here, so they can be checked on their own. */

export type Point = { x: number; y: number; label: number };
export type XY = { x: number; y: number };

/** Small seeded generator, so every visitor starts from the same picture. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A roughly normal spread of points around a centre. */
export function cloud(random: () => number, cx: number, cy: number, spread: number, n: number, label: number): Point[] {
  return Array.from({ length: n }, () => {
    const r = spread * Math.sqrt(-2 * Math.log(1 - random()));
    const angle = 2 * Math.PI * random();
    /* Kept inside the 12 by 9 area the demos draw. */
    const clamp = (v: number, max: number) => Math.min(max - 0.3, Math.max(0.3, v));
    return { x: clamp(cx + r * Math.cos(angle), 12), y: clamp(cy + r * Math.sin(angle), 9), label };
  });
}

/* ---------- gradient descent ---------- */

export type Curve = { f: (x: number) => number; slope: (x: number) => number };

export const curves: Record<'bowl' | 'bumps', Curve> = {
  bowl: { f: (x) => 0.25 * x * x, slope: (x) => 0.5 * x },
  bumps: {
    f: (x) => 0.12 * x * x + Math.sin(2 * x) + 1.2,
    slope: (x) => 0.24 * x + 2 * Math.cos(2 * x),
  },
};

export const descend = (x: number, rate: number, curve: Curve) => x - rate * curve.slope(x);

/* ---------- k-nearest neighbours ---------- */

export type Metric = 'euclidean' | 'manhattan';

export const distance = (a: XY, b: XY, metric: Metric = 'euclidean') =>
  metric === 'euclidean' ? Math.hypot(a.x - b.x, a.y - b.y) : Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

export function knn(points: Point[], query: XY, k: number, metric: Metric = 'euclidean', weighted = false) {
  const neighbours = points
    .map((point) => ({ point, d: distance(point, query, metric) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, k);
  const votes = [0, 0];
  for (const { point, d } of neighbours) votes[point.label] += weighted ? 1 / Math.max(d, 1e-6) : 1;
  /* A drawn vote goes to the closest neighbour's class. */
  const tie = Math.abs(votes[0] - votes[1]) < 1e-9;
  const winner = tie ? neighbours[0].point.label : votes[0] > votes[1] ? 0 : 1;
  return { neighbours, votes, winner, tie };
}

/* ---------- k-means ---------- */

const squared = (a: XY, b: XY) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

export function assign(points: XY[], centroids: XY[]) {
  return points.map((p) => {
    let best = 0;
    for (let i = 1; i < centroids.length; i++) if (squared(p, centroids[i]) < squared(p, centroids[best])) best = i;
    return best;
  });
}

/** Moves each centroid to the average of its points. An empty one stays put. */
export function recentre(points: XY[], labels: number[], centroids: XY[]): XY[] {
  return centroids.map((c, i) => {
    const own = points.filter((_, j) => labels[j] === i);
    if (!own.length) return c;
    return { x: own.reduce((s, p) => s + p.x, 0) / own.length, y: own.reduce((s, p) => s + p.y, 0) / own.length };
  });
}

export const wcss = (points: XY[], labels: number[], centroids: XY[]) =>
  points.reduce((sum, p, i) => sum + squared(p, centroids[labels[i]]), 0);

/** k-means++: later starting centroids tend to be far from the ones already chosen. */
export function seedCentroids(points: XY[], k: number, random: () => number): XY[] {
  const centroids: XY[] = [points[Math.floor(random() * points.length)]];
  while (centroids.length < k) {
    const weights = points.map((p) => Math.min(...centroids.map((c) => squared(p, c))));
    let target = random() * weights.reduce((a, b) => a + b, 0);
    let index = 0;
    while (index < points.length - 1 && (target -= weights[index]) > 0) index++;
    centroids.push(points[index]);
  }
  return centroids.map(({ x, y }) => ({ x, y }));
}

/** Lowest within-cluster sum of squares over several starts. Used for the elbow chart. */
export function bestWcss(points: XY[], k: number, random: () => number, starts = 8) {
  let best = Infinity;
  for (let s = 0; s < starts; s++) {
    let centroids = seedCentroids(points, k, random);
    for (let i = 0; i < 40; i++) centroids = recentre(points, assign(points, centroids), centroids);
    best = Math.min(best, wcss(points, assign(points, centroids), centroids));
  }
  return best;
}

/* ---------- decision tree (CART with Gini impurity) ---------- */

export function gini(labels: number[]) {
  if (!labels.length) return 0;
  const counts = new Map<number, number>();
  for (const label of labels) counts.set(label, (counts.get(label) ?? 0) + 1);
  return 1 - [...counts.values()].reduce((s, n) => s + (n / labels.length) ** 2, 0);
}

export type TreeNode = {
  counts: [number, number];
  label: number;
  gini: number;
  split?: { feature: 'x' | 'y'; threshold: number; left: TreeNode; right: TreeNode };
};

export function bestSplit(points: Point[]) {
  let best: { feature: 'x' | 'y'; threshold: number; score: number } | null = null;
  for (const feature of ['x', 'y'] as const) {
    const values = [...new Set(points.map((p) => p[feature]))].sort((a, b) => a - b);
    for (let i = 1; i < values.length; i++) {
      const threshold = (values[i - 1] + values[i]) / 2;
      const left = points.filter((p) => p[feature] <= threshold).map((p) => p.label);
      const right = points.filter((p) => p[feature] > threshold).map((p) => p.label);
      const score = (left.length * gini(left) + right.length * gini(right)) / points.length;
      if (!best || score < best.score - 1e-12) best = { feature, threshold, score };
    }
  }
  return best;
}

export function buildTree(points: Point[], maxDepth: number): TreeNode {
  const ones = points.filter((p) => p.label === 1).length;
  const node: TreeNode = {
    counts: [points.length - ones, ones],
    label: ones > points.length - ones ? 1 : 0,
    gini: gini(points.map((p) => p.label)),
  };
  if (maxDepth === 0 || node.gini === 0) return node;
  const split = bestSplit(points);
  if (!split) return node;
  node.split = {
    feature: split.feature,
    threshold: split.threshold,
    left: buildTree(points.filter((p) => p[split.feature] <= split.threshold), maxDepth - 1),
    right: buildTree(points.filter((p) => p[split.feature] > split.threshold), maxDepth - 1),
  };
  return node;
}

/** The nodes a point passes through, root first. */
export function treePath(root: TreeNode, p: XY): TreeNode[] {
  const path = [root];
  let node = root;
  while (node.split) {
    node = p[node.split.feature] <= node.split.threshold ? node.split.left : node.split.right;
    path.push(node);
  }
  return path;
}
