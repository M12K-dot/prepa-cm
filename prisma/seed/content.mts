// Contenus : notions de Tle (BAC, ENSP) ici ; 4e → 3e dans content-college.mts, 2nde → Tle dans content-lycee.mts.
// Chaque notion a 1 question de diagnostic + 3 exercices d'entraînement, corrigés pas à pas,
// puis des exercices de démonstration des autres types (vrai/faux, cases, trous, paires, ordre, rédaction).
import type { ExamTrack } from "@prisma/client";
import { COLLEGE_TOPICS } from "./content-college.mts";
import { LYCEE_TOPICS } from "./content-lycee.mts";
import { PROG_FR_TOPICS } from "./content-prog-fr.mts";
import { PROG_GCE_TOPICS } from "./content-prog-gce.mts";
import { COMPLEMENTS_2_TOPICS } from "./content-complements-2.mts";
import { CEP_TOPICS } from "./content-cep.mts";
import { CONCADM_TOPICS } from "./content-concours-admin.mts";
import { BTS_TOPICS } from "./content-bts.mts";
import { LV2_TOPICS } from "./content-lv2.mts";
import { FR_COMPLEMENTS_TOPICS } from "./content-fr-complements.mts";
import { GCE_O_ARTS_2_TOPICS } from "./content-gce-o-arts-2.mts";
import { GCE_O_ARTS_TOPICS } from "./content-gce-o-arts.mts";
import { TVEE_TOPICS } from "./content-tvee.mts";
import { TECH_TOPICS } from "./content-tech.mts";
import { GCE_A_ARTS_TOPICS } from "./content-gce-a-arts.mts";
import { CONCOURS_GEN_TOPICS } from "./content-concours-gen.mts";
import { GCE_O_SCI_TOPICS } from "./content-gce-o-sci.mts";
import { FR_MATHS_TOPICS } from "./content-fr-maths.mts";
import { FR_SCIENCES_TOPICS } from "./content-fr-sciences.mts";
import { FR_SH_TOPICS } from "./content-fr-sh.mts";
import { FR_LETTRES_TOPICS } from "./content-fr-lettres.mts";
import { GCE_A_SCI_TOPICS } from "./content-gce-a-sci.mts";
import { CONCOURS_SCI_TOPICS } from "./content-concours-sci.mts";
import type { PaperSeed } from "./paper-kit.mts";
import { PAPERS_SEQ_LIT_5 } from "./content-papers-seq-lit-5.mts";
import { currentFormat } from "./paper-format.mts";
import { PAPERS_SEQ_LIT_4 } from "./content-papers-seq-lit-4.mts";
import { PAPERS_SEQ_LIT_3 } from "./content-papers-seq-lit-3.mts";
import { PAPERS_SEQ_LIT_2 } from "./content-papers-seq-lit-2.mts";
import { PAPERS_SEQ_LIT } from "./content-papers-seq-lit.mts";
import { PAPERS_SEQ_SCI_3 } from "./content-papers-seq-sci-3.mts";
import { PAPERS_SEQ_SCI_2 } from "./content-papers-seq-sci-2.mts";
import { PAPERS_SEQ_SCI } from "./content-papers-seq-sci.mts";
import { PAPERS_CONCOURS_2 } from "./content-papers-concours-2.mts";
import { PAPERS_CONCOURS } from "./content-papers-concours.mts";
import { PAPERS_SEQ } from "./content-papers-seq.mts";
import { PAPERS_SEQ_2 } from "./content-papers-seq-2.mts";
import { PAPERS_BEPC } from "./content-papers-bepc.mts";
import { PAPERS_BEPC_2 } from "./content-papers-bepc-2.mts";
import { PAPERS_SCI_2 } from "./content-papers-sci-2.mts";
import { PAPERS_SCI } from "./content-papers-sci.mts";
import { PAPERS_GCE_2 } from "./content-papers-gce-2.mts";
import { PAPERS_GCE } from "./content-papers-gce.mts";
import { PAPERS_CEP } from "./content-papers-cep.mts";
import { PAPERS_CEP_SEQ } from "./content-papers-cep-seq.mts";
import { PAPERS_BTS } from "./content-bts-papers.mts";
import { PAPERS_BAC_SCI } from "./content-papers-bac-sci.mts";
import { PAPERS_BEPC_PROBA_SCI } from "./content-papers-bepc-proba-sci.mts";
import { PAPERS_GCE_EXTRA } from "./content-papers-gce-extra.mts";
import { PAPERS_SEQ_EXTRA } from "./content-papers-seq-extra.mts";
import { PAPERS_FR_LETTRES } from "./content-papers-fr-lettres.mts";

export interface ChoiceSeed {
  id: string;
  label: string; // texte neutre (formules) ou français
  labelEn?: string;
  whyWrongFr?: string;
  whyWrongEn?: string;
}

export interface ItemSeed {
  id: string;
  label: string;
  labelEn?: string;
}

// Données propres au type (même forme que ExerciseData dans src/lib/grading.ts).
export interface ExerciseDataSeed {
  blanks?: { accept: string[]; numeric?: boolean; tolerance?: number }[];
  left?: ItemSeed[];
  right?: ItemSeed[];
  items?: ItemSeed[];
  rubric?: { id: string; fr: string; en: string; points: number }[];
}

export interface ExerciseSeed {
  kind: "MCQ" | "NUMERIC" | "TRUE_FALSE" | "MULTI" | "CLOZE" | "MATCH" | "ORDER" | "ESSAY";
  isDiagnostic?: boolean;
  difficulty: number;
  points?: number; // barème (1 par défaut)
  data?: ExerciseDataSeed;
  figure?: { svg: string; altFr: string; altEn: string }; // SVG statique, affiché en <img>
  promptFr: string;
  promptEn: string;
  choices?: ChoiceSeed[];
  answer: string;
  tolerance?: number;
  stepsFr: string[];
  stepsEn: string[];
}

export interface TopicSeed {
  code: string;
  subject: string;
  nameFr: string;
  nameEn: string;
  weight: number;
  examCodes: string[]; // examens où la notion est au programme
  exercises: ExerciseSeed[];
}

// Notions de Terminale : arithmétique en C/E seulement, le reste aussi en D et TI.
// Concours post-Bac scientifiques : programme de Tle C/D (docs/sources/concours.md).
const SCI_CONCOURS = ["ENSP", "ENS_SCIENCES", "IUT", "ENSPT", "ENSTP", "ENSET", "COLTECH", "UCAC_ICAM"];
const MATH_EXAMS = ["CL_TLE", "BAC_C", "BAC_D", "BAC_E", "BAC_TI", ...SCI_CONCOURS];
const ARITH_EXAMS = ["CL_TLE", "BAC_C", "BAC_E", "ENSP", "ENS_SCIENCES"];
const SCI_EXAMS = ["CL_TLE", "BAC_C", "BAC_D", "BAC_E", ...SCI_CONCOURS, "FMSB", "FASA"];

export const SUBJECTS = [
  { code: "MATH", nameFr: "Mathématiques", nameEn: "Mathematics" },
  { code: "PHY", nameFr: "Physique", nameEn: "Physics" },
  { code: "CHI", nameFr: "Chimie", nameEn: "Chemistry" },
  { code: "SVT", nameFr: "SVT (sciences de la vie et de la Terre)", nameEn: "Biology and earth sciences" },
  { code: "INFO", nameFr: "Informatique", nameEn: "Computer science" },
  { code: "FR", nameFr: "Français", nameEn: "French" },
  { code: "PHILO", nameFr: "Philosophie", nameEn: "Philosophy" },
  { code: "ANG", nameFr: "Anglais", nameEn: "English language" },
  { code: "LIT", nameFr: "Littérature", nameEn: "Literature" },
  { code: "HIST", nameFr: "Histoire", nameEn: "History" },
  { code: "GEO", nameFr: "Géographie", nameEn: "Geography" },
  { code: "ECM", nameFr: "Éducation à la citoyenneté", nameEn: "Citizenship education" },
  { code: "ECO", nameFr: "Économie", nameEn: "Economics" },
  { code: "COMM", nameFr: "Commerce", nameEn: "Commerce" },
  { code: "COMPTA", nameFr: "Comptabilité", nameEn: "Accounting" },
  { code: "GEOL", nameFr: "Géologie", nameEn: "Geology" },
  { code: "NUTR", nameFr: "Alimentation et nutrition", nameEn: "Food and nutrition" },
  { code: "RELIG", nameFr: "Études religieuses", nameEn: "Religious studies" },
  { code: "LOGIC", nameFr: "Logique", nameEn: "Logic" },
  { code: "CG", nameFr: "Culture générale", nameEn: "General knowledge" },
  { code: "TECH", nameFr: "Sciences et techniques industrielles", nameEn: "Engineering science" },
  { code: "BUREAU", nameFr: "Bureautique et secrétariat", nameEn: "Office practice" },
  { code: "ART", nameFr: "Arts et cinéma", nameEn: "Arts and cinema" },
  { code: "ELEC", nameFr: "Électrotechnique", nameEn: "Electrical engineering" },
  { code: "EXPR", nameFr: "Expression et communication", nameEn: "Expression and communication" },
  { code: "LOG", nameFr: "Logistique et transport", nameEn: "Logistics and transport" },
  { code: "MERCA", nameFr: "Mercatique et commerce", nameEn: "Marketing and sales" },
  { code: "ST", nameFr: "Sciences et technologie", nameEn: "Science and technology" },
  { code: "EPS", nameFr: "Éducation physique et sportive", nameEn: "Physical education and sport" },
  { code: "EA", nameFr: "Éducation artistique", nameEn: "Arts education" },
  { code: "ALL", nameFr: "Allemand (LV2)", nameEn: "German (second language)" },
  { code: "ESP", nameFr: "Espagnol (LV2)", nameEn: "Spanish (second language)" },
  { code: "ITA", nameFr: "Italien (LV2)", nameEn: "Italian (second language)" },
];

// Catalogue complet. Dates de démonstration : à remplacer par le calendrier officiel de l'année.
// Une classe n'a pas d'examen : sa « date » est la fin de l'année scolaire.
type ExamSeed = { code: string; nameFr: string; nameEn: string; track: ExamTrack; series: string | null; date: string; sortOrder: number };
const exam = (track: ExamTrack, date: string) => (code: string, nameFr: string, nameEn: string, series: string | null = null) => ({ code, nameFr, nameEn, track, series, date });
const classe = exam("CLASSE", "2027-06-30");
const proba = exam("PROBATOIRE", "2027-06-07");
const bac = exam("BAC", "2027-06-14");
const tech = exam("TECHNIQUE", "2027-06-21");
const concours = (code: string, nameFr: string, nameEn: string, date: string, series: string | null = null) => ({ code, nameFr, nameEn, track: "CONCOURS" as ExamTrack, series, date });

// Classes retirées du catalogue : le secondaire commence en 4e (Form 3), deux ans avant le BEPC / GCE O Level.
// Le CEP revient (demande explicite : cours CEP → BAC → concours), servi par les cours de content/lessons/cep.
export const REMOVED_EXAMS = ["CL_6E", "CL_5E", "FORM_1", "FORM_2"];

export const EXAMS: ExamSeed[] = [
  // Date de démonstration : le calendrier officiel du CEP 2027 n'est pas encore publié.
  exam("PRIMAIRE", "2027-06-01")("CEP", "Certificat d'études primaires (CEP)", "Primary school certificate (CEP, French system)"),
  classe("CL_4E", "Classe de 4e", "4e (French system)"),
  classe("CL_3E", "Classe de 3e", "3e (French system)"),
  classe("CL_2NDE", "Classe de 2nde", "2nde (French system)"),
  classe("CL_1ERE", "Classe de 1ère", "1ère (French system)"),
  classe("CL_TLE", "Classe de Terminale", "Terminale (French system)"),
  classe("FORM_3", "Form 3", "Form 3"),
  classe("FORM_4", "Form 4", "Form 4"),
  classe("FORM_5", "Form 5", "Form 5"),
  classe("LOWER_6", "Lower Sixth", "Lower Sixth"),
  // Dates 2027 : décision n°966/26/MINESEC (relayée par 237online, oct. 2026). BAC ESG non publié : date estimée.
  exam("BEPC", "2027-05-31")("BEPC", "BEPC", "BEPC"),
  proba("PROBATOIRE_A", "Probatoire A", "Probatoire A", "A"),
  proba("PROBATOIRE_C", "Probatoire C", "Probatoire C", "C"),
  proba("PROBATOIRE_D", "Probatoire D", "Probatoire D", "D"),
  { ...proba("PROBATOIRE_E", "Probatoire E", "Probatoire E", "E"), date: "2027-06-02" },
  { ...proba("PROBATOIRE_TI", "Probatoire TI", "Probatoire TI", "TI"), date: "2027-06-04" },
  bac("BAC_A", "Baccalauréat A", "Baccalaureate A", "A"),
  bac("BAC_C", "Baccalauréat C", "Baccalaureate C", "C"),
  bac("BAC_D", "Baccalauréat D", "Baccalaureate D", "D"),
  bac("BAC_E", "Baccalauréat E", "Baccalaureate E", "E"),
  bac("BAC_TI", "Baccalauréat TI", "Baccalaureate TI", "TI"),
  exam("GCE_O", "2027-06-01")("GCE_O", "GCE Ordinary Level", "GCE Ordinary Level"),
  exam("GCE_A", "2027-06-01")("GCE_A", "GCE Advanced Level", "GCE Advanced Level"),
  { ...tech("CAP", "CAP", "CAP (vocational certificate)"), date: "2027-05-31" },
  { ...tech("PROBATOIRE_TECH", "Probatoire technique (F, G)", "Technical Probatoire (F, G)"), date: "2027-05-31" },
  { ...tech("BAC_TECH", "Baccalauréat technique (F, G)", "Technical Baccalaureate (F, G)"), date: "2027-05-24" },
  { ...tech("BT", "Brevet de technicien (BT)", "Technician certificate (BT)"), date: "2027-05-24" },
  tech("GCE_TVEE", "GCE TVEE (technique anglophone)", "GCE TVEE (technical, anglophone)"),
  tech("BTS", "BTS", "BTS (higher technician)"),
  // Filières (spécialités) du BTS, organisées par le MINESUP (DECC). Chaque spécialité est une option à part, comme les séries du BAC.
  // Secteur tertiaire (commerce, gestion, services) :
  tech("BTS_CGE", "BTS Comptabilité et gestion des entreprises (CGE)", "BTS Business accounting and management (CGE)", "CGE"),
  tech("BTS_GLT", "BTS Gestion logistique et transport (GLT)", "BTS Logistics and transport management (GLT)", "GLT"),
  tech("BTS_BQF", "BTS Banque et finance", "BTS Banking and finance", "BQF"),
  tech("BTS_ACC", "BTS Action et communication commerciales (marketing-vente)", "BTS Sales and commercial communication (marketing)", "ACC"),
  tech("BTS_GRH", "BTS Gestion des ressources humaines (GRH)", "BTS Human resource management (GRH)", "GRH"),
  tech("BTS_SD", "BTS Secrétariat de direction", "BTS Executive secretarial studies", "SD"),
  tech("BTS_COM", "BTS Communication des organisations", "BTS Organisational communication", "COM"),
  tech("BTS_ASR", "BTS Assurance", "BTS Insurance", "ASR"),
  tech("BTS_CI", "BTS Commerce international", "BTS International trade", "CI"),
  // Secteur industriel (technologies, génie) :
  tech("BTS_GL", "BTS Génie logiciel (informatique)", "BTS Software engineering (computing)", "GL"),
  tech("BTS_RT", "BTS Réseaux et télécommunications", "BTS Networks and telecommunications", "RT"),
  tech("BTS_ELT", "BTS Électrotechnique", "BTS Electrical engineering (electrotechnics)", "ELT"),
  tech("BTS_EL", "BTS Électronique", "BTS Electronics", "EL"),
  tech("BTS_MIP", "BTS Maintenance industrielle et productique (MIP)", "BTS Industrial maintenance and production (MIP)", "MIP"),
  tech("BTS_MAVA", "BTS Maintenance et après-vente automobile", "BTS Automotive maintenance and after-sales", "MAVA"),
  tech("BTS_GC", "BTS Génie civil (bâtiment, travaux publics)", "BTS Civil engineering (building, public works)", "GC"),
  tech("BTS_FC", "BTS Froid et climatisation", "BTS Refrigeration and air conditioning", "FC"),
  tech("BTS_MECA", "BTS Mécatronique", "BTS Mechatronics", "MECA"),
  tech("BTS_IAA", "BTS Industries agro-alimentaires (IAA)", "BTS Food-processing industries (IAA)", "IAA"),
  tech("HND", "HND", "HND (Higher National Diploma)"),
  concours("ENSP", "Concours ENSP Yaoundé", "ENSP Yaoundé entrance exam", "2027-07-17", "C"),
  concours("ENS_SCIENCES", "Concours ENS Yaoundé (sciences)", "ENS Yaoundé entrance exam (sciences)", "2027-07-24", "C"),
  concours("ENS_LETTRES", "Concours ENS Yaoundé (lettres)", "ENS Yaoundé entrance exam (arts)", "2027-07-24", "A"),
  concours("FMSB", "Concours FMSB (médecine)", "FMSB entrance exam (medicine)", "2027-07-31", "D"),
  concours("IUT", "Concours IUT Douala", "IUT Douala entrance exam", "2027-07-10"),
  concours("ENSPT", "Concours ENSPT (postes et télécoms)", "ENSPT entrance exam (telecoms)", "2027-08-07", "C"),
  concours("FASA", "Concours FASA Dschang (agronomie)", "FASA Dschang entrance exam (agronomy)", "2027-08-14", "D"),
  concours("ESSEC", "Concours ESSEC Douala", "ESSEC Douala entrance exam", "2027-08-21"),
  concours("ESSTIC", "Concours ESSTIC (journalisme)", "ESSTIC entrance exam (journalism)", "2027-08-28", "A"),
  concours("ENAM", "Concours ENAM", "ENAM entrance exam", "2027-09-04"),
  concours("IRIC", "Concours IRIC", "IRIC entrance exam", "2027-09-11"),
  concours("ENSET", "Concours ENSET Douala", "ENSET Douala entrance exam", "2027-08-14", "C"),
  concours("ENSTP", "Concours ENSTP (travaux publics)", "ENSTP entrance exam (public works)", "2027-08-21", "C"),
  concours("ISSEA", "Concours ISSEA (statistique)", "ISSEA entrance exam (statistics)", "2027-04-20", "C"),
  concours("IFORD", "Concours IFORD (démographie)", "IFORD entrance exam (demography)", "2027-05-15"),
  concours("ENSAI", "Concours ENSAI Ngaoundéré", "ENSAI Ngaoundéré entrance exam", "2027-08-07", "C"),
  concours("COLTECH", "Concours COLTECH Bambili", "COLTECH Bambili entrance exam", "2027-08-28", "C"),
  concours("UCAC_ICAM", "Concours UCAC-ICAM", "UCAC-ICAM entrance exam", "2027-06-26", "C"),
  concours("EAMAU", "Concours EAMAU (architecture)", "EAMAU entrance exam (architecture)", "2027-07-03", "C"),
  concours("EAMAC", "Concours EAMAC (aviation civile)", "EAMAC entrance exam (civil aviation)", "2027-07-03", "C"),
  concours("IIA", "Concours IIA Yaoundé (assurances)", "IIA Yaoundé entrance exam (insurance)", "2027-09-18"),
  concours("INJS", "Concours INJS (sport)", "INJS entrance exam (sport)", "2027-09-18"),
  concours("EMIA", "Concours EMIA (officiers)", "EMIA entrance exam (officers)", "2027-09-25"),
  concours("POLICE", "Concours de la Police", "Police recruitment exam", "2027-10-02"),
  concours("GENDARMERIE", "Concours de la Gendarmerie", "Gendarmerie recruitment exam", "2027-10-09"),
  concours("DOUANES", "Concours des Douanes", "Customs recruitment exam", "2027-10-16"),
  concours("ENIEG", "Concours ENIEG (instituteurs)", "ENIEG entrance exam (primary teachers)", "2027-08-28"),
  concours("TRESOR", "Concours du Trésor", "Treasury recruitment exam", "2027-10-23"),
  concours("IDE", "Concours IDE, sages-femmes et TMS (santé)", "Nursing, midwifery and health technician entrance exam", "2027-09-11", "D"),
  concours("EAUX_FORETS", "Concours Eaux et forêts (MINFOF)", "Forestry agents recruitment exam", "2027-10-30"),
].map((e, i) => ({ ...e, sortOrder: i }));

const BASE_TOPICS: TopicSeed[] = [
  {
    code: "MATH.SUITES", subject: "MATH", nameFr: "Suites numériques", nameEn: "Sequences", weight: 3, examCodes: MATH_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 1,
        promptFr: "La suite (uₙ) est définie par u₀ = 2 et uₙ₊₁ = 3uₙ. Que vaut u₄ ?",
        promptEn: "The sequence (uₙ) is defined by u₀ = 2 and uₙ₊₁ = 3uₙ. What is u₄?",
        choices: [
          { id: "a", label: "54", whyWrongFr: "54 = 2 × 3³ : c'est u₃. On multiplie 4 fois par 3 pour aller de u₀ à u₄.", whyWrongEn: "54 = 2 × 3³ is u₃. You multiply by 3 four times to go from u₀ to u₄." },
          { id: "b", label: "162" },
          { id: "c", label: "24", whyWrongFr: "La suite est géométrique (on multiplie par 3), pas « u₀ × 3 × 4 ».", whyWrongEn: "The sequence is geometric (multiply by 3); it is not u₀ × 3 × 4." },
          { id: "d", label: "486", whyWrongFr: "486 = 2 × 3⁵ : c'est u₅, un terme de trop.", whyWrongEn: "486 = 2 × 3⁵ is u₅, one term too far." },
        ],
        answer: "b",
        stepsFr: ["(uₙ) est géométrique de raison q = 3 et de premier terme u₀ = 2.", "Donc uₙ = u₀ × qⁿ = 2 × 3ⁿ.", "u₄ = 2 × 3⁴ = 2 × 81 = 162."],
        stepsEn: ["(uₙ) is geometric with ratio q = 3 and first term u₀ = 2.", "So uₙ = u₀ × qⁿ = 2 × 3ⁿ.", "u₄ = 2 × 3⁴ = 2 × 81 = 162."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "(uₙ) est arithmétique de premier terme u₀ = 5 et de raison r = 3. Calcule S = u₀ + u₁ + … + u₉.",
        promptEn: "(uₙ) is arithmetic with first term u₀ = 5 and common difference r = 3. Compute S = u₀ + u₁ + … + u₉.",
        answer: "185",
        stepsFr: ["u₉ = u₀ + 9r = 5 + 27 = 32.", "La somme compte 10 termes : S = nombre de termes × (premier + dernier) / 2.", "S = 10 × (5 + 32) / 2 = 185."],
        stepsEn: ["u₉ = u₀ + 9r = 5 + 27 = 32.", "The sum has 10 terms: S = number of terms × (first + last) / 2.", "S = 10 × (5 + 32) / 2 = 185."],
      },
      {
        kind: "MCQ", difficulty: 3,
        promptFr: "Soit Sₙ = 1 + 1/2 + 1/4 + … + (1/2)ⁿ. Quelle est la limite de Sₙ quand n → +∞ ?",
        promptEn: "Let Sₙ = 1 + 1/2 + 1/4 + … + (1/2)ⁿ. What is the limit of Sₙ as n → +∞?",
        choices: [
          { id: "a", label: "1", whyWrongFr: "1 est le premier terme ; chaque terme ajouté fait dépasser 1.", whyWrongEn: "1 is the first term; every added term pushes the sum above 1." },
          { id: "b", label: "+∞", whyWrongFr: "La raison 1/2 est entre -1 et 1 : (1/2)ⁿ⁺¹ → 0, la somme converge.", whyWrongEn: "The ratio 1/2 lies between -1 and 1: (1/2)ⁿ⁺¹ → 0, so the sum converges." },
          { id: "c", label: "2" },
          { id: "d", label: "1/2", whyWrongFr: "1/2 est la raison, pas la limite de la somme.", whyWrongEn: "1/2 is the ratio, not the limit of the sum." },
        ],
        answer: "c",
        stepsFr: ["Sₙ est la somme de n + 1 termes d'une suite géométrique de raison q = 1/2.", "Sₙ = (1 − (1/2)ⁿ⁺¹) / (1 − 1/2) = 2(1 − (1/2)ⁿ⁺¹).", "Comme (1/2)ⁿ⁺¹ → 0, Sₙ → 2."],
        stepsEn: ["Sₙ is the sum of n + 1 terms of a geometric sequence with ratio q = 1/2.", "Sₙ = (1 − (1/2)ⁿ⁺¹) / (1 − 1/2) = 2(1 − (1/2)ⁿ⁺¹).", "Since (1/2)ⁿ⁺¹ → 0, Sₙ → 2."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "Calcule la limite de uₙ = (2n + 1) / (n + 3) quand n → +∞.",
        promptEn: "Compute the limit of uₙ = (2n + 1) / (n + 3) as n → +∞.",
        answer: "2",
        stepsFr: ["On factorise par n : uₙ = (2 + 1/n) / (1 + 3/n).", "1/n → 0 et 3/n → 0.", "Donc uₙ → 2 / 1 = 2."],
        stepsEn: ["Factor out n: uₙ = (2 + 1/n) / (1 + 3/n).", "1/n → 0 and 3/n → 0.", "So uₙ → 2 / 1 = 2."],
      },
    ],
  },
  {
    code: "MATH.LIMITES", subject: "MATH", nameFr: "Limites et continuité", nameEn: "Limits and continuity", weight: 3, examCodes: MATH_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 1,
        promptFr: "Que vaut la limite de f(x) = (3x² − x + 1) / (x² + 5) quand x → +∞ ?",
        promptEn: "What is the limit of f(x) = (3x² − x + 1) / (x² + 5) as x → +∞?",
        choices: [
          { id: "a", label: "+∞", whyWrongFr: "Numérateur et dénominateur sont de même degré (2) : la limite est finie.", whyWrongEn: "Numerator and denominator have the same degree (2): the limit is finite." },
          { id: "b", label: "1/5", whyWrongFr: "1/5 est f(0) ; en +∞ on garde les termes de plus haut degré.", whyWrongEn: "1/5 is f(0); at +∞ you keep the highest-degree terms." },
          { id: "c", label: "0", whyWrongFr: "La limite vaut 0 seulement si le degré du dénominateur est plus grand.", whyWrongEn: "The limit is 0 only when the denominator has the higher degree." },
          { id: "d", label: "3" },
        ],
        answer: "d",
        stepsFr: ["En +∞, une fraction rationnelle a la limite du quotient de ses termes de plus haut degré.", "f(x) se comporte comme 3x² / x² = 3.", "La limite est 3."],
        stepsEn: ["At +∞, a rational function has the limit of the ratio of its highest-degree terms.", "f(x) behaves like 3x² / x² = 3.", "The limit is 3."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "Calcule la limite de sin(3x) / x quand x → 0.",
        promptEn: "Compute the limit of sin(3x) / x as x → 0.",
        answer: "3",
        stepsFr: ["On écrit sin(3x) / x = 3 × sin(3x) / (3x).", "On pose X = 3x : X → 0 et sin(X) / X → 1.", "La limite vaut 3 × 1 = 3."],
        stepsEn: ["Write sin(3x) / x = 3 × sin(3x) / (3x).", "Let X = 3x: X → 0 and sin(X) / X → 1.", "The limit is 3 × 1 = 3."],
      },
      {
        kind: "NUMERIC", difficulty: 4,
        promptFr: "Calcule la limite de √(x² + x) − x quand x → +∞ (réponse décimale acceptée).",
        promptEn: "Compute the limit of √(x² + x) − x as x → +∞ (decimal answer accepted).",
        answer: "0.5",
        stepsFr: ["Forme indéterminée ∞ − ∞ : on multiplie par la quantité conjuguée √(x² + x) + x.", "On obtient x / (√(x² + x) + x) = 1 / (√(1 + 1/x) + 1) pour x > 0.", "Quand x → +∞, cela tend vers 1 / (1 + 1) = 1/2."],
        stepsEn: ["Indeterminate form ∞ − ∞: multiply by the conjugate √(x² + x) + x.", "You get x / (√(x² + x) + x) = 1 / (√(1 + 1/x) + 1) for x > 0.", "As x → +∞, this tends to 1 / (1 + 1) = 1/2."],
      },
      {
        kind: "MCQ", difficulty: 3,
        promptFr: "Que vaut la limite de x ln(x) quand x → 0⁺ ?",
        promptEn: "What is the limit of x ln(x) as x → 0⁺?",
        choices: [
          { id: "a", label: "0" },
          { id: "b", label: "−∞", whyWrongFr: "ln(x) → −∞ mais x → 0 l'emporte : c'est une croissance comparée.", whyWrongEn: "ln(x) → −∞ but x → 0 wins: this is a standard comparative growth limit." },
          { id: "c", label: "1", whyWrongFr: "Aucun facteur ne tend vers 1 ici.", whyWrongEn: "No factor tends to 1 here." },
          { id: "d", label: "+∞", whyWrongFr: "Pour 0 < x < 1, x ln(x) est négatif : la limite ne peut pas être +∞.", whyWrongEn: "For 0 < x < 1, x ln(x) is negative, so the limit cannot be +∞." },
        ],
        answer: "a",
        stepsFr: ["C'est une forme 0 × (−∞).", "Résultat de cours (croissances comparées) : lim x→0⁺ x ln(x) = 0.", "La limite est 0."],
        stepsEn: ["This is a 0 × (−∞) form.", "Standard result (comparative growth): lim x→0⁺ x ln(x) = 0.", "The limit is 0."],
      },
    ],
  },
  {
    code: "MATH.DERIVATION", subject: "MATH", nameFr: "Dérivation et étude de fonctions", nameEn: "Derivatives and curve sketching", weight: 3, examCodes: MATH_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 2,
        promptFr: "f(x) = x² eˣ. Quelle est la dérivée f'(x) ?",
        promptEn: "f(x) = x² eˣ. What is the derivative f'(x)?",
        choices: [
          { id: "a", label: "2x eˣ", whyWrongFr: "On ne dérive pas un produit facteur par facteur : (uv)' = u'v + uv'.", whyWrongEn: "You cannot differentiate a product factor by factor: (uv)' = u'v + uv'." },
          { id: "b", label: "(x² + 2x) eˣ" },
          { id: "c", label: "x² eˣ", whyWrongFr: "Seule eˣ est sa propre dérivée ; il manque la dérivée de x².", whyWrongEn: "Only eˣ is its own derivative; the derivative of x² is missing." },
          { id: "d", label: "2x eˣ + eˣ", whyWrongFr: "Dans uv', u = x² doit multiplier eˣ, pas 1.", whyWrongEn: "In uv', u = x² must multiply eˣ, not 1." },
        ],
        answer: "b",
        stepsFr: ["f = u × v avec u = x² et v = eˣ ; u' = 2x et v' = eˣ.", "f' = u'v + uv' = 2x eˣ + x² eˣ.", "f'(x) = (x² + 2x) eˣ."],
        stepsEn: ["f = u × v with u = x² and v = eˣ; u' = 2x and v' = eˣ.", "f' = u'v + uv' = 2x eˣ + x² eˣ.", "f'(x) = (x² + 2x) eˣ."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "f(x) = ln(x² + 1). Calcule f'(1).",
        promptEn: "f(x) = ln(x² + 1). Compute f'(1).",
        answer: "1",
        stepsFr: ["(ln u)' = u' / u avec u = x² + 1 et u' = 2x.", "f'(x) = 2x / (x² + 1).", "f'(1) = 2 / 2 = 1."],
        stepsEn: ["(ln u)' = u' / u with u = x² + 1 and u' = 2x.", "f'(x) = 2x / (x² + 1).", "f'(1) = 2 / 2 = 1."],
      },
      {
        kind: "NUMERIC", difficulty: 3,
        promptFr: "f(x) = x³ − 3x. En quelle abscisse f admet-elle un minimum local ?",
        promptEn: "f(x) = x³ − 3x. At which x does f have a local minimum?",
        answer: "1",
        stepsFr: ["f'(x) = 3x² − 3 = 3(x − 1)(x + 1), nulle en x = −1 et x = 1.", "f' est négative sur ]−1 ; 1[ et positive sur ]1 ; +∞[.", "f décroît puis croît autour de 1 : minimum local en x = 1."],
        stepsEn: ["f'(x) = 3x² − 3 = 3(x − 1)(x + 1), which is zero at x = −1 and x = 1.", "f' is negative on (−1, 1) and positive on (1, +∞).", "f decreases then increases around 1: local minimum at x = 1."],
      },
      {
        kind: "MCQ", difficulty: 3,
        promptFr: "Quelle est l'équation de la tangente à la courbe de f(x) = √x au point d'abscisse 4 ?",
        promptEn: "What is the equation of the tangent to the curve of f(x) = √x at x = 4?",
        choices: [
          { id: "a", label: "y = x/4 + 2", whyWrongFr: "Il faut y = f'(4)(x − 4) + f(4) : on n'ajoute pas f(4) sans retirer f'(4) × 4.", whyWrongEn: "Use y = f'(4)(x − 4) + f(4): you cannot add f(4) without subtracting f'(4) × 4." },
          { id: "b", label: "y = x/2", whyWrongFr: "f'(x) = 1 / (2√x), donc f'(4) = 1/4 et non 1/2.", whyWrongEn: "f'(x) = 1 / (2√x), so f'(4) = 1/4, not 1/2." },
          { id: "c", label: "y = x/4 + 1" },
          { id: "d", label: "y = 4x − 14", whyWrongFr: "La pente est f'(4) = 1/4, pas 4.", whyWrongEn: "The slope is f'(4) = 1/4, not 4." },
        ],
        answer: "c",
        stepsFr: ["f(4) = 2 et f'(x) = 1 / (2√x), donc f'(4) = 1/4.", "Tangente : y = f'(4)(x − 4) + f(4) = (x − 4)/4 + 2.", "y = x/4 + 1."],
        stepsEn: ["f(4) = 2 and f'(x) = 1 / (2√x), so f'(4) = 1/4.", "Tangent: y = f'(4)(x − 4) + f(4) = (x − 4)/4 + 2.", "y = x/4 + 1."],
      },
    ],
  },
  {
    code: "MATH.INTEGRALES", subject: "MATH", nameFr: "Calcul intégral", nameEn: "Integration", weight: 3, examCodes: MATH_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 1,
        promptFr: "Calcule I = ∫₀¹ (2x + 1) dx.",
        promptEn: "Compute I = ∫₀¹ (2x + 1) dx.",
        choices: [
          { id: "a", label: "3", whyWrongFr: "3 = f(1) : on a évalué la fonction au lieu d'une primitive.", whyWrongEn: "3 = f(1): you evaluated the function instead of an antiderivative." },
          { id: "b", label: "2" },
          { id: "c", label: "1", whyWrongFr: "Il manque la primitive de 1, qui est x.", whyWrongEn: "The antiderivative of 1, which is x, is missing." },
          { id: "d", label: "3/2", whyWrongFr: "La primitive de 2x est x² (et non x²/2) : I = [x² + x]₀¹.", whyWrongEn: "The antiderivative of 2x is x² (not x²/2): I = [x² + x]₀¹." },
        ],
        answer: "b",
        stepsFr: ["Une primitive de 2x + 1 est F(x) = x² + x.", "I = F(1) − F(0) = (1 + 1) − 0.", "I = 2."],
        stepsEn: ["An antiderivative of 2x + 1 is F(x) = x² + x.", "I = F(1) − F(0) = (1 + 1) − 0.", "I = 2."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "Calcule ∫₀^π sin(x) dx.",
        promptEn: "Compute ∫₀^π sin(x) dx.",
        answer: "2",
        stepsFr: ["Une primitive de sin est −cos.", "∫₀^π sin(x) dx = −cos(π) − (−cos(0)) = 1 + 1.", "Le résultat est 2."],
        stepsEn: ["An antiderivative of sin is −cos.", "∫₀^π sin(x) dx = −cos(π) − (−cos(0)) = 1 + 1.", "The result is 2."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "Calcule ∫₁^e (1/x) dx.",
        promptEn: "Compute ∫₁^e (1/x) dx.",
        answer: "1",
        stepsFr: ["Une primitive de 1/x sur ]0 ; +∞[ est ln(x).", "∫₁^e (1/x) dx = ln(e) − ln(1) = 1 − 0.", "Le résultat est 1."],
        stepsEn: ["An antiderivative of 1/x on (0, +∞) is ln(x).", "∫₁^e (1/x) dx = ln(e) − ln(1) = 1 − 0.", "The result is 1."],
      },
      {
        kind: "NUMERIC", difficulty: 4,
        promptFr: "Calcule ∫₀¹ x eˣ dx (intégration par parties).",
        promptEn: "Compute ∫₀¹ x eˣ dx (integration by parts).",
        answer: "1",
        stepsFr: ["On pose u = x, v' = eˣ ; donc u' = 1, v = eˣ.", "∫₀¹ x eˣ dx = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1).", "Le résultat est 1."],
        stepsEn: ["Let u = x, v' = eˣ; so u' = 1, v = eˣ.", "∫₀¹ x eˣ dx = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1).", "The result is 1."],
      },
    ],
  },
  {
    code: "MATH.COMPLEXES", subject: "MATH", nameFr: "Nombres complexes", nameEn: "Complex numbers", weight: 2, examCodes: MATH_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 1,
        promptFr: "Quel est le module de z = 3 + 4i ?",
        promptEn: "What is the modulus of z = 3 + 4i?",
        choices: [
          { id: "a", label: "7", whyWrongFr: "Le module n'est pas la somme des parties : |z| = √(a² + b²).", whyWrongEn: "The modulus is not the sum of the parts: |z| = √(a² + b²)." },
          { id: "b", label: "25", whyWrongFr: "25 = a² + b² est |z|² ; il faut prendre la racine carrée.", whyWrongEn: "25 = a² + b² is |z|²; take the square root." },
          { id: "c", label: "5" },
          { id: "d", label: "√7", whyWrongFr: "On additionne les carrés (9 + 16), pas les parties.", whyWrongEn: "Add the squares (9 + 16), not the parts." },
        ],
        answer: "c",
        stepsFr: ["|a + ib| = √(a² + b²).", "|3 + 4i| = √(9 + 16) = √25.", "|z| = 5."],
        stepsEn: ["|a + ib| = √(a² + b²).", "|3 + 4i| = √(9 + 16) = √25.", "|z| = 5."],
      },
      {
        kind: "MCQ", difficulty: 1,
        promptFr: "Développe (1 + i)².",
        promptEn: "Expand (1 + i)².",
        choices: [
          { id: "a", label: "2i" },
          { id: "b", label: "2", whyWrongFr: "(1 + i)² ≠ 1² + i² : il manque le double produit 2i.", whyWrongEn: "(1 + i)² ≠ 1² + i²: the cross term 2i is missing." },
          { id: "c", label: "0", whyWrongFr: "1 + i² = 0 oublie le terme 2i.", whyWrongEn: "1 + i² = 0 forgets the 2i term." },
          { id: "d", label: "2 + 2i", whyWrongFr: "i² = −1, donc 1 + i² s'annule.", whyWrongEn: "i² = −1, so 1 + i² cancels out." },
        ],
        answer: "a",
        stepsFr: ["(1 + i)² = 1 + 2i + i².", "i² = −1.", "(1 + i)² = 1 + 2i − 1 = 2i."],
        stepsEn: ["(1 + i)² = 1 + 2i + i².", "i² = −1.", "(1 + i)² = 1 + 2i − 1 = 2i."],
      },
      {
        kind: "MCQ", difficulty: 3,
        promptFr: "Quel est un argument de z = 1 + i√3 ?",
        promptEn: "What is an argument of z = 1 + i√3?",
        choices: [
          { id: "a", label: "π/6", whyWrongFr: "cos(π/6) = √3/2 ≠ 1/2 : tu as inversé cosinus et sinus.", whyWrongEn: "cos(π/6) = √3/2 ≠ 1/2: cosine and sine were swapped." },
          { id: "b", label: "π/3" },
          { id: "c", label: "2π/3", whyWrongFr: "La partie réelle 1 est positive : l'argument est dans ]−π/2 ; π/2[.", whyWrongEn: "The real part 1 is positive: the argument lies in (−π/2, π/2)." },
          { id: "d", label: "π/4", whyWrongFr: "π/4 correspond à des parties réelle et imaginaire égales.", whyWrongEn: "π/4 means equal real and imaginary parts." },
        ],
        answer: "b",
        stepsFr: ["|z| = √(1 + 3) = 2.", "cos θ = 1/2 et sin θ = √3/2.", "θ = π/3 (modulo 2π)."],
        stepsEn: ["|z| = √(1 + 3) = 2.", "cos θ = 1/2 and sin θ = √3/2.", "θ = π/3 (mod 2π)."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "Donne la partie réelle de z = 1 / (1 − i).",
        promptEn: "Give the real part of z = 1 / (1 − i).",
        answer: "0.5",
        stepsFr: ["On multiplie par le conjugué : z = (1 + i) / ((1 − i)(1 + i)).", "(1 − i)(1 + i) = 1 + 1 = 2, donc z = 1/2 + i/2.", "La partie réelle est 1/2 = 0,5."],
        stepsEn: ["Multiply by the conjugate: z = (1 + i) / ((1 − i)(1 + i)).", "(1 − i)(1 + i) = 1 + 1 = 2, so z = 1/2 + i/2.", "The real part is 1/2 = 0.5."],
      },
    ],
  },
  {
    code: "MATH.PROBA", subject: "MATH", nameFr: "Probabilités", nameEn: "Probability", weight: 2, examCodes: MATH_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 2,
        promptFr: "On lance deux dés équilibrés. Quelle est la probabilité que la somme fasse 7 ?",
        promptEn: "Two fair dice are rolled. What is the probability that the sum is 7?",
        choices: [
          { id: "a", label: "7/36", whyWrongFr: "Il y a 6 couples favorables, pas 7 : (1,6) (2,5) (3,4) (4,3) (5,2) (6,1).", whyWrongEn: "There are 6 favourable pairs, not 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1)." },
          { id: "b", label: "1/12", whyWrongFr: "Les couples (1,6) et (6,1) sont différents : il faut compter l'ordre.", whyWrongEn: "(1,6) and (6,1) are different outcomes: order matters." },
          { id: "c", label: "1/36", whyWrongFr: "1/36 est la probabilité d'un seul couple précis.", whyWrongEn: "1/36 is the probability of one specific pair." },
          { id: "d", label: "1/6" },
        ],
        answer: "d",
        stepsFr: ["Univers : 6 × 6 = 36 couples équiprobables.", "Couples de somme 7 : (1,6) (2,5) (3,4) (4,3) (5,2) (6,1), soit 6.", "P = 6/36 = 1/6."],
        stepsEn: ["Sample space: 6 × 6 = 36 equally likely pairs.", "Pairs summing to 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1), i.e. 6.", "P = 6/36 = 1/6."],
      },
      {
        kind: "NUMERIC", difficulty: 3,
        promptFr: "X suit la loi binomiale B(4 ; 1/2). Calcule P(X = 2) (décimal accepté).",
        promptEn: "X follows the binomial distribution B(4, 1/2). Compute P(X = 2) (decimal accepted).",
        answer: "0.375",
        stepsFr: ["P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ.", "P(X = 2) = C(4, 2) × (1/2)² × (1/2)² = 6 × 1/16.", "P(X = 2) = 3/8 = 0,375."],
        stepsEn: ["P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ.", "P(X = 2) = C(4, 2) × (1/2)² × (1/2)² = 6 × 1/16.", "P(X = 2) = 3/8 = 0.375."],
      },
      {
        kind: "NUMERIC", difficulty: 3,
        promptFr: "Une urne contient 3 boules rouges et 2 blanches. On tire simultanément 2 boules. Probabilité d'avoir 2 rouges ?",
        promptEn: "An urn holds 3 red and 2 white balls. Two balls are drawn at once. Probability of getting 2 red?",
        answer: "0.3",
        stepsFr: ["Nombre de tirages : C(5, 2) = 10.", "Tirages de 2 rouges : C(3, 2) = 3.", "P = 3/10 = 0,3."],
        stepsEn: ["Number of draws: C(5, 2) = 10.", "Draws with 2 red: C(3, 2) = 3.", "P = 3/10 = 0.3."],
      },
      {
        kind: "NUMERIC", difficulty: 1,
        promptFr: "X est le résultat d'un dé équilibré à 6 faces. Calcule l'espérance E(X).",
        promptEn: "X is the result of a fair six-sided die. Compute the expected value E(X).",
        answer: "3.5",
        stepsFr: ["E(X) = Σ xᵢ P(X = xᵢ) avec P = 1/6 pour chaque face.", "E(X) = (1 + 2 + 3 + 4 + 5 + 6) / 6 = 21/6.", "E(X) = 3,5."],
        stepsEn: ["E(X) = Σ xᵢ P(X = xᵢ) with P = 1/6 for each face.", "E(X) = (1 + 2 + 3 + 4 + 5 + 6) / 6 = 21/6.", "E(X) = 3.5."],
      },
    ],
  },
  {
    code: "MATH.ARITH", subject: "MATH", nameFr: "Arithmétique", nameEn: "Number theory", weight: 2, examCodes: ARITH_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 1,
        promptFr: "Quel est le PGCD de 84 et 36 ?",
        promptEn: "What is the GCD of 84 and 36?",
        choices: [
          { id: "a", label: "6", whyWrongFr: "6 divise 84 et 36, mais 12 aussi : ce n'est pas le plus grand.", whyWrongEn: "6 divides 84 and 36, but so does 12: it is not the greatest." },
          { id: "b", label: "12" },
          { id: "c", label: "252", whyWrongFr: "252 est le PPCM, pas le PGCD.", whyWrongEn: "252 is the LCM, not the GCD." },
          { id: "d", label: "4", whyWrongFr: "4 est un diviseur commun, mais pas le plus grand.", whyWrongEn: "4 is a common divisor, but not the greatest." },
        ],
        answer: "b",
        stepsFr: ["Algorithme d'Euclide : 84 = 2 × 36 + 12.", "36 = 3 × 12 + 0.", "Le dernier reste non nul est 12 : PGCD(84, 36) = 12."],
        stepsEn: ["Euclid's algorithm: 84 = 2 × 36 + 12.", "36 = 3 × 12 + 0.", "The last non-zero remainder is 12: GCD(84, 36) = 12."],
      },
      {
        kind: "NUMERIC", difficulty: 3,
        promptFr: "Quel est le reste de la division euclidienne de 2¹⁰ par 7 ?",
        promptEn: "What is the remainder of 2¹⁰ divided by 7?",
        answer: "2",
        stepsFr: ["2³ = 8 ≡ 1 (mod 7).", "2¹⁰ = (2³)³ × 2 ≡ 1³ × 2 (mod 7).", "Le reste est 2."],
        stepsEn: ["2³ = 8 ≡ 1 (mod 7).", "2¹⁰ = (2³)³ × 2 ≡ 1³ × 2 (mod 7).", "The remainder is 2."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "Combien 72 a-t-il de diviseurs positifs ?",
        promptEn: "How many positive divisors does 72 have?",
        answer: "12",
        stepsFr: ["72 = 2³ × 3².", "Le nombre de diviseurs est (3 + 1)(2 + 1).", "72 a 12 diviseurs positifs."],
        stepsEn: ["72 = 2³ × 3².", "The number of divisors is (3 + 1)(2 + 1).", "72 has 12 positive divisors."],
      },
      {
        kind: "MCQ", difficulty: 3,
        promptFr: "Quel couple (x ; y) est solution de 5x + 3y = 1 ?",
        promptEn: "Which pair (x, y) solves 5x + 3y = 1?",
        choices: [
          { id: "a", label: "(1 ; 1)", whyWrongFr: "5 + 3 = 8 ≠ 1.", whyWrongEn: "5 + 3 = 8 ≠ 1." },
          { id: "b", label: "(3 ; −4)", whyWrongFr: "15 − 12 = 3 ≠ 1.", whyWrongEn: "15 − 12 = 3 ≠ 1." },
          { id: "c", label: "(−2 ; 3)", whyWrongFr: "−10 + 9 = −1 : attention au signe.", whyWrongEn: "−10 + 9 = −1: watch the sign." },
          { id: "d", label: "(2 ; −3)" },
        ],
        answer: "d",
        stepsFr: ["On teste chaque couple dans 5x + 3y.", "5 × 2 + 3 × (−3) = 10 − 9 = 1.", "(2 ; −3) est solution."],
        stepsEn: ["Test each pair in 5x + 3y.", "5 × 2 + 3 × (−3) = 10 − 9 = 1.", "(2, −3) is a solution."],
      },
    ],
  },
  {
    code: "PHY.MECANIQUE", subject: "PHY", nameFr: "Mécanique", nameEn: "Mechanics", weight: 2, examCodes: SCI_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 1,
        promptFr: "Un objet tombe en chute libre sans vitesse initiale (g = 10 m/s²). Quelle distance parcourt-il en 2 s ?",
        promptEn: "An object falls freely from rest (g = 10 m/s²). How far does it fall in 2 s?",
        choices: [
          { id: "a", label: "40 m", whyWrongFr: "Tu as oublié le facteur 1/2 : d = ½ g t².", whyWrongEn: "You forgot the 1/2 factor: d = ½ g t²." },
          { id: "b", label: "20 m" },
          { id: "c", label: "10 m", whyWrongFr: "d = ½ g t² et non ½ g t : le temps est au carré.", whyWrongEn: "d = ½ g t², not ½ g t: time is squared." },
          { id: "d", label: "5 m", whyWrongFr: "5 m est la distance après 1 s, pas 2 s.", whyWrongEn: "5 m is the distance after 1 s, not 2 s." },
        ],
        answer: "b",
        stepsFr: ["Mouvement uniformément accéléré, v₀ = 0 : d = ½ g t².", "d = ½ × 10 × 2² = ½ × 10 × 4.", "d = 20 m."],
        stepsEn: ["Uniformly accelerated motion, v₀ = 0: d = ½ g t².", "d = ½ × 10 × 2² = ½ × 10 × 4.", "d = 20 m."],
      },
      {
        kind: "NUMERIC", difficulty: 1,
        promptFr: "Un mobile part du repos avec une accélération constante a = 2 m/s². Quelle est sa vitesse (m/s) après 5 s ?",
        promptEn: "A body starts from rest with constant acceleration a = 2 m/s². What is its speed (m/s) after 5 s?",
        answer: "10",
        stepsFr: ["v = v₀ + a t.", "v = 0 + 2 × 5.", "v = 10 m/s."],
        stepsEn: ["v = v₀ + a t.", "v = 0 + 2 × 5.", "v = 10 m/s."],
      },
      {
        kind: "NUMERIC", difficulty: 1,
        promptFr: "Calcule l'énergie cinétique (en J) d'un solide de masse 2 kg se déplaçant à 3 m/s.",
        promptEn: "Compute the kinetic energy (in J) of a 2 kg body moving at 3 m/s.",
        answer: "9",
        stepsFr: ["Ec = ½ m v².", "Ec = ½ × 2 × 3² = 9.", "Ec = 9 J."],
        stepsEn: ["KE = ½ m v².", "KE = ½ × 2 × 3² = 9.", "KE = 9 J."],
      },
      {
        kind: "NUMERIC", difficulty: 3, tolerance: 0.02,
        promptFr: "Calcule la période (en s) d'un pendule simple de longueur 1 m (g = 9,8 m/s²). Arrondi au dixième accepté.",
        promptEn: "Compute the period (in s) of a simple pendulum of length 1 m (g = 9.8 m/s²). Rounded to 0.1 accepted.",
        answer: "2.007",
        stepsFr: ["Pour de petites oscillations : T = 2π √(L / g).", "T = 2π √(1 / 9,8) ≈ 2π × 0,319.", "T ≈ 2,0 s."],
        stepsEn: ["For small oscillations: T = 2π √(L / g).", "T = 2π √(1 / 9.8) ≈ 2π × 0.319.", "T ≈ 2.0 s."],
      },
    ],
  },
  {
    code: "PHY.ELECTRICITE", subject: "PHY", nameFr: "Électricité et circuits RC, LC", nameEn: "Electricity, RC and LC circuits", weight: 2, examCodes: SCI_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 1,
        promptFr: "Deux résistances de 6 Ω et 3 Ω sont montées en parallèle. Quelle est la résistance équivalente ?",
        promptEn: "Two resistors of 6 Ω and 3 Ω are connected in parallel. What is the equivalent resistance?",
        choices: [
          { id: "a", label: "9 Ω", whyWrongFr: "9 Ω est le résultat en série ; en parallèle on additionne les inverses.", whyWrongEn: "9 Ω is the series result; in parallel you add the reciprocals." },
          { id: "b", label: "4,5 Ω", labelEn: "4.5 Ω", whyWrongFr: "Ce n'est pas la moyenne : 1/R = 1/6 + 1/3.", whyWrongEn: "It is not the average: 1/R = 1/6 + 1/3." },
          { id: "c", label: "2 Ω" },
          { id: "d", label: "18 Ω", whyWrongFr: "18 = 6 × 3 est le numérateur de R = R₁R₂ / (R₁ + R₂) ; il faut diviser par 9.", whyWrongEn: "18 = 6 × 3 is the numerator of R = R₁R₂ / (R₁ + R₂); divide by 9." },
        ],
        answer: "c",
        stepsFr: ["En parallèle : 1/R = 1/R₁ + 1/R₂.", "1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2.", "R = 2 Ω."],
        stepsEn: ["In parallel: 1/R = 1/R₁ + 1/R₂.", "1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2.", "R = 2 Ω."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "Un circuit RC a R = 1 kΩ et C = 100 µF. Quelle est sa constante de temps τ (en s) ?",
        promptEn: "An RC circuit has R = 1 kΩ and C = 100 µF. What is its time constant τ (in s)?",
        answer: "0.1",
        stepsFr: ["τ = R C.", "τ = 1 000 × 100 × 10⁻⁶.", "τ = 0,1 s."],
        stepsEn: ["τ = R C.", "τ = 1,000 × 100 × 10⁻⁶.", "τ = 0.1 s."],
      },
      {
        kind: "NUMERIC", difficulty: 4, tolerance: 0.01,
        promptFr: "Un circuit LC a L = 0,1 H et C = 10 µF. Calcule sa fréquence propre (en Hz), arrondie à l'unité.",
        promptEn: "An LC circuit has L = 0.1 H and C = 10 µF. Compute its natural frequency (in Hz), rounded to the unit.",
        answer: "159.15",
        stepsFr: ["f₀ = 1 / (2π √(L C)).", "L C = 0,1 × 10 × 10⁻⁶ = 10⁻⁶, donc √(L C) = 10⁻³.", "f₀ = 1 / (2π × 10⁻³) ≈ 159 Hz."],
        stepsEn: ["f₀ = 1 / (2π √(L C)).", "L C = 0.1 × 10 × 10⁻⁶ = 10⁻⁶, so √(L C) = 10⁻³.", "f₀ = 1 / (2π × 10⁻³) ≈ 159 Hz."],
      },
      {
        kind: "NUMERIC", difficulty: 1,
        promptFr: "Un résistor de 6 Ω est soumis à une tension de 12 V. Quelle puissance (en W) dissipe-t-il ?",
        promptEn: "A 6 Ω resistor has 12 V across it. What power (in W) does it dissipate?",
        answer: "24",
        stepsFr: ["P = U² / R.", "P = 12² / 6 = 144 / 6.", "P = 24 W."],
        stepsEn: ["P = U² / R.", "P = 12² / 6 = 144 / 6.", "P = 24 W."],
      },
    ],
  },
  {
    code: "CHI.ACIDE_BASE", subject: "CHI", nameFr: "Acides, bases et pH", nameEn: "Acids, bases and pH", weight: 1, examCodes: SCI_EXAMS,
    exercises: [
      {
        kind: "MCQ", isDiagnostic: true, difficulty: 1,
        promptFr: "Quel est le pH d'une solution d'acide chlorhydrique à 0,01 mol/L ?",
        promptEn: "What is the pH of a 0.01 mol/L hydrochloric acid solution?",
        choices: [
          { id: "a", label: "2" },
          { id: "b", label: "12", whyWrongFr: "Une solution acide a un pH inférieur à 7.", whyWrongEn: "An acidic solution has a pH below 7." },
          { id: "c", label: "1", whyWrongFr: "−log(0,01) = 2 : 0,01 = 10⁻², pas 10⁻¹.", whyWrongEn: "−log(0.01) = 2: 0.01 = 10⁻², not 10⁻¹." },
          { id: "d", label: "0,01", labelEn: "0.01", whyWrongFr: "0,01 est la concentration ; le pH est −log de la concentration.", whyWrongEn: "0.01 is the concentration; pH is −log of the concentration." },
        ],
        answer: "a",
        stepsFr: ["HCl est un acide fort : [H₃O⁺] = c = 10⁻² mol/L.", "pH = −log[H₃O⁺] = −log(10⁻²).", "pH = 2."],
        stepsEn: ["HCl is a strong acid: [H₃O⁺] = c = 10⁻² mol/L.", "pH = −log[H₃O⁺] = −log(10⁻²).", "pH = 2."],
      },
      {
        kind: "NUMERIC", difficulty: 2,
        promptFr: "Quel est le pH à 25 °C d'une solution de soude (NaOH) à 10⁻³ mol/L ?",
        promptEn: "What is the pH at 25 °C of a 10⁻³ mol/L sodium hydroxide (NaOH) solution?",
        answer: "11",
        stepsFr: ["NaOH est une base forte : [OH⁻] = 10⁻³ mol/L.", "[H₃O⁺] = Ke / [OH⁻] = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹ mol/L.", "pH = 11."],
        stepsEn: ["NaOH is a strong base: [OH⁻] = 10⁻³ mol/L.", "[H₃O⁺] = Kw / [OH⁻] = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹ mol/L.", "pH = 11."],
      },
      {
        kind: "NUMERIC", difficulty: 1,
        promptFr: "Une solution a un pH de 4. Quelle est sa concentration en ions H₃O⁺ (en mol/L) ?",
        promptEn: "A solution has pH 4. What is its H₃O⁺ concentration (in mol/L)?",
        answer: "0.0001",
        stepsFr: ["[H₃O⁺] = 10^(−pH).", "[H₃O⁺] = 10⁻⁴.", "[H₃O⁺] = 0,0001 mol/L."],
        stepsEn: ["[H₃O⁺] = 10^(−pH).", "[H₃O⁺] = 10⁻⁴.", "[H₃O⁺] = 0.0001 mol/L."],
      },
      {
        kind: "MCQ", difficulty: 2,
        promptFr: "Au point d'équivalence du dosage d'un acide fort par une base forte à 25 °C, le pH vaut :",
        promptEn: "At the equivalence point of a strong acid titrated by a strong base at 25 °C, the pH is:",
        choices: [
          { id: "a", label: "inférieur à 7", labelEn: "below 7", whyWrongFr: "pH < 7 à l'équivalence correspond à une base faible dosée par un acide fort. Ici les deux sont forts.", whyWrongEn: "pH < 7 at equivalence happens with a weak base titrated by a strong acid. Here both are strong." },
          { id: "b", label: "7" },
          { id: "c", label: "supérieur à 7", labelEn: "above 7", whyWrongFr: "pH > 7 à l'équivalence correspond à un acide faible dosé par une base forte.", whyWrongEn: "pH > 7 at equivalence happens with a weak acid titrated by a strong base." },
          { id: "d", label: "14", whyWrongFr: "14 serait une base très concentrée, pas une solution neutre.", whyWrongEn: "14 would be a very concentrated base, not a neutral solution." },
        ],
        answer: "b",
        stepsFr: ["À l'équivalence, l'acide et la base ont réagi en proportions stœchiométriques.", "Il reste de l'eau et des ions spectateurs (Na⁺, Cl⁻), sans effet acide ou basique.", "La solution est neutre : pH = 7 à 25 °C."],
        stepsEn: ["At equivalence, acid and base have reacted in stoichiometric proportions.", "Only water and spectator ions (Na⁺, Cl⁻) remain, with no acid or base effect.", "The solution is neutral: pH = 7 at 25 °C."],
      },
    ],
  },
];

// Figure : la droite y = 2x et le triangle sous la droite entre x = 0 et x = 3 (SVG sans script ni lien externe).
const TRIANGLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 200" font-family="sans-serif" font-size="12">
<rect width="220" height="200" fill="#fff"/>
<polygon points="30,170 150,170 150,50" fill="#a7f3d0" stroke="#047857" stroke-width="2"/>
<line x1="20" y1="170" x2="205" y2="170" stroke="#334155" stroke-width="1.5"/>
<line x1="30" y1="185" x2="30" y2="15" stroke="#334155" stroke-width="1.5"/>
<line x1="30" y1="170" x2="175" y2="25" stroke="#047857" stroke-width="2" stroke-dasharray="5 3"/>
<text x="178" y="24" fill="#047857">y = 2x</text>
<text x="146" y="186">3</text><text x="200" y="186">x</text><text x="36" y="20">y</text>
<text x="10" y="54">6</text><line x1="26" y1="50" x2="150" y2="50" stroke="#94a3b8" stroke-dasharray="2 3"/>
<text x="20" y="186">0</text>
</svg>`;

// Exercices de démonstration des nouveaux types, rangés dans des notions existantes.
// Identifiants stables : ils suivent les 4 exercices de base de la notion (index 4, 5…).
const DEMO_EXERCISES: Record<string, ExerciseSeed[]> = {
  "MATH.SUITES": [{
    kind: "TRUE_FALSE", difficulty: 2,
    promptFr: "Vrai ou faux : toute suite croissante et majorée est convergente.",
    promptEn: "True or false: every increasing sequence that is bounded above converges.",
    answer: "true",
    stepsFr: ["C'est le théorème de la limite monotone.", "Une suite croissante et majorée converge vers sa borne supérieure : c'est donc vrai."],
    stepsEn: ["This is the monotone convergence theorem.", "An increasing sequence bounded above converges to its supremum, so the statement is true."],
  }],
  "MATH.COMPLEXES": [{
    kind: "MULTI", difficulty: 2, points: 2,
    promptFr: "Soit z = 1 + i. Coche toutes les propositions vraies.",
    promptEn: "Let z = 1 + i. Tick every true statement.",
    choices: [
      { id: "a", label: "|z| = √2" },
      { id: "b", label: "arg z = π/4" },
      { id: "c", label: "z² = 2" },
      { id: "d", label: "z̄ = 1 − i" },
    ],
    answer: "a,b,d",
    stepsFr: ["|z| = √(1² + 1²) = √2.", "z = √2 (cos π/4 + i sin π/4), donc arg z = π/4.", "z² = 1 + 2i + i² = 2i, et non 2.", "Le conjugué change le signe de la partie imaginaire : z̄ = 1 − i."],
    stepsEn: ["|z| = √(1² + 1²) = √2.", "z = √2 (cos π/4 + i sin π/4), so arg z = π/4.", "z² = 1 + 2i + i² = 2i, not 2.", "The conjugate flips the sign of the imaginary part: z̄ = 1 − i."],
  }],
  "MATH.DERIVATION": [{
    kind: "CLOZE", difficulty: 2, points: 2,
    promptFr: "Soit f(x) = x³. Sa dérivée est f'(x) = [1]. Au point d'abscisse 2, la tangente à la courbe a pour coefficient directeur [2].",
    promptEn: "Let f(x) = x³. Its derivative is f'(x) = [1]. At x = 2, the tangent to the curve has slope [2].",
    data: { blanks: [{ accept: ["3x²", "3x^2", "3x2", "3*x^2", "3 x²"] }, { accept: ["12"], numeric: true }] },
    answer: "",
    stepsFr: ["(xⁿ)' = n·xⁿ⁻¹, donc f'(x) = 3x².", "Le coefficient directeur de la tangente en 2 est f'(2) = 3 × 4 = 12."],
    stepsEn: ["(xⁿ)' = n·xⁿ⁻¹, so f'(x) = 3x².", "The slope of the tangent at 2 is f'(2) = 3 × 4 = 12."],
  }],
  "MATH.INTEGRALES": [{
    kind: "NUMERIC", difficulty: 1,
    promptFr: "La figure montre la droite y = 2x. Calcule l'aire du triangle colorié, c'est-à-dire ∫₀³ 2x dx.",
    promptEn: "The figure shows the line y = 2x. Compute the area of the shaded triangle, that is ∫₀³ 2x dx.",
    figure: { svg: TRIANGLE_SVG, altFr: "Repère avec la droite y = 2x ; le triangle sous la droite entre x = 0 et x = 3 est colorié, sa hauteur vaut 6.", altEn: "Axes with the line y = 2x; the triangle under the line between x = 0 and x = 3 is shaded, its height is 6." },
    answer: "9",
    stepsFr: ["Le triangle a pour base 3 et pour hauteur 2 × 3 = 6.", "Aire = base × hauteur / 2 = 3 × 6 / 2 = 9.", "Vérification : ∫₀³ 2x dx = [x²]₀³ = 9."],
    stepsEn: ["The triangle has base 3 and height 2 × 3 = 6.", "Area = base × height / 2 = 3 × 6 / 2 = 9.", "Check: ∫₀³ 2x dx = [x²]₀³ = 9."],
  }],
  "PHY.ELECTRICITE": [{
    kind: "MATCH", difficulty: 1, points: 2,
    promptFr: "Associe chaque grandeur à son unité.",
    promptEn: "Match each quantity with its unit.",
    data: {
      left: [
        { id: "U", label: "Tension", labelEn: "Voltage" },
        { id: "I", label: "Intensité", labelEn: "Current" },
        { id: "R", label: "Résistance", labelEn: "Resistance" },
        { id: "C", label: "Capacité d'un condensateur", labelEn: "Capacitance" },
      ],
      right: [
        { id: "F", label: "farad (F)" },
        { id: "V", label: "volt (V)" },
        { id: "O", label: "ohm (Ω)" },
        { id: "A", label: "ampère (A)", labelEn: "ampere (A)" },
      ],
    },
    answer: JSON.stringify({ U: "V", I: "A", R: "O", C: "F" }),
    stepsFr: ["Tension : volt (V).", "Intensité : ampère (A).", "Résistance : ohm (Ω).", "Capacité : farad (F)."],
    stepsEn: ["Voltage: volt (V).", "Current: ampere (A).", "Resistance: ohm (Ω).", "Capacitance: farad (F)."],
  }],
  "CHI.ACIDE_BASE": [{
    kind: "ORDER", difficulty: 2, points: 2,
    promptFr: "Range ces solutions (25 °C) de la plus acide à la plus basique.",
    promptEn: "Order these solutions (25 °C) from most acidic to most basic.",
    data: {
      items: [
        { id: "eau", label: "Eau pure", labelEn: "Pure water" },
        { id: "naoh", label: "Soude NaOH à 0,1 mol/L", labelEn: "NaOH at 0.1 mol/L" },
        { id: "hcl", label: "Acide chlorhydrique à 0,1 mol/L", labelEn: "Hydrochloric acid at 0.1 mol/L" },
        { id: "vin", label: "Vinaigre", labelEn: "Vinegar" },
      ],
    },
    answer: "hcl,vin,eau,naoh",
    stepsFr: ["HCl à 0,1 mol/L : acide fort, pH = 1.", "Vinaigre : acide faible, pH ≈ 3.", "Eau pure : neutre, pH = 7.", "NaOH à 0,1 mol/L : base forte, pH = 13."],
    stepsEn: ["HCl at 0.1 mol/L: strong acid, pH = 1.", "Vinegar: weak acid, pH ≈ 3.", "Pure water: neutral, pH = 7.", "NaOH at 0.1 mol/L: strong base, pH = 13."],
  }],
  "PHY.MECANIQUE": [{
    kind: "ESSAY", difficulty: 3, points: 4,
    promptFr: "Rédaction (8 à 10 lignes) : explique pourquoi un satellite en orbite circulaire autour de la Terre ne tombe pas sur elle, alors qu'il est soumis à son attraction.",
    promptEn: "Short essay (8 to 10 lines): explain why a satellite in circular orbit around the Earth does not fall onto it, although the Earth attracts it.",
    data: {
      rubric: [
        { id: "force", fr: "Je nomme la force de gravitation, dirigée vers le centre de la Terre.", en: "I name the gravitational force, pointing to the Earth's centre.", points: 1 },
        { id: "vitesse", fr: "J'explique que le satellite a une vitesse perpendiculaire à cette force.", en: "I explain that the satellite's velocity is perpendicular to that force.", points: 1 },
        { id: "chute", fr: "J'explique qu'il « tombe » en permanence mais que la Terre se dérobe sous lui (mouvement circulaire uniforme).", en: "I explain that it keeps 'falling' while the Earth curves away beneath it (uniform circular motion).", points: 1 },
        { id: "redac", fr: "Mon texte est organisé, sans faute grave, avec une conclusion.", en: "My text is organised, free of major errors, with a conclusion.", points: 1 },
      ],
    },
    answer: "",
    stepsFr: [
      "Le satellite n'est soumis qu'à la force de gravitation de la Terre, dirigée vers le centre de la Terre.",
      "Sa vitesse est perpendiculaire à cette force : la force ne le ralentit pas, elle courbe sa trajectoire.",
      "Le satellite « tombe » donc en permanence vers la Terre, mais il avance assez vite pour que la surface se dérobe sous lui au même rythme.",
      "Il décrit ainsi un mouvement circulaire uniforme, avec v = √(GM/r) : la gravitation joue le rôle de force centripète.",
    ],
    stepsEn: [
      "The satellite is only subject to the Earth's gravitational force, pointing to the Earth's centre.",
      "Its velocity is perpendicular to that force: the force does not slow it down, it bends its path.",
      "So the satellite keeps 'falling' toward the Earth, but moves fast enough for the surface to curve away beneath it at the same rate.",
      "It therefore follows a uniform circular motion with v = √(GM/r): gravity acts as the centripetal force.",
    ],
  }],
};

// Sujets type examen et épreuves de séquence (paper-kit.mts), à part de la banque d'exercices par notion.
export const PAPERS: PaperSeed[] = [
  ...PAPERS_SEQ_LIT_5,
  ...PAPERS_SEQ_LIT_4,
  ...PAPERS_SEQ_LIT_3,
  ...PAPERS_SEQ_LIT_2,
  ...PAPERS_SEQ_LIT,
  ...PAPERS_SEQ_SCI_3,
  ...PAPERS_SEQ_SCI_2,
  ...PAPERS_SEQ_SCI,
  ...PAPERS_CONCOURS_2,
  ...PAPERS_CONCOURS,
  ...PAPERS_SEQ,
  ...PAPERS_SEQ_2,
  ...PAPERS_BEPC,
  ...PAPERS_BEPC_2,
  ...PAPERS_SCI_2,
  ...PAPERS_SCI,
  ...PAPERS_GCE_2,
  ...PAPERS_GCE,
  ...PAPERS_CEP,
  ...PAPERS_CEP_SEQ,
  ...PAPERS_BTS,
  ...PAPERS_BAC_SCI,
  ...PAPERS_BEPC_PROBA_SCI,
  ...PAPERS_GCE_EXTRA,
  ...PAPERS_SEQ_EXTRA,
  ...PAPERS_FR_LETTRES,
].map(currentFormat); // intitulés au format APC actuel (paper-format.mts)

export const TOPICS: TopicSeed[] = [
  ...BASE_TOPICS.map((t) => ({ ...t, exercises: [...t.exercises, ...(DEMO_EXERCISES[t.code] ?? [])] })),
  ...COLLEGE_TOPICS,
  ...LYCEE_TOPICS,
  ...CONCOURS_SCI_TOPICS,
  ...GCE_A_SCI_TOPICS,
  ...FR_LETTRES_TOPICS,
  ...FR_SH_TOPICS,
  ...FR_SCIENCES_TOPICS,
  ...FR_MATHS_TOPICS,
  ...GCE_O_SCI_TOPICS,
  ...CONCOURS_GEN_TOPICS,
  ...GCE_A_ARTS_TOPICS,
  ...TECH_TOPICS,
  ...TVEE_TOPICS,
  ...GCE_O_ARTS_TOPICS,
  ...GCE_O_ARTS_2_TOPICS,
  ...FR_COMPLEMENTS_TOPICS,
  ...COMPLEMENTS_2_TOPICS,
  ...PROG_GCE_TOPICS,
  ...PROG_FR_TOPICS,
  ...CEP_TOPICS,
  ...CONCADM_TOPICS,
  ...BTS_TOPICS,
  ...LV2_TOPICS,
];

// Épreuve de démonstration multi-types : un exercice de chaque type, plus deux classiques.
export const DEMO_MOCK_EXERCISES: [topic: string, index: number][] = [
  ["MATH.SUITES", 4], ["MATH.COMPLEXES", 4], ["MATH.DERIVATION", 4], ["MATH.INTEGRALES", 4],
  ["PHY.ELECTRICITE", 4], ["CHI.ACIDE_BASE", 4], ["PHY.MECANIQUE", 4], ["MATH.SUITES", 1], ["MATH.PROBA", 3],
];

// Formules (offres) : stockées en base, modifiables par l'admin.
export const PLANS = [
  { code: "FREE", nameFr: "Découverte", nameEn: "Discovery", priceXaf: 0, dailyExerciseCap: 3, monthlyMockCap: 1, offlineEnabled: false, parentDashboard: false, sortOrder: 0 },
  { code: "ESSENTIEL", nameFr: "Essentiel", nameEn: "Essential", priceXaf: 3000, dailyExerciseCap: 15, monthlyMockCap: 4, offlineEnabled: true, parentDashboard: false, recommended: true, sortOrder: 1 },
  { code: "PREMIUM", nameFr: "Premium", nameEn: "Premium", priceXaf: 8000, dailyExerciseCap: null, monthlyMockCap: null, offlineEnabled: true, parentDashboard: true, sortOrder: 2 },
];
