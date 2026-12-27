// Moteur de correspondance déterministe (AUCUNE IA) de la « formation sur épreuve déposée ».
// À partir du texte OCR d'une épreuve, repère les notions du programme les plus proches
// par recouvrement de termes pondéré (TF-IDF simplifié), filtré par examen + matière de l'élève.
// Pur : pas de DB, pas de réseau — testable seul.

// Réglages, ajustables ici.
export const MATCH_RULES = {
  minTermLen: 3, // on ignore les tokens plus courts
  minHits: 2, // une notion doit partager au moins 2 termes distincts avec l'épreuve
  maxTopics: 6, // notions retenues au plus
  minTextChars: 40, // en dessous, l'OCR n'a presque rien lu → échec
} as const;

// Mots vides FR + EN : ne portent aucun sens de matière, écartés du score.
const STOPWORDS = new Set([
  "les", "des", "une", "aux", "avec", "sans", "sous", "sur", "dans", "par", "pour", "que", "qui", "quoi",
  "est", "sont", "etre", "avoir", "fait", "faire", "plus", "moins", "tout", "tous", "cette", "ces", "son",
  "ses", "leur", "leurs", "alors", "donc", "mais", "car", "ainsi", "entre", "chaque", "deux", "trois",
  "exercice", "question", "partie", "sujet", "epreuve", "points", "point", "bareme", "note", "duree",
  "nom", "prenom", "classe", "etablissement", "lycee", "college", "candidat", "numero", "page",
  // charabia administratif d'en-tête d'épreuve : commun à toutes les matières, fausse le score
  "serie", "series", "coefficient", "coef", "session", "examen", "baccalaureat", "bac", "probatoire",
  "ministere", "education", "nationale", "secondaire", "office", "general", "matiere", "option",
  "corrige", "correction", "consigne", "consignes", "calculatrice", "autorise", "autorisee", "document",
  "documents", "heure", "heures", "minute", "minutes", "total", "obligatoire", "facultatif", "annexe",
  "repondre", "traiter", "suivant", "suivante", "suivantes", "soit", "donne", "donnee", "donnees",
  "probleme", "exercices", "questions", "choix", "cameroun", "zero", "blanc", "blanche",
  "the", "and", "for", "with", "without", "from", "into", "that", "this", "these", "those", "are", "was",
  "were", "has", "have", "had", "will", "shall", "can", "may", "all", "any", "each", "between", "answer",
  "question", "exercise", "section", "marks", "mark", "name", "class", "candidate", "number", "duration",
  "subject", "paper", "time", "hour", "hours", "total", "instructions", "following", "answers", "series",
]);

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // accents
    .replace(/[^a-z0-9\s]/g, " ");
}

// Termes porteurs de sens d'un texte (ensemble, sans doublon).
export function terms(text: string, rules = MATCH_RULES): Set<string> {
  const out = new Set<string>();
  for (const tok of normalize(text).split(/\s+/)) {
    if (tok.length < rules.minTermLen) continue;
    if (/^\d+$/.test(tok)) continue; // nombres seuls : non discriminants
    if (STOPWORDS.has(tok)) continue;
    out.add(tok);
  }
  return out;
}

// Détection de matière depuis l'en-tête de l'épreuve ("ÉPREUVE DE CHIMIE", "GEOGRAPHY"...).
// Mots-clés par code matière (déjà sans accent : normalize() les retire des deux côtés).
// Chaque épreuve nomme sa discipline en tête : c'est le signal le plus fiable, bien plus que
// le recouvrement de termes. On restreint ensuite les notions à cette matière.
const SUBJECT_KEYWORDS: Record<string, string[]> = {
  MATH: ["mathematiques", "mathematique", "maths", "mathematics"],
  PHY: ["physique", "physics"],
  CHI: ["chimie", "chemistry"],
  SVT: ["svteehb", "svt", "sciences de la vie", "vie et de la terre", "biologie", "biology"],
  INFO: ["informatique", "computer science"],
  FR: ["francais", "french"],
  PHILO: ["philosophie", "philosophy"],
  ANG: ["anglais", "english"],
  LIT: ["litterature", "literature"],
  HIST: ["histoire", "history"],
  GEO: ["geographie", "geography"],
  ECM: ["citoyennete", "education civique", "instruction civique", "education a la citoyennete", "civic education", "citizenship"],
  ECO: ["economie", "economics"],
  COMM: ["commerce", "commercial"],
  COMPTA: ["comptabilite", "comptable", "accounting"],
  GEOL: ["geologie", "geology"],
  NUTR: ["alimentation et nutrition", "nutrition", "food and nutrition"],
  RELIG: ["etudes religieuses", "religious studies"],
  LOGIC: ["logique", "logic"],
  CG: ["culture generale", "general knowledge"],
  TECH: ["sciences et techniques industrielles", "engineering science"],
  BUREAU: ["bureautique", "secretariat", "office practice"],
  ART: ["arts et cinema", "cinema"],
  ELEC: ["electrotechnique", "electrical engineering"],
  EXPR: ["expression et communication"],
  LOG: ["logistique et transport", "logistique", "logistics"],
  MERCA: ["mercatique", "marketing"],
};

// Zone d'en-tête : la discipline y est annoncée. On prend le mot-clé qui apparaît le plus tôt.
const HEADER_CHARS = 700;
// Le titre suit "épreuve de/d'" (ou "subject/paper"). On y cherche d'abord : évite qu'un mot
// générique du corps (commerce, logique, physique) coiffe le vrai titre.
const TITLE_ANCHORS = ["epreuve de ", "epreuve d ", "epreuve ", "epreuves de ", "discipline ", "matiere ", "subject ", "paper "];
const TITLE_WINDOW = 90;

function pickEarliest(zone: string): string | null {
  let best: { code: string; idx: number; len: number } | null = null;
  for (const code in SUBJECT_KEYWORDS) {
    for (const kw of SUBJECT_KEYWORDS[code]) {
      const i = zone.indexOf(kw);
      if (i < 0) continue;
      if (!best || i < best.idx || (i === best.idx && kw.length > best.len)) best = { code, idx: i, len: kw.length };
    }
  }
  return best?.code ?? null;
}

export function detectSubject(paperText: string): string | null {
  const norm = ` ${normalize(paperText).replace(/\s+/g, " ")} `;
  // 1) titre ancré sur "épreuve de X" : la fenêtre juste après l'ancre
  for (const anchor of TITLE_ANCHORS) {
    const a = norm.indexOf(anchor);
    if (a < 0) continue;
    const hit = pickEarliest(norm.slice(a + anchor.length, a + anchor.length + TITLE_WINDOW));
    if (hit) return hit;
  }
  // 2) sinon, plus tôt dans l'en-tête, puis dans tout le texte
  return pickEarliest(norm.slice(0, HEADER_CHARS)) ?? pickEarliest(norm);
}

// Une notion candidate : son texte de référence (nom + titres/objectifs de ses leçons).
export interface TopicDoc {
  code: string;
  subjectCode: string;
  weight: number; // importance à l'examen (Topic.weight)
  text: string;
}

export interface TopicMatch {
  code: string;
  subjectCode: string;
  score: number; // relatif au meilleur (0..1)
  hits: number; // termes distincts partagés avec l'épreuve
}

// Classe les notions par proximité avec le texte de l'épreuve.
// Score = Σ idf(terme partagé) × (1 + ln(poids)), idf calculé sur l'ensemble des notions candidates.
export function matchTopics(docs: TopicDoc[], paperText: string, rules = MATCH_RULES, onlySubject?: string | null): TopicMatch[] {
  const paper = terms(paperText, rules);
  const pool = onlySubject ? docs.filter((d) => d.subjectCode === onlySubject) : docs;
  if (paper.size === 0 || pool.length === 0) return [];

  const docTerms = pool.map((d) => ({ doc: d, set: terms(d.text, rules) }));
  const df = new Map<string, number>(); // nombre de notions où chaque terme apparaît
  for (const { set } of docTerms) for (const t of set) df.set(t, (df.get(t) ?? 0) + 1);
  const n = docTerms.length;
  const idf = (t: string) => Math.log((n + 1) / ((df.get(t) ?? 0) + 1)) + 1;

  const scored: TopicMatch[] = [];
  for (const { doc, set } of docTerms) {
    let score = 0;
    let hits = 0;
    for (const t of set) {
      if (!paper.has(t)) continue;
      hits += 1;
      score += idf(t);
    }
    if (hits >= rules.minHits) scored.push({ code: doc.code, subjectCode: doc.subjectCode, score: score * (1 + Math.log(Math.max(1, doc.weight))), hits });
  }

  scored.sort((a, b) => b.score - a.score || b.hits - a.hits);
  const top = scored.slice(0, rules.maxTopics);
  const best = top[0]?.score ?? 1;
  return top.map((m) => ({ ...m, score: Math.round((m.score / best) * 100) / 100 }));
}

// Indice de confiance de reconnaissance (0..100). Déterministe et honnête : ce n'est PAS une probabilité,
// mais la combinaison de trois signaux réels — matière nommée en tête (le plus fiable), force de la
// meilleure notion (termes distincts partagés) et quantité de texte OCR lu.
export function confidenceScore(subjectDetected: boolean, matches: readonly TopicMatch[], readChars: number): number {
  if (matches.length === 0) return 0;
  const subjectPts = subjectDetected ? 45 : 0;
  const topHits = matches[0]?.hits ?? 0;
  const strengthPts = Math.min(1, topHits / 8) * 35;
  const ocrPts = Math.min(1, readChars / 600) * 20;
  return Math.round(subjectPts + strengthPts + ocrPts);
}

// Résultat d'un job, stocké dans FormationJob.result (jamais le texte brut de l'épreuve : données de mineurs).
export interface MatchedTopicView {
  topicCode: string;
  nameFr: string;
  nameEn: string;
  subjectCode: string;
  hits: number;
  lessonSlug: string | null; // premier cours publié de la notion (mini-cours)
  lessonTitle: string | null;
  exerciseCount: number; // exercices disponibles dans la banque
}

export interface FormationResult {
  matched: MatchedTopicView[];
  addedToPlan: number; // notions ajoutées au plan d'étude actif
  readChars: number; // longueur du texte OCR (indice de qualité de lecture), pas le texte lui-même
  confidence: number; // 0..100 : indice de reconnaissance (voir confidenceScore), pas une probabilité
}
