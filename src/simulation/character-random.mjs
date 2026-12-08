// Offline deterministic streams; these are private simulation data, never profile DTOs.
export function uint32(value) {
  if (!Number.isInteger(value) || value < 0 || value > 0xffffffff) throw new Error('Invalid uint32 seed');
  return value;
}
export function fnv1a(text) {
  if (typeof text !== 'string') throw new Error('Invalid seed key');
  let hash = 0x811c9dc5;
  const byte = b => { hash = Math.imul(hash ^ b, 0x01000193) >>> 0; };
  for (const char of text) {
    let c = char.codePointAt(0);
    if (c >= 0xd800 && c <= 0xdfff) c = 0xfffd;
    if (c < 0x80) byte(c);
    else if (c < 0x800) { byte(0xc0 | c >> 6); byte(0x80 | c & 63); }
    else if (c < 0x10000) { byte(0xe0 | c >> 12); byte(0x80 | c >> 6 & 63); byte(0x80 | c & 63); }
    else { byte(0xf0 | c >> 18); byte(0x80 | c >> 12 & 63); byte(0x80 | c >> 6 & 63); byte(0x80 | c & 63); }
  }
  return hash;
}
export const characterSeed = (worldSeed, characterId) => {
  uint32(worldSeed);
  if (typeof characterId !== 'string' || !characterId.trim()) throw new Error('Invalid character ID');
  return fnv1a(JSON.stringify([worldSeed, characterId]));
};
export function mulberry32(seed) {
  let state = uint32(seed);
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ state >>> 15, 1 | state);
    t ^= t + Math.imul(t ^ t >>> 7, 61 | t);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
export function characterStream(seed, domain, key) {
  uint32(seed);
  if (![domain, key].every(v => typeof v === 'string' && v.trim())) throw new Error('Invalid stream key');
  return mulberry32(fnv1a(JSON.stringify([seed, domain, key])));
}
export function truncatedNormal(random, mean, sigma, min, max) {
  if (![mean, sigma, min, max].every(Number.isFinite) || sigma <= 0 || min >= max) throw new Error('Invalid normal parameters');
  // Rejection sampling (not clamping), as approved in MEC-002.
  for (let attempt = 0; attempt < 10000; attempt++) {
    const u = random(), v = random();
    if (!(u >= 0 && u < 1 && v >= 0 && v < 1)) throw new Error('Invalid random stream');
    if (u === 0) continue;
    const value = mean + sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    if (value >= min && value <= max) return value;
  }
  throw new Error('Normal sampling failed');
}
