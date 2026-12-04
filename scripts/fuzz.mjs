// Seeded mutation fuzzer for the trust boundaries: manifests, run files and assumption files.
// Invariant: hostile input is either accepted with well-typed output, or refused with a plain Error.
// A TypeError or RangeError, or a non-finite or mistyped output value, is a bug.
// Usage: node scripts/fuzz.mjs [iterations] [seed]
import assert from 'node:assert/strict';
import { benchmark, compare, estimate, validateManifest, validateExternal, hashObject } from '../packages/core/engine.mjs';

const iterations = Number(process.argv[2] ?? 3000);
const seed = Number(process.argv[3] ?? 20261205);
assert.ok(Number.isInteger(iterations) && iterations > 0 && Number.isInteger(seed), 'iterations and seed must be integers');

let state = seed >>> 0;
const random = () => { state = (state + 0x6d2b79f5) >>> 0; let t = state; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = list => list[Math.floor(random() * list.length)];

const HOSTILE = [undefined, null, true, false, 0, -1, 1, 2, 3.5, 1e308, -1e308, NaN, Infinity, 100001, '', 'USD', 'usd', 'trial', 'sieve', 'prime-sum', '<script>', '__proto__', 'x'.repeat(300), [], ['USD'], [1, 2], {}, { sum: 1 }];
const manifest = { workload: 'prime-sum', variant: 'sieve', n: 200, samples: 5, warmups: 0 };
const run = benchmark(manifest);
const assumptions = { averagePowerW: 10, carbonIntensityGPerKWh: 100, ratePerJob: 1, currency: 'USD', embodiedGCO2e: 1, workUnits: 2 };
const KEYS = [...Object.keys(assumptions), 'measuredEnergyKWh', 'energySource', 'extra'];

function paths(value, prefix = [], out = []) {
  if (value && typeof value === 'object') for (const k of Object.keys(value)) { out.push([...prefix, k]); paths(value[k], [...prefix, k], out); }
  return out;
}
function mutate(source) {
  const copy = structuredClone(source);
  for (let n = 1 + Math.floor(random() * 3); n > 0; n--) {
    const all = paths(copy);
    if (!all.length) break;
    const path = pick(all), parent = path.slice(0, -1).reduce((o, k) => o?.[k], copy);
    if (!parent) continue;
    if (random() < 0.2) delete parent[path.at(-1)]; else parent[path.at(-1)] = structuredClone(pick(HOSTILE));
  }
  return copy;
}
const rehash = r => { const { integrity, ...body } = r; return { ...body, integrity: hashObject(JSON.parse(JSON.stringify(body))) }; };

let accepted = 0, refused = 0;
function attempt(label, input, fn) {
  try { fn(); accepted++; }
  catch (e) {
    if (e.constructor === Error) { refused++; return; }
    console.error(`FUZZ FAILURE in ${label} (seed ${seed})\ninput: ${JSON.stringify(input)?.slice(0, 2000)}\n${e.stack}`);
    process.exit(1);
  }
}

for (let i = 0; i < iterations; i++) {
  const m = mutate(manifest);
  attempt('validateManifest', m, () => {
    const ok = validateManifest(m);
    assert.ok(Number.isInteger(ok.n) && Number.isInteger(ok.samples) && Number.isInteger(ok.warmups));
  });

  // JSON round trip: files can only ever contain JSON values.
  const forged = JSON.parse(JSON.stringify(rehash(mutate(run))));
  attempt('validateExternal', forged, () => {
    validateExternal(forged);
    assert.ok(forged.energyKWh === null && forged.carbonGCO2e === null && forged.cost === null);
  });
  attempt('compare', forged, () => assert.ok(Number.isFinite(compare(run, forged).latencyRatio)));

  const a = { ...assumptions };
  for (let n = 1 + Math.floor(random() * 3); n > 0; n--) { const k = pick(KEYS); if (random() < 0.3) delete a[k]; else a[k] = pick(HOSTILE); }
  const input = JSON.parse(JSON.stringify(a));
  attempt('estimate', input, () => {
    const out = estimate(run, input);
    for (const group of [out.estimated, out.observed]) for (const v of Object.values(group)) assert.ok(Number.isFinite(v.value), 'non-finite estimate');
    if ('currency' in out.assumptions) assert.equal(typeof out.assumptions.currency, 'string');
    if (out.estimated.cost) assert.match(out.estimated.cost.unit, /^[A-Z]{3}\/job$/);
  });
}
console.log(`fuzz ok: seed ${seed}, ${iterations} iterations, ${accepted} accepted, ${refused} refused`);
