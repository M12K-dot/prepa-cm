const MAX_DEN = 1000;
const EPS = 1e-9;

// Fraction p/q la plus simple (fractions continues), q ≤ MAX_DEN, sinon null.
export function toFraction(v: number): [number, number] | null {
  if (!Number.isFinite(v)) return null;
  const sign = v < 0 ? -1 : 1;
  let x = Math.abs(v), h0 = 1, h1 = 0, k0 = 0, k1 = 1;
  for (let i = 0; i < 30; i++) {
    const a = Math.floor(x);
    [h0, h1] = [a * h0 + h1, h0];
    [k0, k1] = [a * k0 + k1, k0];
    if (k0 > MAX_DEN) return null;
    if (Math.abs(Math.abs(v) - h0 / k0) < EPS * Math.max(1, Math.abs(v))) return [sign * h0, k0];
    const frac = x - a;
    if (frac < 1e-12) break;
    x = 1 / frac;
  }
  return null;
}

// √m = k√r avec r sans facteur carré.
function simplifyRoot(m: number): [number, number] {
  let k = 1, r = m;
  for (let d = 2; d * d <= r; d++) while (r % (d * d) === 0) { r /= d * d; k *= d; }
  return [k, r];
}

const frac = (p: number, q: number, unit = "") => {
  const s = p < 0 ? "−" : "";
  const a = Math.abs(p);
  const num = unit ? (a === 1 ? unit : `${a}${unit}`) : String(a);
  return q === 1 ? `${s}${num}` : `${s}${num}/${q}`;
};

// Forme exacte comme une calculatrice scientifique : entier, fraction irréductible, k√r/q, kπ/q. null sinon.
export function exactForm(v: number): string | null {
  if (!Number.isFinite(v)) return null;
  if (Math.abs(v - Math.round(v)) < EPS * Math.max(1, Math.abs(v)) && Math.abs(v) < 1e15) return frac(Math.round(v), 1);
  const f = toFraction(v);
  if (f) return frac(f[0], f[1]);
  const sq = toFraction(v * v); // v = ±√(p/q) = ±√(p·q)/q
  if (sq && sq[0] > 0 && sq[0] * sq[1] < 1e7) {
    const [k, r] = simplifyRoot(sq[0] * sq[1]);
    const [n, d] = [k / gcd(k, sq[1]), sq[1] / gcd(k, sq[1])];
    if (r > 1) return frac((v < 0 ? -1 : 1) * n, d, `√${r}`);
  }
  const pi = toFraction(v / Math.PI);
  if (pi && pi[1] <= 12) return frac(pi[0], pi[1], "π");
  return null;
}

function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : Math.abs(a);
}

// Écriture « calculatrice » (√, π, ×, ÷, ², sin⁻¹, Ans) → syntaxe de src/lib/expr.ts.
export function toExpr(src: string): string {
  return src
    .replace(/sin⁻¹/g, "asin").replace(/cos⁻¹/g, "acos").replace(/tan⁻¹/g, "atan")
    .replace(/⁻¹/g, "^(-1)").replace(/²/g, "^2").replace(/³/g, "^3")
    .replace(/√/g, "sqrt").replace(/π/g, "pi").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")
    .replace(/Abs/g, "abs").replace(/Ans/g, "ans")
    // Multiplication implicite : 2π, 3√(2), 2(1+x), π(…) → avec « * »
    .replace(/(\d|\)|\bpi|\bans|\be)(?=\s*(\(|pi\b|sqrt|a?sin|a?cos|a?tan|ln|log|abs|exp|ans\b))/g, "$1*");
}
