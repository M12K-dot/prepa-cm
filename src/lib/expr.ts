// Petit évaluateur d'expressions mathématiques pour les graphiques et simulations des cours (aucun eval).
// Syntaxe : nombres, variables, + - * / ^, parenthèses, moins unaire, fonctions sin cos tan exp ln log sqrt abs, constantes pi et e.
export type Expr =
  | { k: "num"; v: number }
  | { k: "var"; name: string }
  | { k: "neg"; a: Expr }
  | { k: "bin"; op: "+" | "-" | "*" | "/" | "^"; a: Expr; b: Expr }
  | { k: "fn"; name: string; a: Expr };

const FUNCS: Record<string, (x: number) => number> = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, abs: Math.abs, asin: Math.asin, acos: Math.acos, atan: Math.atan,
};
const CONSTS: Record<string, number> = { pi: Math.PI, e: Math.E };
const MAX_LEN = 300;

export class ExprError extends Error {}

export function parseExpr(src: string): Expr {
  if (src.length > MAX_LEN) throw new ExprError("expression trop longue");
  const toks = src.match(/\d+(?:[.,]\d+)?|[a-zA-Z_][a-zA-Z0-9_]*|[-+*/^()]|\S/g) ?? [];
  let i = 0;
  const peek = () => toks[i];
  const eat = (t?: string) => {
    const tok = toks[i];
    if (tok === undefined || (t && tok !== t)) throw new ExprError(`attendu ${t ?? "un terme"} dans « ${src} »`);
    i++;
    return tok;
  };
  // somme → produit → unaire → puissance (associative à droite) → atome
  const sum = (): Expr => {
    let a = prod();
    while (peek() === "+" || peek() === "-") { const op = eat() as "+" | "-"; a = { k: "bin", op, a, b: prod() }; }
    return a;
  };
  const prod = (): Expr => {
    let a = unary();
    while (peek() === "*" || peek() === "/") { const op = eat() as "*" | "/"; a = { k: "bin", op, a, b: unary() }; }
    return a;
  };
  const unary = (): Expr => {
    if (peek() === "-") { eat(); return { k: "neg", a: unary() }; }
    if (peek() === "+") { eat(); return unary(); }
    return pow();
  };
  const pow = (): Expr => {
    const a = atom();
    if (peek() !== "^") return a;
    eat();
    return { k: "bin", op: "^", a, b: unary() };
  };
  const atom = (): Expr => {
    const tok = eat();
    if (/^\d/.test(tok)) return { k: "num", v: Number(tok.replace(",", ".")) };
    if (tok === "(") { const a = sum(); eat(")"); return a; }
    if (/^[a-zA-Z_]/.test(tok)) {
      if (Object.hasOwn(FUNCS, tok)) { eat("("); const a = sum(); eat(")"); return { k: "fn", name: tok, a }; }
      return tok in CONSTS ? { k: "num", v: CONSTS[tok] } : { k: "var", name: tok };
    }
    throw new ExprError(`symbole inattendu « ${tok} » dans « ${src} »`);
  };
  const out = sum();
  if (i < toks.length) throw new ExprError(`fin inattendue « ${toks[i]} » dans « ${src} »`);
  return out;
}

export function exprVars(e: Expr, out = new Set<string>()): Set<string> {
  if (e.k === "var") out.add(e.name);
  else if (e.k === "neg" || e.k === "fn") exprVars(e.a, out);
  else if (e.k === "bin") { exprVars(e.a, out); exprVars(e.b, out); }
  return out;
}

const RAD = Math.PI / 180;
const TRIG = new Set(["sin", "cos", "tan"]);
const ARC = new Set(["asin", "acos", "atan"]);

// deg = true : angles en degrés (calculatrice élève), comme sur une calculatrice en mode DEG.
export function evalExpr(e: Expr, vars: Record<string, number>, deg = false): number {
  switch (e.k) {
    case "num": return e.v;
    case "var": return vars[e.name] ?? NaN;
    case "neg": return -evalExpr(e.a, vars, deg);
    case "fn": {
      const x = evalExpr(e.a, vars, deg);
      if (deg && TRIG.has(e.name)) return FUNCS[e.name](x * RAD);
      if (deg && ARC.has(e.name)) return FUNCS[e.name](x) / RAD;
      return FUNCS[e.name](x);
    }
    case "bin": {
      const a = evalExpr(e.a, vars, deg), b = evalExpr(e.b, vars, deg);
      return e.op === "+" ? a + b : e.op === "-" ? a - b : e.op === "*" ? a * b : e.op === "/" ? a / b : a ** b;
    }
  }
}
