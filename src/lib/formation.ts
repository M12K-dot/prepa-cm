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
export function matchTopics(docs: TopicDoc[], paperText: string, rules = MATCH_RULES): TopicMatch[] {
  const paper = terms(paperText, rules);
  if (paper.size === 0 || docs.length === 0) return [];

  const docTerms = docs.map((d) => ({ doc: d, set: terms(d.text, rules) }));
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
}
