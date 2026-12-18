// Données de démonstration : contenus, formules, épreuve blanche ENSP, 40 candidats fictifs, comptes élève, parent et admin de démo, paiements fictifs.
// Lancement : npm run db:seed (idempotent : relançable sans doublons).
import { Prisma, PrismaClient } from "@prisma/client";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { DEMO_MOCK_EXERCISES, EXAMS, PAPERS, PLANS, REMOVED_EXAMS, SUBJECTS, TOPICS } from "./content.mts";
import { displayOrder } from "./kit.mts";
import { seedLessons } from "./lessons.mts";
import { mockMinutes } from "./mock-format.mts";
import { paperQuestionId } from "./paper-kit.mts";

const db = new PrismaClient();

// Compte de démo documenté dans le README. Valeur de test locale, à ne jamais réutiliser en production.
const DEMO_EMAIL = "eleve.demo@prepa.test";
const DEMO_PASSWORD = process.env.DEMO_PASSWORD || "Demo-Prepa-2027";
const ENSP_MOCK_ID = "mock-ensp-1";
const FAKE_CANDIDATES = 40;

const exerciseId = (topicCode: string, i: number) => `${topicCode}#${i}`;

// Épreuves réellement produites par ce seed. Sert à retirer de la base les épreuves périmées
// (retirées du contenu) qui n'ont aucune tentative ; celles avec tentative restent pour l'historique.
const keptMockIds = new Set<string>();

// Upserts groupés (INSERT … ON CONFLICT) : en production la base est derrière un pooler à une connexion, et des
// milliers d'upserts un par un dépassaient les 45 min de build de Vercel. Identifiants de colonnes écrits ici, valeurs paramétrées.
const BULK_CHUNK = 200;
async function bulkUpsert(table: string, cols: string[], rows: Prisma.Sql[][], conflict: string, update: string[]) {
  const head = Prisma.raw(`INSERT INTO "${table}" (${cols.map((c) => `"${c}"`).join(", ")}) VALUES `);
  const tail = Prisma.raw(` ON CONFLICT ("${conflict}") DO UPDATE SET ${update.map((c) => `"${c}" = EXCLUDED."${c}"`).join(", ")}`);
  for (let i = 0; i < rows.length; i += BULK_CHUNK) {
    const values = Prisma.join(rows.slice(i, i + BULK_CHUNK).map((r) => Prisma.sql`(${Prisma.join(r)})`));
    await db.$executeRaw`${head}${values}${tail}`;
  }
}
const json = (v: unknown) => (v === undefined || v === null ? Prisma.sql`NULL::jsonb` : Prisma.sql`${JSON.stringify(v)}::jsonb`);

async function seedTopicsAndExercises() {
  const topicCols = ["id", "code", "subjectCode", "nameFr", "nameEn", "weight", "examCodes"];
  await bulkUpsert("Topic", topicCols,
    TOPICS.map((t) => [Prisma.sql`${randomUUID()}`, Prisma.sql`${t.code}`, Prisma.sql`${t.subject}`, Prisma.sql`${t.nameFr}`, Prisma.sql`${t.nameEn}`, Prisma.sql`${t.weight}`, Prisma.sql`${t.examCodes}::text[]`]),
    "code", topicCols.slice(2));
  const topicId = new Map((await db.topic.findMany({ select: { id: true, code: true } })).map((t) => [t.code, t.id]));
  const exCols = ["id", "topicId", "kind", "difficulty", "isDiagnostic", "promptFr", "promptEn", "choices", "answer", "tolerance", "points", "data", "figure", "stepsFr", "stepsEn"];
  const rows = TOPICS.flatMap((t) => t.exercises.map((ex, i) => {
    const id = exerciseId(t.code, i);
    return [
      Prisma.sql`${id}`, Prisma.sql`${topicId.get(t.code)}`, Prisma.sql`${ex.kind}::"ExerciseKind"`, Prisma.sql`${ex.difficulty}`,
      Prisma.sql`${ex.isDiagnostic ?? false}`, Prisma.sql`${ex.promptFr}`, Prisma.sql`${ex.promptEn}`,
      json(ex.choices ? displayOrder(ex.kind, ex.choices, id) : null), Prisma.sql`${ex.answer}`,
      Prisma.sql`${ex.tolerance ?? null}::double precision`, Prisma.sql`${ex.points ?? 1}::double precision`,
      json(ex.data), json(ex.figure), json(ex.stepsFr), json(ex.stepsEn),
    ];
  }));
  await bulkUpsert("Exercise", exCols, rows, "id", exCols.slice(1));
}

async function seedContent() {
  for (const s of SUBJECTS) await db.subject.upsert({ where: { code: s.code }, update: s, create: s });
  // Examens retirés : supprimés s'ils n'ont aucune épreuve blanche (sinon gardés pour l'historique).
  await db.exam.deleteMany({ where: { code: { in: REMOVED_EXAMS }, mockExams: { none: {} } } });
  for (const e of EXAMS) {
    const data = { ...e, date: new Date(`${e.date}T00:00:00Z`) };
    await db.exam.upsert({ where: { code: e.code }, update: data, create: data });
  }
  await seedTopicsAndExercises();
  // Formule créée une seule fois : ensuite prix, limites et avantages appartiennent à l'admin (seed relancé à chaque déploiement).
  for (const p of PLANS) await db.plan.upsert({ where: { code: p.code }, update: {}, create: p });
}

async function seedMock() {
  // Épreuve blanche ENSP : le 2e exercice (hors diagnostic) de chaque notion de l'ENSP, auto-corrigé.
  const exerciseIds = TOPICS.filter((t) => t.examCodes.includes("ENSP") && t.exercises[2]?.kind !== "ESSAY").map((t) => exerciseId(t.code, 2));
  const data = { examCode: "ENSP", titleFr: "Épreuve blanche ENSP n°1", titleEn: "ENSP mock exam #1", durationMin: 60, exerciseIds };
  await db.mockExam.upsert({ where: { id: ENSP_MOCK_ID }, update: data, create: { id: ENSP_MOCK_ID, ...data } });
  keptMockIds.add(ENSP_MOCK_ID);
  // Épreuve de démonstration multi-types (copie interactive), proposée en ENSP et en BAC C.
  const demoIds = DEMO_MOCK_EXERCISES.map(([topic, i]) => exerciseId(topic, i));
  for (const [id, examCode, label] of [["mock-demo-ensp", "ENSP", "ENSP"], ["mock-demo-bacc", "BAC_C", "BAC C"]] as const) {
    const demo = { examCode, titleFr: `Épreuve de démonstration ${label} (tous types de questions)`, titleEn: `${label} demo exam (all question types)`, durationMin: 45, exerciseIds: demoIds };
    await db.mockExam.upsert({ where: { id }, update: demo, create: { id, ...demo } });
    keptMockIds.add(id);
  }
  await seedSubjectMocks();
  await seedPapers();
  await pruneStaleMocks();
}

// Épreuves blanches par examen et par matière, au format officiel : partie A (exercices auto-corrigés, pris tour à
// tour dans chaque notion pour couvrir le programme) puis partie B (une rédaction ou situation-problème à grille).
// Durée officielle quand elle est relevée (mock-format.mts).
const MOCK_MIN_EXERCISES = 2; // matières à une seule notion (français, philosophie) : 2 exercices dont une rédaction
const MOCK_PART_A = 10;
const MOCKS_PER_SUBJECT = 3;

function interleave(perTopic: string[][]): string[] {
  const longest = Math.max(0, ...perTopic.map((q) => q.length));
  return Array.from({ length: longest }, (_, round) => perTopic.flatMap((q) => q[round] ?? [])).flat();
}

async function seedSubjectMocks() {
  const rows: Prisma.Sql[][] = [];
  const unused: string[] = [];
  for (const e of EXAMS) {
    for (const s of SUBJECTS) {
      const topics = TOPICS.filter((t) => t.subject === s.code && t.examCodes.includes(e.code));
      const pick = (essay: boolean) =>
        interleave(topics.map((t) => t.exercises.flatMap((ex, i) => (!ex.isDiagnostic && (ex.kind === "ESSAY") === essay ? [exerciseId(t.code, i)] : []))));
      const partA = pick(false);
      const partB = pick(true);
      for (let n = 0; n < MOCKS_PER_SUBJECT; n++) {
        const a = partA.slice(n * MOCK_PART_A, (n + 1) * MOCK_PART_A);
        const b = partB.slice(n, n + 1);
        const exerciseIds = [...a, ...b];
        const id = `mock-${e.code.toLowerCase()}-${s.code.toLowerCase()}${n ? `-${n + 1}` : ""}`;
        if (exerciseIds.length < MOCK_MIN_EXERCISES || a.length === 0) {
          unused.push(id);
          continue;
        }
        const titleFr = `Épreuve blanche – ${s.nameFr} – ${e.nameFr}${n ? ` (n° ${n + 1})` : ""}`;
        const titleEn = `${s.nameEn} mock exam – ${e.nameEn}${n ? ` (no. ${n + 1})` : ""}`;
        rows.push([id, e.code, titleFr, titleEn, mockMinutes(e.code, s.code, a.length, b.length), s.code].map((v) => Prisma.sql`${v}`).concat(Prisma.sql`${exerciseIds}::text[]`));
        keptMockIds.add(id);
      }
    }
  }
  const cols = ["id", "examCode", "titleFr", "titleEn", "durationMin", "subjectCode", "exerciseIds"];
  await bulkUpsert("MockExam", cols, rows, "id", cols.slice(1));
  // Épreuves devenues trop courtes : retirées si personne ne les a passées.
  await db.mockExam.deleteMany({ where: { id: { in: unused }, attempts: { none: {} } } });
}

// Retire les épreuves périmées : présentes en base mais plus produites par le seed, et jamais passées.
// Garde celles ayant au moins une tentative (historique). Ne fait rien si l'ensemble produit est vide (sécurité).
async function pruneStaleMocks() {
  if (keptMockIds.size === 0) return;
  const removed = await db.mockExam.deleteMany({ where: { id: { notIn: [...keptMockIds] }, attempts: { none: {} } } });
  if (removed.count) process.stdout.write(`Épreuves périmées retirées : ${removed.count}.\n`);
}

// Sujets type examen et séquences : questions écrites pour l'épreuve (source PAPER, hors plan d'entraînement),
// rattachées à la notion évaluée ; l'épreuve garde ses parties et ses énoncés communs dans `sections`.
async function seedPapers() {
  const topicId = new Map((await db.topic.findMany({ select: { id: true, code: true } })).map((t) => [t.code, t.id]));
  const cols = ["id", "topicId", "kind", "source", "difficulty", "isDiagnostic", "promptFr", "promptEn", "choices", "answer", "tolerance", "points", "data", "figure", "stepsFr", "stepsEn"];
  const questions: Prisma.Sql[][] = [];
  const mocks: Prisma.Sql[][] = [];
  for (const p of PAPERS) {
    keptMockIds.add(p.id);
    const ids: string[] = [];
    const sections = p.parts.map((part, pi) => ({
      titleFr: part.titleFr, titleEn: part.titleEn,
      blocks: part.blocks.map((b, bi) => {
        const blockIds = b.questions.map((q, qi) => {
          const id = paperQuestionId(p.id, pi, bi, qi);
          questions.push([
            Prisma.sql`${id}`, Prisma.sql`${topicId.get(b.topic)}`, Prisma.sql`${q.kind}::"ExerciseKind"`, Prisma.sql`'PAPER'::"ExerciseSource"`,
            Prisma.sql`${q.difficulty}`, Prisma.sql`false`, Prisma.sql`${q.promptFr}`, Prisma.sql`${q.promptEn}`,
            json(q.choices ? displayOrder(q.kind, q.choices, id) : null), Prisma.sql`${q.answer}`,
            Prisma.sql`${q.tolerance ?? null}::double precision`, Prisma.sql`${q.points ?? 1}::double precision`,
            json(q.data), json(q.figure), json(q.stepsFr), json(q.stepsEn),
          ]);
          return id;
        });
        ids.push(...blockIds);
        return { titleFr: b.titleFr, titleEn: b.titleEn, stemFr: b.stemFr, stemEn: b.stemEn, figure: b.figure ?? null, exerciseIds: blockIds };
      }),
    }));
    mocks.push([
      Prisma.sql`${p.id}`, Prisma.sql`${p.exam}`, Prisma.sql`${p.titleFr}`, Prisma.sql`${p.titleEn}`, Prisma.sql`${p.durationMin}`,
      Prisma.sql`${p.subject}`, Prisma.sql`${p.kind}`, Prisma.sql`${p.sequence ?? null}::int`, json(sections), Prisma.sql`${ids}::text[]`,
    ]);
  }
  await bulkUpsert("Exercise", cols, questions, "id", cols.slice(1));
  const mockCols = ["id", "examCode", "titleFr", "titleEn", "durationMin", "subjectCode", "kind", "sequence", "sections", "exerciseIds"];
  await bulkUpsert("MockExam", mockCols, mocks, "id", mockCols.slice(1));
}

async function seedCandidates() {
  const examDate = new Date("2027-07-17T00:00:00Z");
  for (let n = 1; n <= FAKE_CANDIDATES; n++) {
    const id = `demo-cand-${n}`;
    // Notes réparties de façon déterministe entre 4 et 18/20.
    const score = Math.round((4 + ((n * 37) % 29) / 2) * 10) / 10;
    await db.user.upsert({ where: { id }, update: {}, create: { id, email: `candidat${n}@prepa.test`, name: `Candidat ${n}`, consentAt: new Date() } });
    await db.studentProfile.upsert({
      where: { userId: id }, update: {},
      create: { userId: id, track: "CONCOURS", series: "C", className: "Tle", targetExam: "ENSP", city: n % 2 ? "Douala" : "Yaoundé", examDate, pseudonym: `Candidat-${String(n).padStart(3, "0")}`, parentCode: `DEMOP${String(n).padStart(3, "0")}` },
    });
    if ((await db.mockAttempt.count({ where: { userId: id, mockExamId: ENSP_MOCK_ID } })) === 0) {
      await db.mockAttempt.create({ data: { userId: id, mockExamId: ENSP_MOCK_ID, score, startedAt: new Date(Date.now() - 3600_000), submittedAt: new Date() } });
    }
  }
}

async function seedDemoStudent() {
  // Élève de Tle C à Douala, vise l'ENSP. Profil prêt, diagnostic à passer : c'est le scénario de démo.
  const user = await db.user.upsert({
    where: { email: DEMO_EMAIL },
    update: {},
    create: { email: DEMO_EMAIL, name: "Awa Demo", passwordHash: await bcrypt.hash(DEMO_PASSWORD, 12), consentAt: new Date() },
  });
  await db.studentProfile.upsert({
    where: { userId: user.id }, update: {},
    create: { userId: user.id, track: "CONCOURS", series: "C", className: "Tle", targetExam: "ENSP", city: "Douala", examDate: new Date("2027-07-17T00:00:00Z"), pseudonym: "Faucon-DEMO", parentCode: "DEMOPARENT" },
  });
}

// Comptes parent et admin de démo (valeurs de test locales, à ne jamais réutiliser en production).
const PARENT_EMAIL = "parent.demo@prepa.test";
const ADMIN_EMAIL = "admin@prepa.test";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin-Prepa-2027";

async function seedParentAndAdmin() {
  const parent = await db.user.upsert({
    where: { email: PARENT_EMAIL }, update: {},
    create: { email: PARENT_EMAIL, name: "Maman Demo", role: "PARENT", passwordHash: await bcrypt.hash(DEMO_PASSWORD, 12), consentAt: new Date() },
  });
  const child = await db.user.findUniqueOrThrow({ where: { email: DEMO_EMAIL } });
  await db.parentLink.upsert({ where: { parentId_childId: { parentId: parent.id, childId: child.id } }, update: {}, create: { parentId: parent.id, childId: child.id } });
  await db.user.upsert({
    where: { email: ADMIN_EMAIL }, update: {},
    create: { email: ADMIN_EMAIL, name: "Admin Demo", role: "ADMIN", passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12), consentAt: new Date() },
  });
}

// Paiements fictifs réussis sur 6 mois, pour que le tableau de revenus de l'admin ne soit pas vide.
async function seedPayments() {
  const now = Date.now();
  for (let n = 1; n <= 14; n++) {
    const reference = `DEMO-PAY-${String(n).padStart(3, "0")}`;
    const planCode = n % 3 === 0 ? "PREMIUM" : "ESSENTIEL";
    const amount = planCode === "PREMIUM" ? 8000 : 3000;
    const at = new Date(now - (n - 1) * 12 * 86_400_000); // un paiement tous les 12 jours, le plus récent aujourd'hui
    const payment = await db.payment.upsert({
      where: { reference }, update: { createdAt: at, verifiedAt: at },
      create: { reference, userId: `demo-cand-${n}`, planCode, network: n % 2 ? "MTN_MOMO" : "ORANGE_MONEY", amountRequested: amount, amountPaid: amount, status: "SUCCESS", createdAt: at, verifiedAt: at },
    });
    await db.subscription.upsert({
      where: { paymentId: payment.id }, update: {},
      create: { userId: payment.userId, planCode, paymentId: payment.id, startsAt: at, endsAt: new Date(at.getTime() + 30 * 86_400_000) },
    });
  }
}

// `npm run demo:reset` : l'élève de démo repart de zéro (diagnostic à passer), pour rejouer la démo.
async function resetDemoStudent() {
  const user = await db.user.findUnique({ where: { email: DEMO_EMAIL }, select: { id: true } });
  if (!user) return;
  const where = { userId: user.id };
  await db.$transaction([
    db.diagnosticSession.deleteMany({ where }),
    db.attempt.deleteMany({ where }),
    db.mastery.deleteMany({ where }),
    db.studyPlan.deleteMany({ where }),
    db.mockAttempt.deleteMany({ where }),
    db.notification.deleteMany({ where }),
    db.user.update({ where: { id: user.id }, data: { phoneEnc: null, remindersOptIn: false, phonePendingEnc: null, phoneOtpHash: null, phoneOtpExpiresAt: null, phoneOtpTries: 0 } }),
    db.studentProfile.update({ where, data: { parentCode: "DEMOPARENT" } }),
  ]);
  process.stdout.write("Élève de démo remis à zéro.\n");
}

async function main() {
  if (process.argv.includes("--reset-demo")) await resetDemoStudent();
  await seedContent();
  await seedMock();
  const lessons = await seedLessons(db);
  process.stdout.write(`Cours : ${lessons.loaded} chargé(s), ${lessons.skipped.length} ignoré(s).\n`);
  // Production : contenus, formules et épreuve seulement ; aucun compte ni paiement fictif.
  if (process.argv.includes("--content-only")) {
    process.stdout.write("Seed contenu OK.\n");
    return;
  }
  await seedCandidates();
  await seedDemoStudent();
  await seedParentAndAdmin();
  await seedPayments();
  const [topics, exercises, users] = await Promise.all([db.topic.count(), db.exercise.count(), db.user.count()]);
  process.stdout.write(`Seed OK : ${topics} notions, ${exercises} exercices, ${users} utilisateurs.\n`);
}

main()
  .catch((e) => {
    process.stderr.write(`Seed en échec : ${e instanceof Error ? e.stack : String(e)}\n`);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
