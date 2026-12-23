// Small statistics helpers shared by the build (static markup) and the browser (live interaction).
export type Point = [number, number];

/** 40 reproducible standard-normal points; with this seed x and y are uncorrelated (r ≈ 0). */
export const cloud: Point[] = (() => {
  let s = 741;
  const random = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  return Array.from({ length: 40 }, (): Point => [normal(), normal()]);
})();

const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;

function moments(p: Point[]) {
  const mx = mean(p.map((q) => q[0]));
  const my = mean(p.map((q) => q[1]));
  let sxy = 0, sxx = 0, syy = 0;
  for (const [x, y] of p) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }
  return { mx, my, sxy, sxx, syy };
}

export function pearson(p: Point[]) {
  const { sxy, sxx, syy } = moments(p);
  return sxy / Math.sqrt(sxx * syy);
}

/** Ranks with ties averaged, so Spearman stays correct if the dragged point lands on another value. */
function ranks(v: number[]) {
  return v.map((x) => {
    const below = v.filter((y) => y < x).length;
    const equal = v.filter((y) => y === x).length;
    return below + (equal + 1) / 2;
  });
}

export function spearman(p: Point[]) {
  const rx = ranks(p.map((q) => q[0]));
  const ry = ranks(p.map((q) => q[1]));
  return pearson(rx.map((r, i): Point => [r, ry[i]]));
}

/** Least-squares line y = a + b·x. */
export function line(p: Point[]) {
  const { mx, my, sxy, sxx } = moments(p);
  const b = sxy / sxx;
  return { a: my - b * mx, b };
}
