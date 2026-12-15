// Deterministic seeded random: the same harbour every load, so both panels
// share identical stars, planks and ripples and only Sable's changes differ.
export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
export function rngRange(rng, lo, hi) { return lo + rng() * (hi - lo); }
export function pick(rng, list) { return list[Math.floor(rng() * list.length) % list.length]; }
