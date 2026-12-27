// Couverture des notions servables par examen×matière : une "formation sur épreuve" ne peut servir
// une notion que si elle a au moins une leçon publiée. Liste les paires sans notion servable
// (= détection matière correcte mais rien à servir). Dev only, lancé via tsx, n'écrit rien.
// Lancer : node --env-file=.env --import tsx ./scripts/formation-coverage.mts
import { db } from "../src/lib/db";

async function main() {
  const subjects = await db.subject.findMany({ select: { code: true, nameFr: true } });
  const nameOf = new Map(subjects.map((s) => [s.code, s.nameFr]));
  const topics = await db.topic.findMany({
    select: { subjectCode: true, examCodes: true, _count: { select: { lessons: { where: { status: "PUBLISHED" } } } } },
  });

  // Par examen : nb notions au total et nb avec ≥1 leçon publiée, par matière.
  const byExam = new Map<string, Map<string, { total: number; servable: number }>>();
  for (const t of topics) {
    for (const exam of t.examCodes) {
      const m = byExam.get(exam) ?? new Map();
      byExam.set(exam, m);
      const c = m.get(t.subjectCode) ?? { total: 0, servable: 0 };
      c.total += 1;
      if (t._count.lessons > 0) c.servable += 1;
      m.set(t.subjectCode, c);
    }
  }

  for (const exam of [...byExam.keys()].sort()) {
    const m = byExam.get(exam)!;
    const subs = [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    const servableSubs = subs.filter(([, c]) => c.servable > 0).length;
    console.log(`\n${exam} — ${servableSubs}/${subs.length} matières servables`);
    for (const [code, c] of subs) {
      const flag = c.servable === 0 ? "  ✗ AUCUNE notion servable" : c.servable < c.total ? `  (${c.servable}/${c.total} notions avec leçon)` : "";
      console.log(`  ${code.padEnd(8)} ${nameOf.get(code) ?? code}${flag}`);
    }
  }
  await db.$disconnect();
}

main();
