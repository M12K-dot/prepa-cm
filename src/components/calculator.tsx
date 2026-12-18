"use client";

// Calculatrice scientifique flottante, disponible sur toutes les pages élève (exercices, épreuves, cours).
// L'écran montre les vrais symboles (√, π, ×, ÷, ², sin⁻¹) ; ils sont traduits pour src/lib/expr.ts
// au moment du calcul (pas d'eval, rien n'est envoyé au serveur).
import { useState } from "react";
import { useTranslations } from "next-intl";
import { exactForm, toExpr } from "@/lib/calc";
import { evalExpr, parseExpr } from "@/lib/expr";

type Key = { label: string; ins: string; tone?: "num" | "op" | "fn" };
const KEYS: Key[] = [
  { label: "sin", ins: "sin(" }, { label: "cos", ins: "cos(" }, { label: "tan", ins: "tan(" }, { label: "(", ins: "(" }, { label: ")", ins: ")" },
  { label: "sin⁻¹", ins: "sin⁻¹(" }, { label: "cos⁻¹", ins: "cos⁻¹(" }, { label: "tan⁻¹", ins: "tan⁻¹(" }, { label: "x²", ins: "²" }, { label: "xʸ", ins: "^" },
  { label: "√", ins: "√(" }, { label: "ln", ins: "ln(" }, { label: "log", ins: "log(" }, { label: "eˣ", ins: "e^(" }, { label: "10ˣ", ins: "10^(" },
  { label: "7", ins: "7", tone: "num" }, { label: "8", ins: "8", tone: "num" }, { label: "9", ins: "9", tone: "num" }, { label: "÷", ins: "÷", tone: "op" }, { label: "π", ins: "π" },
  { label: "4", ins: "4", tone: "num" }, { label: "5", ins: "5", tone: "num" }, { label: "6", ins: "6", tone: "num" }, { label: "×", ins: "×", tone: "op" }, { label: "|x|", ins: "Abs(" },
  { label: "1", ins: "1", tone: "num" }, { label: "2", ins: "2", tone: "num" }, { label: "3", ins: "3", tone: "num" }, { label: "−", ins: "−", tone: "op" }, { label: "x³", ins: "³" },
  { label: "0", ins: "0", tone: "num" }, { label: ",", ins: ",", tone: "num" }, { label: "Ans", ins: "Ans", tone: "num" }, { label: "+", ins: "+", tone: "op" }, { label: "x⁻¹", ins: "⁻¹" },
];
const HISTORY = 5;


// DEG ou RAD selon l'exercice affiché : « rad » ou « π/… » → RAD, sinon DEG (angles en degrés au collège).
function guessDeg(): boolean {
  const text = document.querySelector("main")?.textContent ?? "";
  return !/\brad\b|radian|π\s*\/|pi\s*\//i.test(text);
}

const fmt = (v: number) => Number(v.toPrecision(10)).toLocaleString("fr", { maximumFractionDigits: 9 });

export function Calculator() {
  const t = useTranslations("calc");
  const [open, setOpen] = useState(false);
  const [expr, setExpr] = useState("");
  const [deg, setDeg] = useState(true);
  const [ans, setAns] = useState(0);
  const [result, setResult] = useState(0);
  const [exact, setExact] = useState(true); // S⇔D : forme exacte (√, fraction, π) ou décimale
  const exactText = exact ? exactForm(result) : null;
  const [error, setError] = useState(false);
  const [history, setHistory] = useState<{ expr: string; value: number }[]>([]);

  const run = () => {
    if (!expr.trim()) return;
    try {
      const value = evalExpr(parseExpr(toExpr(expr)), { ans }, deg);
      if (!Number.isFinite(value)) throw new Error("nan");
      setAns(value);
      setHistory([{ expr, value }, ...history].slice(0, HISTORY));
      setResult(value);
      setExact(true);
      setError(false);
    } catch {
      setError(true);
    }
  };
  const press = (ins: string) => { setExpr(expr + ins); setError(false); };

  if (!open) {
    return (
      <button type="button" onClick={() => { setDeg(guessDeg()); setOpen(true); }} aria-label={t("open")}
        className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-slate-800 text-xl text-white shadow-lg ring-2 ring-white hover:bg-slate-900">
        <span aria-hidden>🧮</span>
      </button>
    );
  }
  const tone = (k: Key) => (k.tone === "num" ? "bg-slate-200 text-slate-900 hover:bg-white" : k.tone === "op" ? "bg-slate-500 text-white hover:bg-slate-400" : "bg-slate-700 text-white hover:bg-slate-600");
  return (
    <section aria-label={t("title")} className="fixed bottom-4 right-4 z-40 max-h-[calc(100dvh-2rem)] w-[19rem] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-3xl bg-slate-900 p-3 text-white shadow-2xl ring-1 ring-slate-700">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">{t("title")}</h2>
        <div className="flex items-center gap-2 text-xs">
          <button type="button" onClick={() => setDeg(!deg)} aria-pressed={deg} title={t("angleHelp")} className="rounded bg-slate-700 px-2 py-1 font-mono">{deg ? "DEG" : "RAD"}</button>
          <button type="button" onClick={() => setOpen(false)} aria-label={t("close")} className="rounded bg-slate-700 px-2 py-1">✕</button>
        </div>
      </div>
      {/* Écran à deux lignes, comme une calculatrice de lycée : calcul en haut, résultat en bas */}
      <div className="mt-2 rounded-xl bg-[#c9d6b8] px-3 py-2 font-mono text-slate-900 shadow-inner">
        <div className="flex justify-between text-[10px] text-slate-600"><span>{deg ? "D" : "R"}</span>{history.length > 0 && <span>Ans = {fmt(ans)}</span>}</div>
        <input value={expr} onChange={(e) => { setExpr(e.target.value); setError(false); }} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); run(); } }}
          aria-label={t("display")} aria-invalid={error} maxLength={200} autoComplete="off" spellCheck={false}
          className="w-full bg-transparent text-left text-base outline-none" />
        <p className="text-right text-2xl font-semibold tabular-nums" aria-live="polite">{error ? <span className="text-base text-rose-800">{t("error")}</span> : exactText ?? fmt(result)}</p>
      </div>
      {history.length > 1 && (
        <ul className="mt-1 max-h-12 overflow-y-auto text-right font-mono text-[11px] text-slate-400">
          {history.slice(1).map((h, i) => <li key={i}><button type="button" onClick={() => setExpr(h.expr)} className="hover:text-white">{h.expr} = {fmt(h.value)}</button></li>)}
        </ul>
      )}
      <div className="mt-2 grid grid-cols-5 gap-1">
        {KEYS.map((k) => <button key={k.label} type="button" onClick={() => press(k.ins)} className={`rounded-lg py-2 text-sm font-medium shadow-sm ${tone(k)}`}>{k.label}</button>)}
        <button type="button" onClick={() => { setExpr(""); setResult(0); setError(false); }} className="rounded-lg bg-rose-700 py-2 text-sm font-bold">AC</button>
        <button type="button" onClick={() => setExpr(expr.slice(0, -1))} aria-label={t("back")} className="rounded-lg bg-amber-600 py-2 text-sm font-bold">DEL</button>
        <button type="button" onClick={() => setExact(!exact)} aria-pressed={!exact} title={t("sdHelp")} className="rounded-lg bg-slate-700 py-2 text-sm font-bold">S⇔D</button>
        <button type="button" onClick={run} className="col-span-2 rounded-lg bg-emerald-600 py-2 text-lg font-bold">=</button>
      </div>
    </section>
  );
}
