// Format des épreuves blanches : durée officielle relevée dans docs/sources/examens.md (« nv » = non vérifié),
// partie A (ressources, auto-corrigée) puis partie B (compétences : rédaction ou situation-problème à grille).

// Classes rattachées à l'examen qui les termine.
const EXAM_OF_CLASS: Record<string, string> = { CL_4E: "BEPC", CL_3E: "BEPC", CL_2NDE: "PROBATOIRE", CL_1ERE: "PROBATOIRE", CL_TLE: "BAC" };

// Durées en minutes par famille d'examen et matière.
const OFFICIAL_MINUTES: Record<string, Record<string, number>> = {
  BEPC: { MATH: 120, PHY: 120, CHI: 120, SVT: 120 /* nv */, FR: 60, ANG: 120, HIST: 120, GEO: 120, ECM: 120, INFO: 120 /* nv */ },
  PROBATOIRE: { MATH: 180, PHY: 120 /* nv */, CHI: 120, SVT: 120, INFO: 120, PHILO: 120, ANG: 120, LIT: 240 },
  BAC: { MATH: 240, PHY: 240, CHI: 180, SVT: 240, PHILO: 120, FR: 120, LIT: 180, ANG: 120, INFO: 120 },
};
// Séries A : maths en 2 h, philosophie en 4 h au BAC.
const SERIES_A: Record<string, Record<string, number>> = { PROBATOIRE_A: { MATH: 120 }, BAC_A: { MATH: 120, PHILO: 240 } };

const GCE = /^(GCE_|FORM_|LOWER_6)/;
const GCE_MINUTES_PER_MCQ = 90 / 50; // Paper 1 : 50 QCM en 1 h 30
const GCE_MINUTES_PER_STRUCTURED = 30;
const FALLBACK_MINUTES_PER_EXERCISE = 6;

export function familyOf(examCode: string): string {
  const code = EXAM_OF_CLASS[examCode] ?? examCode;
  if (code.startsWith("PROBATOIRE_") && code !== "PROBATOIRE_TECH") return "PROBATOIRE";
  if (code.startsWith("BAC_") && code !== "BAC_TECH") return "BAC";
  return code;
}

// Durée de l'épreuve blanche : officielle si connue, sinon au rythme du Paper 1 (GCE) ou 6 min par exercice.
export function mockMinutes(examCode: string, subject: string, partA: number, partB: number): number {
  const official = SERIES_A[examCode]?.[subject] ?? OFFICIAL_MINUTES[familyOf(examCode)]?.[subject];
  if (official) return official;
  if (GCE.test(examCode)) return Math.max(30, Math.round(partA * GCE_MINUTES_PER_MCQ + partB * GCE_MINUTES_PER_STRUCTURED));
  return Math.max(30, (partA + partB) * FALLBACK_MINUTES_PER_EXERCISE);
}
