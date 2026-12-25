/** Algorithms for the second batch of Lab demos. No DOM here, so they can be checked on their own. */
import type { XY } from './algorithms.ts';

/* ---------- linear and polynomial regression ---------- */

/** Ordinary least squares for y = intercept + slope * x. */
export function ols(points: XY[]) {
  const n = points.length;
  const mx = points.reduce((s, p) => s + p.x, 0) / n;
  const my = points.reduce((s, p) => s + p.y, 0) / n;
  const sxx = points.reduce((s, p) => s + (p.x - mx) ** 2, 0);
  const sxy = points.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0);
  const slope = sxx === 0 ? 0 : sxy / sxx;
  return { slope, intercept: my - slope * mx };
}

export const mse = (points: XY[], f: (x: number) => number) =>
  points.reduce((s, p) => s + (p.y - f(p.x)) ** 2, 0) / points.length;

export const rSquared = (points: XY[], f: (x: number) => number) => {
  const my = points.reduce((s, p) => s + p.y, 0) / points.length;
  const total = points.reduce((s, p) => s + (p.y - my) ** 2, 0);
  return total === 0 ? 1 : 1 - (mse(points, f) * points.length) / total;
};

/** Solves a small linear system by Gaussian elimination with partial pivoting. */
function solve(matrix: number[][], vector: number[]) {
  const n = vector.length;
  const a = matrix.map((row, i) => [...row, vector[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) if (Math.abs(a[r][col]) > Math.abs(a[pivot][col])) pivot = r;
    [a[col], a[pivot]] = [a[pivot], a[col]];
    for (let r = col + 1; r < n; r++) {
      const factor = a[r][col] / a[col][col];
      for (let c = col; c <= n; c++) a[r][c] -= factor * a[col][c];
    }
  }
  const x = new Array<number>(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let sum = a[r][n];
    for (let c = r + 1; c < n; c++) sum -= a[r][c] * x[c];
    x[r] = sum / a[r][r];
  }
  return x;
}

/**
 * Least-squares polynomial of the given degree. x is rescaled to [-1, 1] first, which keeps
 * high degrees numerically stable; a tiny ridge term covers the case of more terms than points.
 */
export function polyfit(points: XY[], degree: number, [lo, hi]: [number, number]) {
  const scale = (x: number) => (2 * (x - lo)) / (hi - lo) - 1;
  const terms = degree + 1;
  const gram = Array.from({ length: terms }, () => new Array<number>(terms).fill(0));
  const rhs = new Array<number>(terms).fill(0);
  for (const p of points) {
    const u = scale(p.x);
    const row = Array.from({ length: terms }, (_, i) => u ** i);
    for (let i = 0; i < terms; i++) {
      rhs[i] += row[i] * p.y;
      for (let j = 0; j < terms; j++) gram[i][j] += row[i] * row[j];
    }
  }
  for (let i = 0; i < terms; i++) gram[i][i] += 1e-8;
  const c = solve(gram, rhs);
  return (x: number) => c.reduce((s, ci, i) => s + ci * scale(x) ** i, 0);
}

/* ---------- logistic regression ---------- */

export const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

export type Labelled = { x: number; label: number };

export function logLoss(data: Labelled[], w: number, b: number) {
  const eps = 1e-12;
  return (
    data.reduce((s, d) => {
      const p = sigmoid(w * d.x + b);
      return s - (d.label ? Math.log(p + eps) : Math.log(1 - p + eps));
    }, 0) / data.length
  );
}

/** One batch gradient descent step on the log loss. */
export function logisticStep(data: Labelled[], w: number, b: number, rate: number) {
  let gw = 0;
  let gb = 0;
  for (const d of data) {
    const error = sigmoid(w * d.x + b) - d.label;
    gw += error * d.x;
    gb += error;
  }
  return { w: w - (rate * gw) / data.length, b: b - (rate * gb) / data.length };
}

export function confusion(data: Labelled[], w: number, b: number, threshold: number) {
  const m = { tp: 0, fp: 0, tn: 0, fn: 0 };
  for (const d of data) {
    const predicted = sigmoid(w * d.x + b) >= threshold ? 1 : 0;
    if (predicted && d.label) m.tp++;
    else if (predicted) m.fp++;
    else if (d.label) m.fn++;
    else m.tn++;
  }
  return m;
}

/* ---------- DBSCAN ---------- */

export type Kind = 'core' | 'border' | 'noise';

/** `order` lists points in the sequence the clusters grow, so a demo can replay it. */
export function dbscan(points: XY[], eps: number, minPts: number) {
  const n = points.length;
  const near = points.map((p) => points.flatMap((q, j) => (Math.hypot(p.x - q.x, p.y - q.y) <= eps ? [j] : [])));
  const core = near.map((list) => list.length >= minPts);
  const labels = new Array<number>(n).fill(-1);
  const order: number[] = [];
  let clusters = 0;
  for (let i = 0; i < n; i++) {
    if (labels[i] !== -1 || !core[i]) continue;
    const queue = [i];
    labels[i] = clusters;
    order.push(i);
    for (let q = 0; q < queue.length; q++) {
      if (!core[queue[q]]) continue;
      for (const j of near[queue[q]]) {
        if (labels[j] !== -1) continue;
        labels[j] = clusters;
        order.push(j);
        queue.push(j);
      }
    }
    clusters++;
  }
  const kinds: Kind[] = labels.map((label, i) => (core[i] ? 'core' : label >= 0 ? 'border' : 'noise'));
  return { labels, kinds, clusters, order, neighbours: near };
}

/* ---------- hierarchical clustering ---------- */

export type Linkage = 'single' | 'complete' | 'average' | 'ward';
export type Merge = { a: number; b: number; height: number; size: number };

const d2 = (a: XY, b: XY) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
const mean = (m: XY[]) => ({ x: m.reduce((s, p) => s + p.x, 0) / m.length, y: m.reduce((s, p) => s + p.y, 0) / m.length });

/** The cost of joining two groups. For Ward it is the rise in the sum of squared errors. */
export function groupDistance(a: XY[], b: XY[], linkage: Linkage) {
  if (linkage === 'ward') return ((a.length * b.length) / (a.length + b.length)) * d2(mean(a), mean(b));
  const all = a.flatMap((p) => b.map((q) => Math.sqrt(d2(p, q))));
  if (linkage === 'single') return Math.min(...all);
  if (linkage === 'complete') return Math.max(...all);
  return all.reduce((s, v) => s + v, 0) / all.length;
}

/** Bottom-up merging. Groups 0..n-1 are the points; each merge creates the next id. */
export function agglomerate(points: XY[], linkage: Linkage): Merge[] {
  const members = new Map<number, number[]>(points.map((_, i) => [i, [i]]));
  const merges: Merge[] = [];
  let next = points.length;
  while (members.size > 1) {
    let best: { a: number; b: number; cost: number } | null = null;
    const ids = [...members.keys()];
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const cost = groupDistance(
          members.get(ids[i])!.map((k) => points[k]),
          members.get(ids[j])!.map((k) => points[k]),
          linkage,
        );
        if (!best || cost < best.cost) best = { a: ids[i], b: ids[j], cost };
      }
    }
    const { a, b, cost } = best!;
    const joined = [...members.get(a)!, ...members.get(b)!];
    members.delete(a);
    members.delete(b);
    members.set(next, joined);
    merges.push({ a, b, height: linkage === 'ward' ? Math.sqrt(2 * cost) : cost, size: joined.length });
    next++;
  }
  return merges;
}

/** Group number for each point after stopping with `k` groups left. */
export function cut(merges: Merge[], n: number, k: number) {
  const parent = Array.from({ length: n + merges.length }, (_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  merges.slice(0, Math.max(0, n - k)).forEach((m, i) => {
    parent[find(m.a)] = n + i;
    parent[find(m.b)] = n + i;
  });
  const roots = new Map<number, number>();
  return Array.from({ length: n }, (_, i) => {
    const r = find(i);
    if (!roots.has(r)) roots.set(r, roots.size);
    return roots.get(r)!;
  });
}

/** Left-to-right order of the points under the final merge, so dendrogram branches don't cross. */
export function leafOrder(merges: Merge[], n: number) {
  const walk = (id: number): number[] => (id < n ? [id] : [...walk(merges[id - n].a), ...walk(merges[id - n].b)]);
  return walk(n + merges.length - 1);
}

/* ---------- activation functions ---------- */

export type Activation = { name: string; f: (z: number) => number; slope: (z: number) => number; note: string };

export const activations: Record<string, Activation> = {
  sigmoid: {
    name: 'Sigmoid',
    f: sigmoid,
    slope: (z) => sigmoid(z) * (1 - sigmoid(z)),
    note: 'Squeezes any number into 0 to 1, so it reads as a probability. The slope almost vanishes at both ends.',
  },
  tanh: {
    name: 'tanh',
    f: Math.tanh,
    slope: (z) => 1 - Math.tanh(z) ** 2,
    note: 'Like sigmoid, but centred on 0 and ranging from -1 to 1.',
  },
  relu: {
    name: 'ReLU',
    f: (z) => Math.max(0, z),
    slope: (z) => (z > 0 ? 1 : 0),
    note: 'Passes positive numbers through and blocks negatives. Cheap, and the usual choice for hidden layers.',
  },
  leaky: {
    name: 'Leaky ReLU',
    f: (z) => (z > 0 ? z : 0.1 * z),
    slope: (z) => (z > 0 ? 1 : 0.1),
    note: 'Lets a small amount through for negatives, so a neuron can never go completely silent.',
  },
  elu: {
    name: 'ELU',
    f: (z) => (z > 0 ? z : Math.exp(z) - 1),
    slope: (z) => (z > 0 ? 1 : Math.exp(z)),
    note: 'Smooth for negatives, which can make training steadier.',
  },
};

export function softmax(logits: number[]) {
  const top = Math.max(...logits);
  const e = logits.map((v) => Math.exp(v - top));
  const total = e.reduce((s, v) => s + v, 0);
  return e.map((v) => v / total);
}

/* ---------- demo data ---------- */

import { cloud, rng, type Point } from './algorithms.ts';

/** A smooth pattern with noise, split into points to fit and points held back. */
export function polyData(seed: number) {
  const r = rng(seed);
  const noise = () => (r() + r() + r() - 1.5) * 1.3;
  const truth = (x: number) => 5 + 2.6 * Math.sin(0.62 * x + 0.4);
  const make = (n: number) =>
    Array.from({ length: n }, (_, i) => {
      const x = 0.4 + (9.2 * (i + r() * 0.6)) / n;
      return { x, y: Math.min(9.5, Math.max(0.5, truth(x) + noise())) };
    });
  return { train: make(12), valid: make(24), truth };
}

export type Shape = 'moons' | 'blobs' | 'rings';

/** Point sets for DBSCAN, with the settings that suit each one. */
export function shapes(kind: Shape): { points: XY[]; eps: number; minPts: number } {
  const r = rng(2);
  const jitter = (s: number) => (r() + r() + r() - 1.5) * s;
  if (kind === 'moons') {
    const points = Array.from({ length: 110 }, (_, i) => {
      const a = (Math.PI * (i % 55)) / 54;
      return i < 55
        ? { x: 4.5 + 3 * Math.cos(a) + jitter(0.22), y: 3.2 + 3 * Math.sin(a) + jitter(0.22) }
        : { x: 7.5 + 3 * Math.cos(a) + jitter(0.22), y: 5 - 3 * Math.sin(a) + jitter(0.22) };
    });
    return { points, eps: 0.6, minPts: 4 };
  }
  if (kind === 'rings') {
    const points = Array.from({ length: 220 }, (_, i) => {
      const inner = i < 70;
      const a = ((inner ? i : i - 70) / (inner ? 70 : 150)) * Math.PI * 2 + jitter(0.03);
      const radius = (inner ? 1.1 : 3.4) + jitter(0.12);
      return { x: 6 + Math.cos(a) * radius, y: 4.5 + Math.sin(a) * radius };
    });
    return { points, eps: 0.6, minPts: 4 };
  }
  const blobs: Point[] = [...cloud(r, 3, 6.2, 0.55, 30, 0), ...cloud(r, 8.8, 6, 0.55, 30, 0), ...cloud(r, 6, 2.3, 0.55, 30, 0)];
  const stray = Array.from({ length: 9 }, () => ({ x: 0.4 + r() * 11.2, y: 0.4 + r() * 8.2 }));
  return { points: [...blobs, ...stray], eps: 0.7, minPts: 5 };
}
