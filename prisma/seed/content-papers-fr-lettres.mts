// Sujets type examen (kind PAPER) pour les matières littéraires et humaines du sous-système francophone :
// français, littérature, philosophie, histoire, géographie, ECM, anglais, aux examens BEPC, Probatoire A et BAC A.
// Objectif : au moins trois sujets d'entraînement par couple matière × examen (en complément des sujets existants).
// Contenus 100 % originaux, bilingues (fr + en), contexte camerounais ; aucun énoncé d'annale réelle n'est recopié.
// Chaque block.topic est une notion dont les examCodes contiennent l'examen du sujet (content-fr-lettres.mts, content-fr-sh.mts) :
// pas de maîtrise orpheline. Partie A = ressources (QCM, numérique, vrai/faux) ; partie B = compétences (rédaction à grille).
import { paper, type PaperSeed } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";
import { mockMinutes } from "./mock-format.mts";

// Grille de rédaction : compréhension du sujet, arguments et exemples, langue et organisation.
const grille = (a: number, b: number, c: number): [string, string, string, number][] => [
  ["fond", "Compréhension du sujet et problématique", "Grasp of the topic and problem statement", a],
  ["args", "Arguments, exemples et illustrations pertinents", "Relevant arguments, examples and illustrations", b],
  ["forme", "Organisation, langue et présentation", "Organisation, language and presentation", c],
];

export const PAPERS_FR_LETTRES: PaperSeed[] = [
  // ════════════════════════════════════ BEPC ════════════════════════════════════
  // ───────────────────────────── BEPC – Français, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bepc-fr-3",
    exam: "BEPC",
    subject: "FR",
    kind: "PAPER",
    titleFr: "BEPC – Français, sujet type n° 3",
    titleEn: "BEPC – French, model paper no. 3",
    durationMin: mockMinutes("BEPC", "FR", 4, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (12 points)",
        titleEn: "Part A – Assessment of resources (12 marks)",
        blocks: [
          {
            topic: "FL.FR.PHRASE",
            titleFr: "Exercice 1 – Grammaire et discours rapporté (8 points)",
            titleEn: "Exercise 1 – Grammar and reported speech (8 marks)",
            stemFr: "On étudie la langue dans les phrases suivantes, inspirées de la vie d'un collège de Bafoussam.",
            stemEn: "We study the language in the following sentences, drawn from life at a secondary school in Bafoussam.",
            questions: [
              mcq({ d: 1, points: 2, fr: "« Le directeur a dit que la rentrée aurait lieu lundi. » Cette phrase est au :", en: "'The headmaster said that the term would start on Monday.' This sentence uses:", c: [{ fr: "discours indirect", en: "indirect (reported) speech" }, { fr: "discours direct", en: "direct speech" }, { fr: "discours indirect libre", en: "free indirect speech" }, { fr: "récit au présent", en: "narration in the present" }], ok: 0, sFr: ["Il n'y a ni guillemets ni tiret ; les paroles sont rapportées par « que ».", "C'est donc le discours indirect."], sEn: ["There are no quotation marks or dash; the words are reported with 'that'.", "It is therefore indirect speech."] }),
              mcq({ d: 2, points: 2, fr: "Dans « Les élèves qui révisent réussissent », la proposition « qui révisent » est :", en: "In 'The pupils who revise succeed', the clause 'who revise' is:", c: [{ fr: "une subordonnée relative", en: "a relative clause" }, { fr: "une subordonnée complétive", en: "a noun clause" }, { fr: "une proposition indépendante", en: "an independent clause" }, { fr: "une subordonnée circonstancielle", en: "an adverbial clause" }], ok: 0, sFr: ["« qui » est un pronom relatif qui reprend « les élèves ».", "La proposition complète le nom : c'est une relative."], sEn: ["'who' is a relative pronoun standing for 'the pupils'.", "The clause completes the noun: it is a relative clause."] }),
              tf({ d: 1, points: 2, fr: "Vrai ou faux : « bien qu'il pleuve » introduit une idée de concession.", en: "True or false: 'although it is raining' introduces an idea of concession.", ok: true, sFr: ["« bien que » marque la concession (une opposition attendue).", "L'affirmation est vraie."], sEn: ["'although' marks concession (an expected opposition).", "The statement is true."] }),
              mcq({ d: 2, points: 2, fr: "Quelle phrase est une phrase complexe par subordination ?", en: "Which sentence is a complex sentence through subordination?", c: [{ fr: "Je pars parce que la pluie tombe.", en: "I am leaving because the rain is falling." }, { fr: "Je pars et la pluie tombe.", en: "I am leaving and the rain is falling." }, { fr: "La pluie tombe.", en: "The rain is falling." }, { fr: "Pars vite !", en: "Leave quickly!" }], ok: 0, sFr: ["« parce que » introduit une subordonnée de cause.", "La phrase est complexe par subordination."], sEn: ["'because' introduces a subordinate clause of cause.", "The sentence is complex through subordination."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (8 points)",
        titleEn: "Part B – Assessment of skills (8 marks)",
        blocks: [
          {
            topic: "FL.FR.EXPRESSION",
            titleFr: "Production écrite – Lettre argumentée (8 points)",
            titleEn: "Writing task – Argumentative letter (8 marks)",
            stemFr: "Dans ton collège, certains élèves jettent les ordures dans la cour. En vingt lignes environ, rédige une lettre au chef d'établissement pour proposer une solution.",
            stemEn: "In your school, some pupils throw rubbish in the yard. In about twenty lines, write a letter to the head teacher proposing a solution.",
            questions: [
              essay({ d: 2, fr: "Rédige la lettre : formule d'appel, exposé du problème, deux arguments, une proposition concrète, formule de politesse.", en: "Write the letter: greeting, statement of the problem, two arguments, one concrete proposal, closing formula.", rubric: grille(3, 3, 2), sFr: ["Respecter la forme de la lettre (en-tête, appel, corps, signature).", "Deux arguments clairs et une proposition réaliste (bacs à ordures, roulement de nettoyage)."], sEn: ["Respect the letter format (heading, greeting, body, signature).", "Two clear arguments and a realistic proposal (waste bins, a cleaning rota)."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BEPC – Anglais, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bepc-ang-3",
    exam: "BEPC",
    subject: "ANG",
    kind: "PAPER",
    titleFr: "BEPC – Anglais, sujet type n° 3",
    titleEn: "BEPC – English, model paper no. 3",
    durationMin: mockMinutes("BEPC", "ANG", 4, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (12 points)",
        titleEn: "Part A – Assessment of resources (12 marks)",
        blocks: [
          {
            topic: "FL.ANG.TENSES",
            titleFr: "Exercice 1 – Temps et formes verbales (8 points)",
            titleEn: "Exercise 1 – Tenses and verb forms (8 marks)",
            stemFr: "Choisis la forme verbale correcte.",
            stemEn: "Choose the correct verb form.",
            questions: [
              mcq({ d: 1, points: 2, fr: "« My father ___ to Yaoundé every Monday. »", en: "'My father ___ to Yaoundé every Monday.'", c: [{ fr: "goes", en: "goes" }, { fr: "go", en: "go" }, { fr: "is going", en: "is going" }, { fr: "gone", en: "gone" }], ok: 0, sFr: ["« every Monday » marque une habitude : présent simple.", "À la 3e personne du singulier, on ajoute -s : « goes »."], sEn: ["'every Monday' marks a habit: present simple.", "In the third person singular we add -s: 'goes'."] }),
              mcq({ d: 2, points: 2, fr: "« Yesterday we ___ a football match at school. »", en: "'Yesterday we ___ a football match at school.'", c: [{ fr: "watched", en: "watched" }, { fr: "watch", en: "watch" }, { fr: "have watched", en: "have watched" }, { fr: "watching", en: "watching" }], ok: 0, sFr: ["« Yesterday » renvoie à un moment passé daté : prétérit simple.", "Le verbe régulier prend -ed : « watched »."], sEn: ["'Yesterday' points to a dated past moment: simple past.", "The regular verb takes -ed: 'watched'."] }),
              mcq({ d: 2, points: 2, fr: "« She ___ already finished her homework. »", en: "'She ___ already finished her homework.'", c: [{ fr: "has", en: "has" }, { fr: "have", en: "have" }, { fr: "is", en: "is" }, { fr: "was", en: "was" }], ok: 0, sFr: ["« already » + participe passé : present perfect.", "À la 3e personne : « has finished »."], sEn: ["'already' + past participle: present perfect.", "Third person: 'has finished'."] }),
              tf({ d: 1, points: 2, fr: "True or false: 'They will travel tomorrow' refers to the future.", en: "True or false: 'They will travel tomorrow' refers to the future.", ok: true, sFr: ["« will + base verbale » et « tomorrow » marquent le futur.", "L'affirmation est vraie."], sEn: ["'will + base form' and 'tomorrow' mark the future.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (8 points)",
        titleEn: "Part B – Assessment of skills (8 marks)",
        blocks: [
          {
            topic: "FL.ANG.COMPOSITION",
            titleFr: "Composition – Guided writing (8 points)",
            titleEn: "Composition – Guided writing (8 marks)",
            stemFr: "Write a short message (about 15 lines) to an English-speaking pen-friend in Buea, describing your typical school day.",
            stemEn: "Write a short message (about 15 lines) to an English-speaking pen-friend in Buea, describing your typical school day.",
            questions: [
              essay({ d: 2, fr: "Rédige le message en anglais : salutation, emploi du présent simple, au moins trois activités de la journée, formule de clôture.", en: "Write the message in English: greeting, use of the present simple, at least three activities of the day, closing formula.", rubric: grille(2, 4, 2), sFr: ["Emploi correct du présent simple pour les habitudes.", "Au moins trois activités reliées par des connecteurs (first, then, after that)."], sEn: ["Correct use of the present simple for habits.", "At least three activities linked by connectors (first, then, after that)."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BEPC – Histoire, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bepc-hist-1",
    exam: "BEPC",
    subject: "HIST",
    kind: "PAPER",
    titleFr: "BEPC – Histoire, sujet type n° 1",
    titleEn: "BEPC – History, model paper no. 1",
    durationMin: mockMinutes("BEPC", "HIST", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.TRAITE",
            titleFr: "Exercice 1 – La traite négrière (9 points)",
            titleEn: "Exercise 1 – The slave trade (9 marks)",
            stemFr: "On s'intéresse au commerce triangulaire et à l'abolition de l'esclavage.",
            stemEn: "We look at the triangular trade and the abolition of slavery.",
            questions: [
              mcq({ d: 1, points: 3, fr: "Le commerce triangulaire reliait trois continents. Lesquels ?", en: "The triangular trade linked three continents. Which ones?", c: [{ fr: "Europe, Afrique, Amérique", en: "Europe, Africa, America" }, { fr: "Europe, Asie, Océanie", en: "Europe, Asia, Oceania" }, { fr: "Afrique, Asie, Amérique", en: "Africa, Asia, America" }, { fr: "Europe, Afrique, Asie", en: "Europe, Africa, Asia" }], ok: 0, sFr: ["Les navires reliaient l'Europe, l'Afrique et l'Amérique.", "Marchandises vers l'Afrique, captifs vers l'Amérique, produits vers l'Europe."], sEn: ["Ships linked Europe, Africa and America.", "Goods to Africa, captives to America, products back to Europe."] }),
              num({ d: 2, points: 3, fr: "En quelle année la France abolit-elle définitivement l'esclavage dans ses colonies ?", en: "In which year did France abolish slavery for good in its colonies?", ans: 1848, sFr: ["Une première abolition de 1794 est annulée en 1802.", "L'abolition définitive date de 1848."], sEn: ["A first abolition in 1794 was reversed in 1802.", "The definitive abolition dates from 1848."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : la traite a provoqué une forte baisse de population dans certaines régions d'Afrique.", en: "True or false: the slave trade caused a sharp fall in population in parts of Africa.", ok: true, sFr: ["Des millions de personnes ont été déportées.", "Certaines régions se sont dépeuplées : l'affirmation est vraie."], sEn: ["Millions of people were deported.", "Some regions were depopulated: the statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.NATIONALISME",
            titleFr: "Situation – Expliquer la réunification (9 points)",
            titleEn: "Situation – Explaining reunification (9 marks)",
            stemFr: "Un camarade pense que le Cameroun est devenu indépendant et réunifié le même jour. En t'appuyant sur tes connaissances, rétablis la vérité.",
            stemEn: "A classmate thinks Cameroon became independent and reunified on the same day. Using your knowledge, set the record straight.",
            questions: [
              essay({ d: 2, fr: "Rédige un court texte : distingue l'indépendance (1960) et la réunification (1961), et explique le rôle du vote au Cameroun britannique.", en: "Write a short text: distinguish independence (1960) from reunification (1961), and explain the role of the vote in British Cameroon.", rubric: grille(3, 4, 2), sFr: ["Le Cameroun français devient indépendant le 1er janvier 1960.", "Le plébiscite de février 1961 conduit le Southern Cameroons à rejoindre la République ; la réunification date d'octobre 1961."], sEn: ["French Cameroon became independent on 1 January 1960.", "The February 1961 plebiscite led Southern Cameroons to join the Republic; reunification dates from October 1961."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bepc-hist-2",
    exam: "BEPC",
    subject: "HIST",
    kind: "PAPER",
    titleFr: "BEPC – Histoire, sujet type n° 2",
    titleEn: "BEPC – History, model paper no. 2",
    durationMin: mockMinutes("BEPC", "HIST", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.IMPERIALISME",
            titleFr: "Exercice 1 – Le partage de l'Afrique (9 points)",
            titleEn: "Exercise 1 – The partition of Africa (9 marks)",
            stemFr: "On étudie la conquête coloniale de l'Afrique à la fin du XIXe siècle.",
            stemEn: "We study the colonial conquest of Africa at the end of the 19th century.",
            questions: [
              num({ d: 2, points: 3, fr: "La conférence qui organise le partage de l'Afrique se tient à Berlin. En quelle année s'achève-t-elle ?", en: "The conference that organised the partition of Africa met in Berlin. In which year did it end?", ans: 1885, sFr: ["La conférence de Berlin se tient de novembre 1884 à février 1885.", "Elle s'achève en 1885."], sEn: ["The Berlin Conference ran from November 1884 to February 1885.", "It ended in 1885."] }),
              mcq({ d: 1, points: 3, fr: "Quelle motivation économique poussait les puissances européennes à coloniser ?", en: "Which economic motive drove the European powers to colonise?", c: [{ fr: "Trouver des matières premières et des débouchés", en: "To find raw materials and markets" }, { fr: "Réduire leur propre population", en: "To reduce their own population" }, { fr: "Abandonner le commerce maritime", en: "To give up sea trade" }, { fr: "Supprimer leurs industries", en: "To shut down their industries" }], ok: 0, sFr: ["L'industrialisation exigeait des matières premières et des marchés.", "Les colonies offraient les deux."], sEn: ["Industrialisation needed raw materials and markets.", "Colonies offered both."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : la supériorité en armes a facilité la conquête européenne.", en: "True or false: superiority in weapons helped the European conquest.", ok: true, sFr: ["Les fusils à répétition et l'artillerie donnaient un avantage décisif.", "L'affirmation est vraie."], sEn: ["Repeating rifles and artillery gave a decisive advantage.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.CAM_ALLEMAND",
            titleFr: "Situation – Le Cameroun allemand (9 points)",
            titleEn: "Situation – German Cameroon (9 marks)",
            stemFr: "Présente en quelques lignes la période du protectorat allemand au Cameroun (1884-1916) et deux de ses conséquences.",
            stemEn: "In a few lines, present the German protectorate period in Cameroon (1884-1916) and two of its consequences.",
            questions: [
              essay({ d: 2, fr: "Rédige : date du traité germano-douala (1884), une réalisation (routes, plantations, chemin de fer) et une conséquence pour les populations.", en: "Write: date of the German-Douala treaty (1884), one achievement (roads, plantations, railway) and one consequence for the people.", rubric: grille(3, 4, 2), sFr: ["Le protectorat commence par le traité signé avec les chefs Douala en juillet 1884.", "Les Allemands développent plantations et voies, mais imposent travail forcé et impôts."], sEn: ["The protectorate began with the treaty signed with Douala chiefs in July 1884.", "The Germans developed plantations and routes but imposed forced labour and taxes."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bepc-hist-3",
    exam: "BEPC",
    subject: "HIST",
    kind: "PAPER",
    titleFr: "BEPC – Histoire, sujet type n° 3",
    titleEn: "BEPC – History, model paper no. 3",
    durationMin: mockMinutes("BEPC", "HIST", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.MANDAT_TUTELLE",
            titleFr: "Exercice 1 – Mandat et tutelle (9 points)",
            titleEn: "Exercise 1 – Mandate and trusteeship (9 marks)",
            stemFr: "Après 1916, le Cameroun est partagé entre deux puissances européennes.",
            stemEn: "After 1916, Cameroon was divided between two European powers.",
            questions: [
              mcq({ d: 1, points: 3, fr: "Après le départ des Allemands, le Cameroun est partagé entre :", en: "After the Germans left, Cameroon was shared between:", c: [{ fr: "la France et la Grande-Bretagne", en: "France and Britain" }, { fr: "la France et le Portugal", en: "France and Portugal" }, { fr: "la Belgique et l'Allemagne", en: "Belgium and Germany" }, { fr: "l'Espagne et la France", en: "Spain and France" }], ok: 0, sFr: ["La France administre la plus grande partie, la Grande-Bretagne deux zones à l'ouest.", "Le partage est confirmé par la SDN."], sEn: ["France administered most of it, Britain two western zones.", "The split was confirmed by the League of Nations."] }),
              mcq({ d: 2, points: 3, fr: "Quelle organisation internationale confie le Cameroun en mandat après 1919 ?", en: "Which international body placed Cameroon under mandate after 1919?", c: [{ fr: "La Société des Nations (SDN)", en: "The League of Nations" }, { fr: "L'ONU", en: "The United Nations" }, { fr: "L'Union africaine", en: "The African Union" }, { fr: "La CEMAC", en: "CEMAC" }], ok: 0, sFr: ["Après 1919, c'est la SDN qui confie les mandats.", "L'ONU ne crée les tutelles qu'après 1945."], sEn: ["After 1919 the League of Nations granted the mandates.", "The UN only set up trusteeships after 1945."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : après 1945, le mandat devient une tutelle sous le contrôle de l'ONU.", en: "True or false: after 1945 the mandate became a trusteeship under UN control.", ok: true, sFr: ["L'ONU remplace la SDN et transforme les mandats en tutelles.", "L'affirmation est vraie."], sEn: ["The UN replaced the League and turned mandates into trusteeships.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.ETAT_UNITAIRE",
            titleFr: "Situation – Du fédéralisme à l'État unitaire (9 points)",
            titleEn: "Situation – From federalism to the unitary state (9 marks)",
            stemFr: "Explique en quelques lignes comment le Cameroun est passé d'un État fédéral à un État unitaire.",
            stemEn: "In a few lines, explain how Cameroon moved from a federal state to a unitary state.",
            questions: [
              essay({ d: 2, fr: "Rédige : la République fédérale (1961), le référendum de 1972 et la naissance de la République unie.", en: "Write: the Federal Republic (1961), the 1972 referendum and the birth of the United Republic.", rubric: grille(3, 4, 2), sFr: ["En 1961, naît la République fédérale du Cameroun (deux États fédérés).", "Le référendum du 20 mai 1972 crée la République unie, un État unitaire."], sEn: ["In 1961 the Federal Republic of Cameroon was born (two federated states).", "The referendum of 20 May 1972 created the United Republic, a unitary state."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BEPC – Géographie, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bepc-geo-1",
    exam: "BEPC",
    subject: "GEO",
    kind: "PAPER",
    titleFr: "BEPC – Géographie, sujet type n° 1",
    titleEn: "BEPC – Geography, model paper no. 1",
    durationMin: mockMinutes("BEPC", "GEO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.CAM_RELIEF",
            titleFr: "Exercice 1 – Relief et cours d'eau du Cameroun (9 points)",
            titleEn: "Exercise 1 – Relief and rivers of Cameroon (9 marks)",
            stemFr: "On révise le relief et l'hydrographie du Cameroun.",
            stemEn: "We revise the relief and rivers of Cameroon.",
            questions: [
              mcq({ d: 1, points: 3, fr: "Quel est le point culminant du Cameroun ?", en: "What is the highest point in Cameroon?", c: [{ fr: "Le mont Cameroun", en: "Mount Cameroon" }, { fr: "Le mont Oku", en: "Mount Oku" }, { fr: "Les monts Mandara", en: "The Mandara Mountains" }, { fr: "Le plateau de l'Adamaoua", en: "The Adamawa Plateau" }], ok: 0, sFr: ["Le mont Cameroun, volcan actif, dépasse 4 000 m.", "C'est le point le plus élevé du pays."], sEn: ["Mount Cameroon, an active volcano, rises above 4,000 m.", "It is the highest point in the country."] }),
              mcq({ d: 2, points: 3, fr: "Quel fleuve traverse le Cameroun du Nord vers le lac Tchad ?", en: "Which river crosses Cameroon northwards towards Lake Chad?", c: [{ fr: "Le Logone", en: "The Logone" }, { fr: "La Sanaga", en: "The Sanaga" }, { fr: "Le Wouri", en: "The Wouri" }, { fr: "Le Nyong", en: "The Nyong" }], ok: 0, sFr: ["La Sanaga, le Wouri et le Nyong coulent vers l'Atlantique.", "Le Logone, au nord, alimente le bassin du lac Tchad."], sEn: ["The Sanaga, Wouri and Nyong flow to the Atlantic.", "The Logone, in the north, feeds the Lake Chad basin."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : la Sanaga est le plus long fleuve du Cameroun.", en: "True or false: the Sanaga is the longest river in Cameroon.", ok: true, sFr: ["La Sanaga parcourt environ 900 km.", "C'est le plus long fleuve du pays : vrai."], sEn: ["The Sanaga runs about 900 km.", "It is the longest river in the country: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.CAM_ECONOMIE",
            titleFr: "Situation – Les atouts agricoles d'une région (9 points)",
            titleEn: "Situation – A region's farming strengths (9 marks)",
            stemFr: "Un investisseur hésite à cultiver dans l'Ouest du Cameroun. En quelques lignes, présente deux atouts et une contrainte de l'agriculture camerounaise.",
            stemEn: "An investor hesitates to farm in western Cameroon. In a few lines, present two strengths and one constraint of Cameroonian farming.",
            questions: [
              essay({ d: 2, fr: "Rédige : deux atouts (sols volcaniques, variété des climats, main-d'œuvre) et une contrainte (routes, prix, aléas climatiques).", en: "Write: two strengths (volcanic soils, varied climates, workforce) and one constraint (roads, prices, climate hazards).", rubric: grille(3, 4, 2), sFr: ["Atouts : sols fertiles de l'Ouest, diversité des cultures (café, maraîchage).", "Contrainte : mauvais état des routes qui renchérit le transport des produits."], sEn: ["Strengths: fertile western soils, crop diversity (coffee, market gardening).", "Constraint: poor roads that raise the cost of moving produce."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bepc-geo-2",
    exam: "BEPC",
    subject: "GEO",
    kind: "PAPER",
    titleFr: "BEPC – Géographie, sujet type n° 2",
    titleEn: "BEPC – Geography, model paper no. 2",
    durationMin: mockMinutes("BEPC", "GEO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.CAM_CLIMAT",
            titleFr: "Exercice 1 – Climats et végétation (9 points)",
            titleEn: "Exercise 1 – Climate and vegetation (9 marks)",
            stemFr: "On compare les climats du Cameroun, du Sud au Nord.",
            stemEn: "We compare the climates of Cameroon, from south to north.",
            questions: [
              mcq({ d: 1, points: 3, fr: "Quelle végétation domine le Sud forestier du Cameroun ?", en: "Which vegetation dominates the forested south of Cameroon?", c: [{ fr: "La forêt dense équatoriale", en: "Dense equatorial forest" }, { fr: "La savane sèche", en: "Dry savannah" }, { fr: "Le désert", en: "Desert" }, { fr: "La steppe", en: "Steppe" }], ok: 0, sFr: ["Le climat équatorial du Sud est chaud et très humide.", "Il entretient une forêt dense."], sEn: ["The southern equatorial climate is hot and very wet.", "It supports a dense forest."] }),
              mcq({ d: 2, points: 3, fr: "Au fur et à mesure que l'on monte vers le Nord, les pluies :", en: "As one moves northwards, the rainfall:", c: [{ fr: "diminuent", en: "decreases" }, { fr: "augmentent", en: "increases" }, { fr: "restent identiques", en: "stays the same" }, { fr: "disparaissent totalement", en: "disappears completely" }], ok: 0, sFr: ["Le Nord soudano-sahélien est plus sec que le Sud.", "Les précipitations diminuent vers le Nord."], sEn: ["The Sudano-Sahelian north is drier than the south.", "Rainfall decreases towards the north."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : l'Extrême-Nord connaît une longue saison sèche.", en: "True or false: the Far North has a long dry season.", ok: true, sFr: ["Le climat sahélien de l'Extrême-Nord a une saison sèche longue.", "L'affirmation est vraie."], sEn: ["The Sahelian climate of the Far North has a long dry season.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.POPULATION",
            titleFr: "Situation – Une population jeune (9 points)",
            titleEn: "Situation – A young population (9 marks)",
            stemFr: "Le Cameroun a une population jeune et en forte croissance. En quelques lignes, explique un avantage et un défi de cette jeunesse.",
            stemEn: "Cameroon has a young, fast-growing population. In a few lines, explain one advantage and one challenge of this youth.",
            questions: [
              essay({ d: 2, fr: "Rédige : un avantage (main-d'œuvre, marché, dynamisme) et un défi (écoles, emplois, santé).", en: "Write: one advantage (workforce, market, dynamism) and one challenge (schools, jobs, health).", rubric: grille(3, 4, 2), sFr: ["Avantage : une jeunesse nombreuse fournit main-d'œuvre et marché intérieur.", "Défi : il faut créer assez d'écoles, d'emplois et de centres de santé."], sEn: ["Advantage: a large youth supplies a workforce and a home market.", "Challenge: enough schools, jobs and health centres must be created."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bepc-geo-3",
    exam: "BEPC",
    subject: "GEO",
    kind: "PAPER",
    titleFr: "BEPC – Géographie, sujet type n° 3",
    titleEn: "BEPC – Geography, model paper no. 3",
    durationMin: mockMinutes("BEPC", "GEO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.CEMAC",
            titleFr: "Exercice 1 – La CEMAC (9 points)",
            titleEn: "Exercise 1 – CEMAC (9 marks)",
            stemFr: "On étudie l'intégration régionale en Afrique centrale.",
            stemEn: "We study regional integration in Central Africa.",
            questions: [
              num({ d: 2, points: 3, fr: "Combien d'États membres compte la CEMAC ?", en: "How many member states does CEMAC have?", ans: 6, sFr: ["La CEMAC réunit Cameroun, Congo, Gabon, Guinée équatoriale, Tchad et Centrafrique.", "Soit 6 États membres."], sEn: ["CEMAC groups Cameroon, Congo, Gabon, Equatorial Guinea, Chad and the Central African Republic.", "That is 6 member states."] }),
              mcq({ d: 1, points: 3, fr: "Quelle monnaie commune utilisent les pays de la CEMAC ?", en: "Which common currency do CEMAC countries use?", c: [{ fr: "Le franc CFA", en: "The CFA franc" }, { fr: "Le naira", en: "The naira" }, { fr: "Le cedi", en: "The cedi" }, { fr: "Le dollar", en: "The dollar" }], ok: 0, sFr: ["Les pays de la CEMAC partagent le franc CFA d'Afrique centrale.", "C'est une monnaie commune."], sEn: ["CEMAC countries share the Central African CFA franc.", "It is a common currency."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : la CEMAC vise à faciliter les échanges entre ses États membres.", en: "True or false: CEMAC aims to ease trade between its member states.", ok: true, sFr: ["L'intégration régionale cherche à lever les barrières douanières.", "L'affirmation est vraie."], sEn: ["Regional integration seeks to remove customs barriers.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.MONDIALISATION",
            titleFr: "Situation – Le Cameroun dans les échanges mondiaux (9 points)",
            titleEn: "Situation – Cameroon in world trade (9 marks)",
            stemFr: "Le port de Douala-Kribi exporte surtout des matières premières. En quelques lignes, explique un avantage et un risque de dépendre des exportations de matières premières.",
            stemEn: "The Douala-Kribi ports mainly export raw materials. In a few lines, explain one benefit and one risk of relying on raw-material exports.",
            questions: [
              essay({ d: 2, fr: "Rédige : un avantage (devises, emplois portuaires) et un risque (chute des prix mondiaux, faible transformation locale).", en: "Write: one benefit (foreign currency, port jobs) and one risk (falling world prices, little local processing).", rubric: grille(3, 4, 2), sFr: ["Avantage : les exportations rapportent des devises et font vivre les ports.", "Risque : une baisse du prix mondial du cacao ou du pétrole fragilise l'économie ; d'où l'intérêt de transformer sur place."], sEn: ["Benefit: exports earn foreign currency and sustain the ports.", "Risk: a fall in world cocoa or oil prices weakens the economy; hence the value of local processing."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BEPC – ECM, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bepc-ecm-1",
    exam: "BEPC",
    subject: "ECM",
    kind: "PAPER",
    titleFr: "BEPC – Éducation à la citoyenneté et à la morale, sujet type n° 1",
    titleEn: "BEPC – Citizenship and moral education, model paper no. 1",
    durationMin: mockMinutes("BEPC", "ECM", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.INSTITUTIONS",
            titleFr: "Exercice 1 – Les institutions de la République (9 points)",
            titleEn: "Exercise 1 – The institutions of the Republic (9 marks)",
            stemFr: "On révise les institutions de la République du Cameroun.",
            stemEn: "We revise the institutions of the Republic of Cameroon.",
            questions: [
              mcq({ d: 1, points: 3, fr: "Qui détient le pouvoir exécutif au Cameroun ?", en: "Who holds executive power in Cameroon?", c: [{ fr: "Le président de la République", en: "The President of the Republic" }, { fr: "Le président de l'Assemblée nationale", en: "The Speaker of the National Assembly" }, { fr: "Le maire", en: "The mayor" }, { fr: "Le juge", en: "The judge" }], ok: 0, sFr: ["Le pouvoir exécutif applique les lois.", "Au Cameroun, il est détenu par le président de la République."], sEn: ["Executive power applies the laws.", "In Cameroon it is held by the President of the Republic."] }),
              mcq({ d: 2, points: 3, fr: "Le Parlement camerounais comprend deux chambres. Lesquelles ?", en: "The Cameroonian Parliament has two chambers. Which ones?", c: [{ fr: "L'Assemblée nationale et le Sénat", en: "The National Assembly and the Senate" }, { fr: "Le gouvernement et le Sénat", en: "The government and the Senate" }, { fr: "La Cour suprême et l'Assemblée", en: "The Supreme Court and the Assembly" }, { fr: "Le Conseil et la mairie", en: "The Council and the town hall" }], ok: 0, sFr: ["Le pouvoir législatif vote les lois.", "Il comprend l'Assemblée nationale et le Sénat."], sEn: ["Legislative power votes the laws.", "It comprises the National Assembly and the Senate."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : le pouvoir judiciaire est chargé de rendre la justice.", en: "True or false: the judiciary is in charge of delivering justice.", ok: true, sFr: ["Les tribunaux et cours exercent le pouvoir judiciaire.", "L'affirmation est vraie."], sEn: ["Courts exercise judicial power.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.CIVISME",
            titleFr: "Situation – Respecter les symboles nationaux (9 points)",
            titleEn: "Situation – Respecting national symbols (9 marks)",
            stemFr: "Pendant la levée des couleurs, des élèves bavardent. En quelques lignes, explique pourquoi il faut respecter les symboles nationaux et propose une attitude civique.",
            stemEn: "During the flag-raising, some pupils chatter. In a few lines, explain why national symbols deserve respect and suggest a civic attitude.",
            questions: [
              essay({ d: 2, fr: "Rédige : rôle des symboles (drapeau, hymne), raison du respect, une attitude concrète.", en: "Write: the role of symbols (flag, anthem), the reason for respect, one concrete attitude.", rubric: grille(3, 4, 2), sFr: ["Les symboles représentent l'unité et l'histoire de la nation.", "Attitude : se tenir droit et en silence pendant l'hymne et la levée du drapeau."], sEn: ["Symbols stand for the unity and history of the nation.", "Attitude: stand still and silent during the anthem and flag-raising."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bepc-ecm-2",
    exam: "BEPC",
    subject: "ECM",
    kind: "PAPER",
    titleFr: "BEPC – Éducation à la citoyenneté et à la morale, sujet type n° 2",
    titleEn: "BEPC – Citizenship and moral education, model paper no. 2",
    durationMin: mockMinutes("BEPC", "ECM", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.DROITS",
            titleFr: "Exercice 1 – Droits et devoirs du citoyen (9 points)",
            titleEn: "Exercise 1 – Citizens' rights and duties (9 marks)",
            stemFr: "On distingue les droits et les devoirs du citoyen.",
            stemEn: "We distinguish citizens' rights from their duties.",
            questions: [
              mcq({ d: 1, points: 3, fr: "Lequel est un devoir du citoyen ?", en: "Which of these is a citizen's duty?", c: [{ fr: "Payer ses impôts", en: "Paying taxes" }, { fr: "Recevoir un salaire", en: "Receiving a salary" }, { fr: "Être soigné gratuitement", en: "Getting free health care" }, { fr: "Voyager à l'étranger", en: "Travelling abroad" }], ok: 0, sFr: ["Un devoir est une obligation envers la société.", "Payer ses impôts en est un."], sEn: ["A duty is an obligation towards society.", "Paying taxes is one."] }),
              mcq({ d: 2, points: 3, fr: "Lequel est un droit fondamental de la personne ?", en: "Which is a fundamental human right?", c: [{ fr: "Le droit à l'éducation", en: "The right to education" }, { fr: "Le droit de ne pas respecter les lois", en: "The right not to obey the law" }, { fr: "Le droit de polluer", en: "The right to pollute" }, { fr: "Le droit de frauder", en: "The right to cheat" }], ok: 0, sFr: ["Les droits fondamentaux protègent la dignité de la personne.", "L'éducation en fait partie."], sEn: ["Fundamental rights protect human dignity.", "Education is one of them."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : à chaque droit correspond en général un devoir.", en: "True or false: each right usually comes with a duty.", ok: true, sFr: ["La vie en société lie droits et devoirs.", "L'affirmation est vraie."], sEn: ["Living in society ties rights to duties.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.ENVIRONNEMENT",
            titleFr: "Situation – Protéger l'environnement de son quartier (9 points)",
            titleEn: "Situation – Protecting your neighbourhood's environment (9 marks)",
            stemFr: "Un caniveau de ton quartier est bouché par des sachets plastiques. En quelques lignes, explique les risques et propose deux gestes citoyens.",
            stemEn: "A gutter in your neighbourhood is blocked by plastic bags. In a few lines, explain the risks and suggest two civic actions.",
            questions: [
              essay({ d: 2, fr: "Rédige : un risque (inondations, maladies) et deux gestes (tri, nettoyage, sensibilisation).", en: "Write: one risk (floods, disease) and two actions (sorting, cleaning, awareness).", rubric: grille(3, 4, 2), sFr: ["Risque : les caniveaux bouchés provoquent inondations et paludisme.", "Gestes : organiser un nettoyage et réduire l'usage des sachets plastiques."], sEn: ["Risk: blocked gutters cause floods and malaria.", "Actions: organise a clean-up and cut the use of plastic bags."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bepc-ecm-3",
    exam: "BEPC",
    subject: "ECM",
    kind: "PAPER",
    titleFr: "BEPC – Éducation à la citoyenneté et à la morale, sujet type n° 3",
    titleEn: "BEPC – Citizenship and moral education, model paper no. 3",
    durationMin: mockMinutes("BEPC", "ECM", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.ELECTIONS",
            titleFr: "Exercice 1 – Élections et démocratie (9 points)",
            titleEn: "Exercise 1 – Elections and democracy (9 marks)",
            stemFr: "On étudie le vote et la démocratie.",
            stemEn: "We study voting and democracy.",
            questions: [
              mcq({ d: 1, points: 3, fr: "À partir de quel âge peut-on généralement voter au Cameroun ?", en: "From what age can one generally vote in Cameroon?", c: [{ fr: "20 ans", en: "20 years" }, { fr: "16 ans", en: "16 years" }, { fr: "25 ans", en: "25 years" }, { fr: "30 ans", en: "30 years" }], ok: 0, sFr: ["Le droit de vote s'acquiert à la majorité électorale.", "Au Cameroun, elle est fixée à 20 ans."], sEn: ["The right to vote comes with electoral majority.", "In Cameroon it is set at 20 years."] }),
              mcq({ d: 2, points: 3, fr: "Qu'est-ce qui caractérise un vote démocratique ?", en: "What characterises a democratic vote?", c: [{ fr: "Il est libre et secret", en: "It is free and secret" }, { fr: "Il est imposé par la force", en: "It is forced" }, { fr: "Il est public et surveillé", en: "It is public and watched" }, { fr: "Il est réservé à une famille", en: "It is reserved to one family" }], ok: 0, sFr: ["La démocratie suppose un choix libre de l'électeur.", "Le secret du vote protège ce choix."], sEn: ["Democracy assumes the voter's free choice.", "The secret ballot protects that choice."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : voter est à la fois un droit et un acte citoyen.", en: "True or false: voting is both a right and a civic act.", ok: true, sFr: ["Le vote exerce la souveraineté du citoyen.", "L'affirmation est vraie."], sEn: ["Voting exercises the citizen's sovereignty.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.DECENTRALISATION",
            titleFr: "Situation – Le rôle de la commune (9 points)",
            titleEn: "Situation – The role of the council (9 marks)",
            stemFr: "Ta commune a construit un marché moderne. En quelques lignes, explique ce qu'est la décentralisation et un avantage pour les habitants.",
            stemEn: "Your council has built a modern market. In a few lines, explain what decentralisation is and one benefit for residents.",
            questions: [
              essay({ d: 2, fr: "Rédige : définition simple de la décentralisation et un avantage de proximité (services, décisions locales).", en: "Write: a simple definition of decentralisation and one benefit of local proximity (services, local decisions).", rubric: grille(3, 4, 2), sFr: ["La décentralisation transfère des compétences de l'État aux communes et régions.", "Avantage : des décisions plus proches des besoins (marché, eau, routes de quartier)."], sEn: ["Decentralisation transfers powers from the state to councils and regions.", "Benefit: decisions closer to real needs (market, water, local roads)."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ════════════════════════════════════ PROBATOIRE A ════════════════════════════════════
  // ───────────────────────────── Probatoire A – Français (langue), sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-probatoire_a-fr-1",
    exam: "PROBATOIRE_A",
    subject: "FR",
    kind: "PAPER",
    titleFr: "Probatoire A – Langue française, sujet type n° 1",
    titleEn: "Probatoire A – French language, model paper no. 1",
    durationMin: mockMinutes("PROBATOIRE_A", "FR", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (10 points)",
        titleEn: "Part A – Assessment of resources (10 marks)",
        blocks: [
          {
            topic: "FL.FR.MORPHOSYNTAXE",
            titleFr: "Exercice 1 – Valeurs des temps et des modes (10 points)",
            titleEn: "Exercise 1 – Uses of tenses and moods (10 marks)",
            stemFr: "On analyse l'emploi des temps et des modes.",
            stemEn: "We analyse the use of tenses and moods.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Dans « Si j'avais de l'argent, je construirais une école », le verbe « construirais » est au :", en: "In 'If I had money, I would build a school', the verb 'would build' is in the:", c: [{ fr: "conditionnel présent", en: "present conditional" }, { fr: "futur simple", en: "simple future" }, { fr: "subjonctif présent", en: "present subjunctive" }, { fr: "imparfait", en: "imperfect" }], ok: 0, sFr: ["L'hypothèse « si + imparfait » appelle le conditionnel présent.", "« construirais » est au conditionnel présent."], sEn: ["A hypothesis 'if + imperfect' calls for the present conditional.", "'would build' is in the present conditional."] }),
              mcq({ d: 2, points: 3, fr: "Quelle valeur exprime le présent dans « L'eau bout à 100 °C » ?", en: "Which value does the present express in 'Water boils at 100 °C'?", c: [{ fr: "une vérité générale", en: "a general truth" }, { fr: "une action future", en: "a future action" }, { fr: "une action passée", en: "a past action" }, { fr: "un ordre", en: "an order" }], ok: 0, sFr: ["Le présent de vérité générale énonce un fait toujours vrai.", "C'est le cas ici."], sEn: ["The present of general truth states an always-true fact.", "That is the case here."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : dans « Qu'il parte ! », le verbe est au subjonctif et exprime un ordre.", en: "True or false: in 'Let him leave!', the verb is subjunctive and expresses an order.", ok: true, sFr: ["« qu'il parte » est au subjonctif présent à valeur d'ordre.", "L'affirmation est vraie."], sEn: ["'let him leave' is a present subjunctive with the value of an order.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (10 points)",
        titleEn: "Part B – Assessment of skills (10 marks)",
        blocks: [
          {
            topic: "FL.FR.COMMUNICATION",
            titleFr: "Production écrite – Lettre administrative (10 points)",
            titleEn: "Writing task – Formal letter (10 marks)",
            stemFr: "Tu demandes au maire de ta commune l'installation d'un éclairage public près du lycée. Rédige la lettre (environ 25 lignes).",
            stemEn: "You ask your council's mayor to install street lighting near the school. Write the letter (about 25 lines).",
            questions: [
              essay({ d: 2, fr: "Rédige la lettre administrative : en-tête, objet, demande argumentée, registre soutenu, formule de politesse.", en: "Write the formal letter: heading, subject line, reasoned request, formal register, closing formula.", rubric: grille(3, 4, 3), sFr: ["Respecter la structure de la lettre administrative et le registre soutenu.", "Argumenter : sécurité des élèves le soir, prévention des accidents et des agressions."], sEn: ["Respect the formal-letter structure and the formal register.", "Argue: pupils' safety in the evening, prevention of accidents and assaults."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-fr-2",
    exam: "PROBATOIRE_A",
    subject: "FR",
    kind: "PAPER",
    titleFr: "Probatoire A – Langue française, sujet type n° 2",
    titleEn: "Probatoire A – French language, model paper no. 2",
    durationMin: mockMinutes("PROBATOIRE_A", "FR", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (10 points)",
        titleEn: "Part A – Assessment of resources (10 marks)",
        blocks: [
          {
            topic: "FL.FR.COMMUNICATION",
            titleFr: "Exercice 1 – Communication et énonciation (10 points)",
            titleEn: "Exercise 1 – Communication and enunciation (10 marks)",
            stemFr: "On étudie la situation d'énonciation d'un message.",
            stemEn: "We study the situation of enunciation of a message.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Dans « Je te retrouverai ici demain », quels mots dépendent de la situation d'énonciation ?", en: "In 'I'll meet you here tomorrow', which words depend on the situation of enunciation?", c: [{ fr: "je, te, ici, demain", en: "I, you, here, tomorrow" }, { fr: "retrouverai seulement", en: "meet only" }, { fr: "aucun mot", en: "no word" }, { fr: "ici seulement", en: "here only" }], ok: 0, sFr: ["Les embrayeurs (pronoms, adverbes de lieu et de temps) renvoient à la situation.", "« je, te, ici, demain » sont des embrayeurs."], sEn: ["Deictics (pronouns, place and time adverbs) point to the situation.", "'I, you, here, tomorrow' are deictics."] }),
              mcq({ d: 1, points: 3, fr: "Quelle fonction du langage domine dans un slogan « Buvez l'eau potable ! » ?", en: "Which language function dominates in a slogan 'Drink safe water!'?", c: [{ fr: "la fonction conative (appel au destinataire)", en: "the conative function (appeal to the addressee)" }, { fr: "la fonction expressive", en: "the expressive function" }, { fr: "la fonction poétique", en: "the poetic function" }, { fr: "la fonction métalinguistique", en: "the metalinguistic function" }], ok: 0, sFr: ["L'impératif s'adresse au destinataire pour le faire agir.", "C'est la fonction conative."], sEn: ["The imperative addresses the receiver to make them act.", "That is the conative function."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : le registre de langue change selon le destinataire du message.", en: "True or false: the register of language changes according to the message's addressee.", ok: true, sFr: ["On n'écrit pas à un ministre comme à un camarade.", "Le registre s'adapte au destinataire : vrai."], sEn: ["One does not write to a minister as to a friend.", "Register adapts to the addressee: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (10 points)",
        titleEn: "Part B – Assessment of skills (10 marks)",
        blocks: [
          {
            topic: "FL.FR.STYLISTIQUE",
            titleFr: "Production écrite – Texte expressif (10 points)",
            titleEn: "Writing task – Expressive text (10 marks)",
            stemFr: "Rédige un court texte (environ 20 lignes) décrivant un marché de ta ville, en employant au moins une comparaison, une métaphore et une énumération.",
            stemEn: "Write a short text (about 20 lines) describing a market in your town, using at least one simile, one metaphor and one enumeration.",
            questions: [
              essay({ d: 2, fr: "Rédige le texte : décris le marché et emploie à bon escient comparaison, métaphore et énumération (souligne-les).", en: "Write the text: describe the market and use, aptly, a simile, a metaphor and an enumeration (underline them).", rubric: grille(2, 5, 3), sFr: ["Trois figures de style identifiées et correctement employées.", "Description vivante et organisée du marché (couleurs, bruits, odeurs)."], sEn: ["Three figures of speech identified and correctly used.", "A lively, organised description of the market (colours, sounds, smells)."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-fr-3",
    exam: "PROBATOIRE_A",
    subject: "FR",
    kind: "PAPER",
    titleFr: "Probatoire A – Langue française, sujet type n° 3",
    titleEn: "Probatoire A – French language, model paper no. 3",
    durationMin: mockMinutes("PROBATOIRE_A", "FR", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (10 points)",
        titleEn: "Part A – Assessment of resources (10 marks)",
        blocks: [
          {
            topic: "FL.FR.STYLISTIQUE",
            titleFr: "Exercice 1 – Figures de style et registres (10 points)",
            titleEn: "Exercise 1 – Figures of speech and tones (10 marks)",
            stemFr: "On reconnaît les figures de style.",
            stemEn: "We identify figures of speech.",
            questions: [
              mcq({ d: 2, points: 4, fr: "« Cette nouvelle m'a foudroyé » contient surtout :", en: "'This news struck me like lightning' mainly contains:", c: [{ fr: "une métaphore", en: "a metaphor" }, { fr: "une litote", en: "a litotes" }, { fr: "une anaphore", en: "an anaphora" }, { fr: "une personnification", en: "a personification" }], ok: 0, sFr: ["« foudroyer » transpose l'image de la foudre sur un choc moral, sans « comme ».", "C'est une métaphore."], sEn: ["'struck like lightning' transfers the image of lightning onto a moral shock without 'like'.", "It is a metaphor."] }),
              mcq({ d: 2, points: 3, fr: "« Je ne te hais point » pour dire « je t'aime » est :", en: "'I do not hate you' to mean 'I love you' is:", c: [{ fr: "une litote", en: "a litotes" }, { fr: "une hyperbole", en: "a hyperbole" }, { fr: "une métaphore", en: "a metaphor" }, { fr: "une comparaison", en: "a simile" }], ok: 0, sFr: ["Dire moins pour faire entendre plus est une litote.", "C'est le cas ici."], sEn: ["Saying less to suggest more is a litotes.", "That is the case here."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : l'hyperbole exagère pour frapper l'esprit.", en: "True or false: hyperbole exaggerates to strike the mind.", ok: true, sFr: ["L'hyperbole grossit la réalité (« mourir de faim »).", "L'affirmation est vraie."], sEn: ["Hyperbole magnifies reality ('dying of hunger').", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (10 points)",
        titleEn: "Part B – Assessment of skills (10 marks)",
        blocks: [
          {
            topic: "FL.FR.MORPHOSYNTAXE",
            titleFr: "Production écrite – Récit au passé (10 points)",
            titleEn: "Writing task – Past narrative (10 marks)",
            stemFr: "Raconte un souvenir d'enfance (environ 20 lignes) en employant correctement l'imparfait pour le décor et le passé simple (ou passé composé) pour les actions.",
            stemEn: "Tell a childhood memory (about 20 lines) using the imperfect for the setting and the simple (or compound) past for the actions.",
            questions: [
              essay({ d: 2, fr: "Rédige le récit : alterne imparfait (arrière-plan) et temps du récit (actions), avec une narration cohérente.", en: "Write the narrative: alternate the imperfect (background) and the narrative past (actions), with a coherent story.", rubric: grille(2, 4, 4), sFr: ["Emploi correct de l'imparfait pour le décor et des temps d'action pour les événements.", "Récit cohérent, chronologie claire."], sEn: ["Correct use of the imperfect for the setting and action tenses for events.", "Coherent story with a clear chronology."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire A – Littérature, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-probatoire_a-lit-1",
    exam: "PROBATOIRE_A",
    subject: "LIT",
    kind: "PAPER",
    titleFr: "Probatoire A – Littérature, sujet type n° 1",
    titleEn: "Probatoire A – Literature, model paper no. 1",
    durationMin: mockMinutes("PROBATOIRE_A", "LIT", 2, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.LIT.MOUVEMENTS",
            titleFr: "Exercice 1 – Mouvements littéraires et œuvres africaines (8 points)",
            titleEn: "Exercise 1 – Literary movements and African works (8 marks)",
            stemFr: "On révise les grands mouvements et auteurs de la littérature africaine.",
            stemEn: "We revise the main movements and authors of African literature.",
            questions: [
              mcq({ d: 2, points: 4, fr: "La Négritude est un mouvement qui valorise :", en: "Negritude is a movement that celebrates:", c: [{ fr: "les valeurs et la culture du monde noir", en: "the values and culture of the Black world" }, { fr: "le classicisme européen", en: "European classicism" }, { fr: "le roman policier", en: "the detective novel" }, { fr: "la poésie latine", en: "Latin poetry" }], ok: 0, sFr: ["La Négritude affirme la dignité et la culture des peuples noirs.", "Elle réagit contre le mépris colonial."], sEn: ["Negritude asserts the dignity and culture of Black peoples.", "It reacts against colonial contempt."] }),
              mcq({ d: 2, points: 4, fr: "Le roman qui dénonce l'administration coloniale par le regard d'un « boy » est une œuvre de :", en: "The novel exposing colonial administration through a houseboy's eyes is a work by:", c: [{ fr: "Ferdinand Oyono", en: "Ferdinand Oyono" }, { fr: "Molière", en: "Molière" }, { fr: "Victor Hugo", en: "Victor Hugo" }, { fr: "Jean de La Fontaine", en: "Jean de La Fontaine" }], ok: 0, sFr: ["Ferdinand Oyono, écrivain camerounais, critique la colonisation.", "Son « boy » observe l'injustice coloniale."], sEn: ["Ferdinand Oyono, a Cameroonian writer, criticises colonisation.", "His houseboy observes colonial injustice."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.LIT.DISSERTATION",
            titleFr: "Dissertation littéraire (12 points)",
            titleEn: "Literary essay (12 marks)",
            stemFr: "« La littérature doit instruire autant que plaire. » Discutez cette affirmation en vous appuyant sur des œuvres que vous connaissez.",
            stemEn: "'Literature should instruct as much as it pleases.' Discuss this claim, drawing on works you know.",
            questions: [
              essay({ d: 3, fr: "Rédigez une dissertation : introduction (problématique), développement en deux mouvements (plaire / instruire), conclusion.", en: "Write an essay: introduction (problem statement), two-part development (please / instruct), conclusion.", rubric: grille(4, 5, 3), sFr: ["Thèse : la littérature plaît par le récit et le style ; antithèse/complément : elle instruit (valeurs, critique sociale).", "Exemples précis tirés d'œuvres africaines ou françaises étudiées."], sEn: ["Thesis: literature pleases through story and style; counterpoint: it instructs (values, social critique).", "Precise examples from African or French works studied."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-lit-2",
    exam: "PROBATOIRE_A",
    subject: "LIT",
    kind: "PAPER",
    titleFr: "Probatoire A – Littérature, sujet type n° 2",
    titleEn: "Probatoire A – Literature, model paper no. 2",
    durationMin: mockMinutes("PROBATOIRE_A", "LIT", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.LIT.POESIE",
            titleFr: "Exercice 1 – Versification (8 points)",
            titleEn: "Exercise 1 – Versification (8 marks)",
            stemFr: "On révise les règles de la versification française.",
            stemEn: "We revise the rules of French versification.",
            questions: [
              num({ d: 1, points: 3, fr: "Combien de syllabes compte un alexandrin ?", en: "How many syllables does an alexandrine have?", ans: 12, sFr: ["L'alexandrin est le vers de douze syllabes.", "Réponse : 12."], sEn: ["The alexandrine is the twelve-syllable line.", "Answer: 12."] }),
              mcq({ d: 2, points: 3, fr: "Deux vers qui riment deux à deux (AABB) forment des rimes :", en: "Two lines rhyming in pairs (AABB) form rhymes that are:", c: [{ fr: "plates (suivies)", en: "flat (couplet)" }, { fr: "croisées", en: "alternate" }, { fr: "embrassées", en: "enclosed" }, { fr: "libres", en: "free" }], ok: 0, sFr: ["Le schéma AABB correspond aux rimes plates ou suivies.", "ABAB serait croisé, ABBA embrassé."], sEn: ["The AABB pattern is flat (couplet) rhyme.", "ABAB would be alternate, ABBA enclosed."] }),
              tf({ d: 2, points: 2, fr: "Vrai ou faux : un vers de huit syllabes s'appelle un octosyllabe.", en: "True or false: an eight-syllable line is called an octosyllable.", ok: true, sFr: ["Le préfixe « octo- » signifie huit.", "L'affirmation est vraie."], sEn: ["The prefix 'octo-' means eight.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.LIT.DISCUSSION",
            titleFr: "Discussion argumentée (12 points)",
            titleEn: "Argued discussion (12 marks)",
            stemFr: "« Le théâtre est fait pour être joué, non pour être lu. » Partagez-vous ce point de vue ? Développez une discussion argumentée.",
            stemEn: "'Theatre is made to be performed, not read.' Do you share this view? Develop an argued discussion.",
            questions: [
              essay({ d: 3, fr: "Rédigez la discussion : thèse, antithèse (le texte se lit aussi), synthèse nuancée, avec des exemples.", en: "Write the discussion: thesis, antithesis (the text can also be read), a nuanced synthesis, with examples.", rubric: grille(4, 5, 3), sFr: ["Thèse : la mise en scène révèle le texte (jeu, décor, voix).", "Nuance : la lecture permet d'analyser la langue et les didascalies."], sEn: ["Thesis: staging reveals the text (acting, set, voice).", "Nuance: reading allows analysis of the language and stage directions."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-lit-3",
    exam: "PROBATOIRE_A",
    subject: "LIT",
    kind: "PAPER",
    titleFr: "Probatoire A – Littérature, sujet type n° 3",
    titleEn: "Probatoire A – Literature, model paper no. 3",
    durationMin: mockMinutes("PROBATOIRE_A", "LIT", 2, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.LIT.MOUVEMENTS",
            titleFr: "Exercice 1 – Genres et registres littéraires (8 points)",
            titleEn: "Exercise 1 – Literary genres and tones (8 marks)",
            stemFr: "On distingue les genres littéraires.",
            stemEn: "We distinguish literary genres.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Une pièce où le héros est écrasé par un destin funeste relève surtout :", en: "A play in which the hero is crushed by a fatal destiny mostly belongs to:", c: [{ fr: "de la tragédie", en: "tragedy" }, { fr: "de la comédie", en: "comedy" }, { fr: "de la fable", en: "fable" }, { fr: "du conte", en: "the folk tale" }], ok: 0, sFr: ["La tragédie met en scène un héros confronté à un destin fatal.", "Elle vise à émouvoir."], sEn: ["Tragedy stages a hero facing a fatal destiny.", "It aims to move the audience."] }),
              mcq({ d: 2, points: 4, fr: "Un récit bref illustrant une morale par des animaux est :", en: "A short story teaching a moral through animals is:", c: [{ fr: "une fable", en: "a fable" }, { fr: "un roman", en: "a novel" }, { fr: "une épopée", en: "an epic" }, { fr: "une ode", en: "an ode" }], ok: 0, sFr: ["La fable met en scène souvent des animaux et délivre une morale.", "C'est un récit bref."], sEn: ["The fable often features animals and delivers a moral.", "It is a short story."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.LIT.DISSERTATION",
            titleFr: "Dissertation littéraire (12 points)",
            titleEn: "Literary essay (12 marks)",
            stemFr: "« L'écrivain africain a le devoir de défendre sa société. » Dans quelle mesure partagez-vous cette idée ?",
            stemEn: "'The African writer has a duty to defend their society.' To what extent do you share this idea?",
            questions: [
              essay({ d: 3, fr: "Rédigez une dissertation : engagement de l'écrivain / liberté de l'art, exemples à l'appui, position personnelle.", en: "Write an essay: the writer's engagement / the freedom of art, supported by examples, with a personal stance.", rubric: grille(4, 5, 3), sFr: ["Thèse : beaucoup d'auteurs africains dénoncent l'injustice et éduquent.", "Nuance : l'art n'est pas toujours militant ; il peut viser la beauté ou l'intime."], sEn: ["Thesis: many African authors expose injustice and educate.", "Nuance: art is not always militant; it may seek beauty or the intimate."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire A – Philosophie, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-probatoire_a-philo-1",
    exam: "PROBATOIRE_A",
    subject: "PHILO",
    kind: "PAPER",
    titleFr: "Probatoire A – Philosophie, sujet type n° 1",
    titleEn: "Probatoire A – Philosophy, model paper no. 1",
    durationMin: mockMinutes("PROBATOIRE_A", "PHILO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.PHILO.NOTIONS",
            titleFr: "Exercice 1 – Définir les notions (8 points)",
            titleEn: "Exercise 1 – Defining key concepts (8 marks)",
            stemFr: "On clarifie quelques notions philosophiques.",
            stemEn: "We clarify a few philosophical concepts.",
            questions: [
              mcq({ d: 2, points: 4, fr: "La liberté, en philosophie, se distingue surtout de :", en: "In philosophy, freedom is chiefly distinguished from:", c: [{ fr: "la nécessité et la contrainte", en: "necessity and constraint" }, { fr: "la richesse", en: "wealth" }, { fr: "la beauté", en: "beauty" }, { fr: "la vitesse", en: "speed" }], ok: 0, sFr: ["Être libre, c'est pouvoir choisir sans être contraint.", "La liberté s'oppose à la nécessité et à la contrainte."], sEn: ["To be free is to be able to choose without constraint.", "Freedom is opposed to necessity and constraint."] }),
              tf({ d: 2, points: 4, fr: "Vrai ou faux : une opinion est un savoir démontré et universel.", en: "True or false: an opinion is a proven, universal knowledge.", ok: false, sFr: ["L'opinion est une croyance non démontrée, souvent subjective.", "Le savoir, lui, est démontré : l'affirmation est fausse."], sEn: ["An opinion is an unproven, often subjective belief.", "Knowledge is proven: the statement is false."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.PHILO.DISSERTATION",
            titleFr: "Dissertation philosophique (12 points)",
            titleEn: "Philosophical essay (12 marks)",
            stemFr: "Faut-il toujours dire la vérité ?",
            stemEn: "Must one always tell the truth?",
            questions: [
              essay({ d: 3, fr: "Rédigez la dissertation : problématisez, puis confrontez devoir de vérité et exceptions, concluez.", en: "Write the essay: pose the problem, then weigh the duty of truth against exceptions, and conclude.", rubric: grille(4, 5, 3), sFr: ["Thèse : la vérité fonde la confiance et le respect d'autrui.", "Antithèse : parfois le mensonge protège (vérité blessante, danger) ; synthèse nuancée."], sEn: ["Thesis: truth grounds trust and respect for others.", "Antithesis: sometimes a lie protects (hurtful truth, danger); a nuanced synthesis."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-philo-2",
    exam: "PROBATOIRE_A",
    subject: "PHILO",
    kind: "PAPER",
    titleFr: "Probatoire A – Philosophie, sujet type n° 2",
    titleEn: "Probatoire A – Philosophy, model paper no. 2",
    durationMin: mockMinutes("PROBATOIRE_A", "PHILO", 2, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.PHILO.AFRIQUE",
            titleFr: "Exercice 1 – Philosophie, tradition et modernité (8 points)",
            titleEn: "Exercise 1 – Philosophy, tradition and modernity (8 marks)",
            stemFr: "On interroge le rapport entre tradition et raison.",
            stemEn: "We question the relationship between tradition and reason.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Respecter vraiment une tradition, en philosophie, c'est :", en: "To truly respect a tradition, in philosophy, is to:", c: [{ fr: "l'examiner par la raison pour garder ce qui libère", en: "examine it by reason to keep what liberates" }, { fr: "la répéter sans réfléchir", en: "repeat it without thinking" }, { fr: "la rejeter entièrement", en: "reject it entirely" }, { fr: "l'ignorer", en: "ignore it" }], ok: 0, sFr: ["La philosophie soumet la coutume à l'examen de la raison.", "Elle garde ce qui libère et écarte ce qui opprime."], sEn: ["Philosophy submits custom to the scrutiny of reason.", "It keeps what liberates and discards what oppresses."] }),
              tf({ d: 2, points: 4, fr: "Vrai ou faux : penser par soi-même interdit tout recours aux savoirs des ancêtres.", en: "True or false: thinking for oneself forbids any use of the ancestors' knowledge.", ok: false, sFr: ["Penser par soi-même, c'est examiner, pas tout rejeter.", "On peut prolonger l'effort des anciens : l'affirmation est fausse."], sEn: ["Thinking for oneself means examining, not rejecting everything.", "One can extend the elders' effort: the statement is false."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.PHILO.DISSERTATION",
            titleFr: "Dissertation philosophique (12 points)",
            titleEn: "Philosophical essay (12 marks)",
            stemFr: "La raison doit-elle respecter la tradition ?",
            stemEn: "Must reason respect tradition?",
            questions: [
              essay({ d: 3, fr: "Rédigez la dissertation : rôle de la tradition, exigence critique de la raison, position nuancée.", en: "Write the essay: the role of tradition, the critical demand of reason, a nuanced stance.", rubric: grille(4, 5, 3), sFr: ["La tradition transmet des repères et une identité.", "Mais la raison doit trier : garder ce qui est juste, réformer ce qui opprime."], sEn: ["Tradition passes on landmarks and an identity.", "But reason must sort: keep what is just, reform what oppresses."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-philo-3",
    exam: "PROBATOIRE_A",
    subject: "PHILO",
    kind: "PAPER",
    titleFr: "Probatoire A – Philosophie, sujet type n° 3",
    titleEn: "Probatoire A – Philosophy, model paper no. 3",
    durationMin: mockMinutes("PROBATOIRE_A", "PHILO", 2, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.PHILO.NOTIONS",
            titleFr: "Exercice 1 – Notions de morale (8 points)",
            titleEn: "Exercise 1 – Concepts of morality (8 marks)",
            stemFr: "On clarifie des notions de morale et de droit.",
            stemEn: "We clarify concepts of morality and law.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Le devoir, en morale, désigne :", en: "Duty, in morality, refers to:", c: [{ fr: "une obligation que la conscience s'impose", en: "an obligation the conscience imposes on itself" }, { fr: "un simple désir", en: "a mere desire" }, { fr: "une habitude agréable", en: "a pleasant habit" }, { fr: "un ordre de la nature", en: "an order of nature" }], ok: 0, sFr: ["Le devoir est ce que l'on doit faire par principe, même sans y trouver plaisir.", "Il engage la conscience morale."], sEn: ["Duty is what one ought to do on principle, even without pleasure.", "It binds the moral conscience."] }),
              tf({ d: 2, points: 4, fr: "Vrai ou faux : la justice se réduit à la vengeance.", en: "True or false: justice amounts to revenge.", ok: false, sFr: ["La justice vise l'équité et la règle commune, pas la revanche personnelle.", "L'affirmation est fausse."], sEn: ["Justice seeks fairness and a common rule, not personal revenge.", "The statement is false."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.PHILO.AGIR_COMPETENT",
            titleFr: "Situation – Agir avec discernement (12 points)",
            titleEn: "Situation – Acting with discernment (12 marks)",
            stemFr: "Un ami te propose de tricher à un examen pour « s'entraider ». En mobilisant des notions philosophiques, rédige une réponse argumentée sur ce qu'il convient de faire.",
            stemEn: "A friend suggests cheating in an exam to 'help each other'. Drawing on philosophical concepts, write a reasoned answer on what ought to be done.",
            questions: [
              essay({ d: 3, fr: "Rédige : distingue solidarité et complicité, mobilise devoir et justice, conclus sur une attitude responsable.", en: "Write: distinguish solidarity from complicity, draw on duty and justice, conclude with a responsible attitude.", rubric: grille(4, 5, 3), sFr: ["La vraie solidarité aide à apprendre, elle ne trompe pas l'évaluation.", "Tricher viole l'équité (justice) et le devoir d'honnêteté."], sEn: ["True solidarity helps one learn; it does not cheat the assessment.", "Cheating violates fairness (justice) and the duty of honesty."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire A – Histoire, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-probatoire_a-hist-1",
    exam: "PROBATOIRE_A",
    subject: "HIST",
    kind: "PAPER",
    titleFr: "Probatoire A – Histoire, sujet type n° 1",
    titleEn: "Probatoire A – History, model paper no. 1",
    durationMin: mockMinutes("PROBATOIRE_A", "HIST", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.RENAISSANCE",
            titleFr: "Exercice 1 – Renaissance et grandes découvertes (9 points)",
            titleEn: "Exercise 1 – Renaissance and the great discoveries (9 marks)",
            stemFr: "On étudie les bouleversements des XVe et XVIe siècles en Europe.",
            stemEn: "We study the upheavals of the 15th and 16th centuries in Europe.",
            questions: [
              num({ d: 2, points: 3, fr: "En quelle année Christophe Colomb atteint-il l'Amérique ?", en: "In which year did Christopher Columbus reach America?", ans: 1492, sFr: ["Colomb traverse l'Atlantique pour le compte de l'Espagne.", "Il atteint l'Amérique en 1492."], sEn: ["Columbus crossed the Atlantic for Spain.", "He reached America in 1492."] }),
              mcq({ d: 2, points: 3, fr: "Quelle invention diffuse largement les idées à la Renaissance ?", en: "Which invention spread ideas widely during the Renaissance?", c: [{ fr: "l'imprimerie", en: "the printing press" }, { fr: "le téléphone", en: "the telephone" }, { fr: "la boussole électronique", en: "the electronic compass" }, { fr: "l'internet", en: "the internet" }], ok: 0, sFr: ["L'imprimerie de Gutenberg (vers 1450) multiplie les livres.", "Elle accélère la diffusion des idées."], sEn: ["Gutenberg's printing press (around 1450) multiplied books.", "It sped up the spread of ideas."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : l'humanisme place l'homme et le savoir au centre des préoccupations.", en: "True or false: humanism puts man and knowledge at the centre of concerns.", ok: true, sFr: ["L'humanisme valorise la raison, l'étude des textes antiques et la dignité humaine.", "L'affirmation est vraie."], sEn: ["Humanism prizes reason, the study of ancient texts and human dignity.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.GUERRES_MONDIALES",
            titleFr: "Situation – L'Afrique dans les guerres mondiales (9 points)",
            titleEn: "Situation – Africa in the world wars (9 marks)",
            stemFr: "En quelques lignes, explique la participation des Africains aux guerres mondiales et une de ses conséquences.",
            stemEn: "In a few lines, explain Africans' part in the world wars and one of its consequences.",
            questions: [
              essay({ d: 2, fr: "Rédige : rôle des tirailleurs et des ressources africaines, et une conséquence (prise de conscience, revendications).", en: "Write: the role of African soldiers and resources, and one consequence (growing awareness, demands).", rubric: grille(3, 4, 2), sFr: ["Des soldats africains combattent et l'Afrique fournit hommes et matières premières.", "Conséquence : la participation nourrit la prise de conscience et les revendications d'après-guerre."], sEn: ["African soldiers fought and Africa supplied men and raw materials.", "Consequence: this participation fed a growing awareness and post-war demands."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-hist-2",
    exam: "PROBATOIRE_A",
    subject: "HIST",
    kind: "PAPER",
    titleFr: "Probatoire A – Histoire, sujet type n° 2",
    titleEn: "Probatoire A – History, model paper no. 2",
    durationMin: mockMinutes("PROBATOIRE_A", "HIST", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.GUERRE_FROIDE",
            titleFr: "Exercice 1 – La guerre froide (9 points)",
            titleEn: "Exercise 1 – The Cold War (9 marks)",
            stemFr: "On étudie l'affrontement entre les deux blocs après 1945.",
            stemEn: "We study the confrontation between the two blocs after 1945.",
            questions: [
              mcq({ d: 1, points: 3, fr: "La guerre froide oppose deux superpuissances. Lesquelles ?", en: "The Cold War opposed two superpowers. Which ones?", c: [{ fr: "les États-Unis et l'URSS", en: "the USA and the USSR" }, { fr: "la France et l'Allemagne", en: "France and Germany" }, { fr: "la Chine et le Japon", en: "China and Japan" }, { fr: "le Brésil et l'Inde", en: "Brazil and India" }], ok: 0, sFr: ["Le bloc de l'Ouest (États-Unis) s'oppose au bloc de l'Est (URSS).", "C'est l'affrontement central de la guerre froide."], sEn: ["The Western bloc (USA) opposed the Eastern bloc (USSR).", "That was the Cold War's central confrontation."] }),
              num({ d: 2, points: 3, fr: "En quelle année le mur de Berlin tombe-t-il ?", en: "In which year did the Berlin Wall fall?", ans: 1989, sFr: ["La chute du mur marque la fin de la division de Berlin.", "Elle a lieu en 1989."], sEn: ["The fall of the Wall marked the end of Berlin's division.", "It happened in 1989."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : la guerre froide est restée un affrontement indirect, sans guerre directe entre les deux grands.", en: "True or false: the Cold War stayed an indirect confrontation, with no direct war between the two giants.", ok: true, sFr: ["Les deux blocs s'affrontaient par pays interposés et par la course aux armements.", "L'affirmation est vraie."], sEn: ["The two blocs clashed through proxy states and the arms race.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.GUERRE_FROIDE",
            titleFr: "Situation – Expliquer la bipolarisation (9 points)",
            titleEn: "Situation – Explaining bipolarisation (9 marks)",
            stemFr: "En quelques lignes, explique ce qu'est la bipolarisation du monde et son effet sur les jeunes États africains.",
            stemEn: "In a few lines, explain what the bipolarisation of the world was and its effect on the young African states.",
            questions: [
              essay({ d: 2, fr: "Rédige : définition de la bipolarisation, et comment les nouveaux États choisissaient un camp ou le non-alignement.", en: "Write: a definition of bipolarisation, and how the new states chose a camp or non-alignment.", rubric: grille(3, 4, 2), sFr: ["Le monde se partage en deux blocs rivaux autour de l'URSS et des États-Unis.", "Beaucoup d'États africains choisissent le non-alignement pour garder leur indépendance."], sEn: ["The world split into two rival blocs around the USSR and the USA.", "Many African states chose non-alignment to keep their independence."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-hist-3",
    exam: "PROBATOIRE_A",
    subject: "HIST",
    kind: "PAPER",
    titleFr: "Probatoire A – Histoire, sujet type n° 3",
    titleEn: "Probatoire A – History, model paper no. 3",
    durationMin: mockMinutes("PROBATOIRE_A", "HIST", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.GUERRES_MONDIALES",
            titleFr: "Exercice 1 – Les deux guerres mondiales (9 points)",
            titleEn: "Exercise 1 – The two world wars (9 marks)",
            stemFr: "On situe les deux grands conflits du XXe siècle.",
            stemEn: "We place the two great conflicts of the 20th century.",
            questions: [
              num({ d: 1, points: 3, fr: "En quelle année commence la Première Guerre mondiale ?", en: "In which year did the First World War begin?", ans: 1914, sFr: ["La Première Guerre mondiale éclate en 1914.", "Elle se termine en 1918."], sEn: ["The First World War broke out in 1914.", "It ended in 1918."] }),
              num({ d: 1, points: 3, fr: "En quelle année se termine la Seconde Guerre mondiale ?", en: "In which year did the Second World War end?", ans: 1945, sFr: ["La Seconde Guerre mondiale commence en 1939.", "Elle se termine en 1945."], sEn: ["The Second World War began in 1939.", "It ended in 1945."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : l'ONU est créée après la Seconde Guerre mondiale pour maintenir la paix.", en: "True or false: the UN was created after the Second World War to keep peace.", ok: true, sFr: ["L'ONU est fondée en 1945.", "Son but est le maintien de la paix : l'affirmation est vraie."], sEn: ["The UN was founded in 1945.", "Its aim is keeping peace: the statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.RENAISSANCE",
            titleFr: "Situation – L'ouverture du monde (9 points)",
            titleEn: "Situation – The opening of the world (9 marks)",
            stemFr: "En quelques lignes, explique comment les grandes découvertes ont transformé les échanges entre les continents.",
            stemEn: "In a few lines, explain how the great discoveries transformed exchanges between continents.",
            questions: [
              essay({ d: 2, fr: "Rédige : nouvelles routes maritimes, échanges de produits, et une conséquence négative (traite, domination).", en: "Write: new sea routes, exchange of products, and one negative consequence (slave trade, domination).", rubric: grille(3, 4, 2), sFr: ["Les découvertes ouvrent des routes vers l'Amérique et l'Asie et multiplient les échanges.", "Mais elles ouvrent aussi la traite et la domination coloniale."], sEn: ["The discoveries opened routes to America and Asia and multiplied exchanges.", "But they also opened the slave trade and colonial domination."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire A – Géographie, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-probatoire_a-geo-1",
    exam: "PROBATOIRE_A",
    subject: "GEO",
    kind: "PAPER",
    titleFr: "Probatoire A – Géographie, sujet type n° 1",
    titleEn: "Probatoire A – Geography, model paper no. 1",
    durationMin: mockMinutes("PROBATOIRE_A", "GEO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.POPULATION",
            titleFr: "Exercice 1 – Population et croissance (9 points)",
            titleEn: "Exercise 1 – Population and growth (9 marks)",
            stemFr: "On étudie les dynamiques de la population.",
            stemEn: "We study population dynamics.",
            questions: [
              mcq({ d: 2, points: 3, fr: "Le taux d'accroissement naturel se calcule à partir :", en: "The natural growth rate is computed from:", c: [{ fr: "des naissances et des décès", en: "births and deaths" }, { fr: "des importations et exportations", en: "imports and exports" }, { fr: "des pluies et des sécheresses", en: "rains and droughts" }, { fr: "des routes et des ports", en: "roads and ports" }], ok: 0, sFr: ["L'accroissement naturel = natalité − mortalité.", "Il ne tient pas compte des migrations."], sEn: ["Natural growth = birth rate − death rate.", "It ignores migration."] }),
              num({ d: 2, points: 3, fr: "Si une ville compte 30 naissances et 10 décès pour 1 000 habitants, quel est le taux d'accroissement naturel, en pour mille ?", en: "If a town has 30 births and 10 deaths per 1,000 inhabitants, what is the natural growth rate, per thousand?", ans: 20, sFr: ["Accroissement naturel = 30 − 10.", "Soit 20 pour mille."], sEn: ["Natural growth = 30 − 10.", "That is 20 per thousand."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : l'exode rural accroît la population des villes.", en: "True or false: rural exodus increases the population of towns.", ok: true, sFr: ["L'exode rural déplace des habitants des campagnes vers les villes.", "Il augmente la population urbaine : vrai."], sEn: ["Rural exodus moves people from the countryside to towns.", "It raises the urban population: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.MONDIALISATION",
            titleFr: "Situation – S'insérer dans la mondialisation (9 points)",
            titleEn: "Situation – Entering globalisation (9 marks)",
            stemFr: "En quelques lignes, explique un avantage et une difficulté pour un pays africain qui veut participer au commerce mondial.",
            stemEn: "In a few lines, explain one advantage and one difficulty for an African country seeking to join world trade.",
            questions: [
              essay({ d: 2, fr: "Rédige : un avantage (débouchés, investissements) et une difficulté (concurrence, dépendance).", en: "Write: one advantage (markets, investment) and one difficulty (competition, dependence).", rubric: grille(3, 4, 2), sFr: ["Avantage : accès à de nouveaux marchés et à des capitaux étrangers.", "Difficulté : concurrence des produits importés et dépendance aux cours mondiaux."], sEn: ["Advantage: access to new markets and foreign capital.", "Difficulty: competition from imports and dependence on world prices."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-geo-2",
    exam: "PROBATOIRE_A",
    subject: "GEO",
    kind: "PAPER",
    titleFr: "Probatoire A – Géographie, sujet type n° 2",
    titleEn: "Probatoire A – Geography, model paper no. 2",
    durationMin: mockMinutes("PROBATOIRE_A", "GEO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.MONDIALISATION",
            titleFr: "Exercice 1 – Industrie, échanges et mondialisation (9 points)",
            titleEn: "Exercise 1 – Industry, trade and globalisation (9 marks)",
            stemFr: "On étudie l'organisation des échanges mondiaux.",
            stemEn: "We study the organisation of world trade.",
            questions: [
              mcq({ d: 2, points: 3, fr: "La mondialisation désigne surtout :", en: "Globalisation refers chiefly to:", c: [{ fr: "l'intensification des échanges à l'échelle du monde", en: "the intensification of exchanges on a world scale" }, { fr: "la fermeture des frontières", en: "the closing of borders" }, { fr: "la fin du commerce", en: "the end of trade" }, { fr: "l'interdiction des transports", en: "the ban on transport" }], ok: 0, sFr: ["La mondialisation relie les économies par les flux de marchandises, de capitaux et d'informations.", "C'est une intensification des échanges mondiaux."], sEn: ["Globalisation links economies through flows of goods, capital and information.", "It is an intensification of world exchanges."] }),
              mcq({ d: 2, points: 3, fr: "Quel acteur joue un rôle central dans la mondialisation ?", en: "Which actor plays a central role in globalisation?", c: [{ fr: "les firmes multinationales", en: "multinational firms" }, { fr: "les villages isolés", en: "isolated villages" }, { fr: "les marchés hebdomadaires locaux", en: "local weekly markets" }, { fr: "les écoles primaires", en: "primary schools" }], ok: 0, sFr: ["Les firmes multinationales organisent production et échanges à l'échelle mondiale.", "Elles sont des acteurs majeurs."], sEn: ["Multinational firms organise production and trade worldwide.", "They are major actors."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : les transports et les télécommunications ont favorisé la mondialisation.", en: "True or false: transport and telecommunications fostered globalisation.", ok: true, sFr: ["Conteneurs, avions et internet accélèrent les échanges.", "L'affirmation est vraie."], sEn: ["Containers, planes and the internet speed up exchanges.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.POPULATION",
            titleFr: "Situation – Gérer une forte croissance urbaine (9 points)",
            titleEn: "Situation – Managing fast urban growth (9 marks)",
            stemFr: "Douala croît très vite. En quelques lignes, explique deux problèmes liés à cette croissance et une solution.",
            stemEn: "Douala is growing very fast. In a few lines, explain two problems linked to this growth and one solution.",
            questions: [
              essay({ d: 2, fr: "Rédige : deux problèmes (logement, transport, assainissement) et une solution (urbanisme, transports publics).", en: "Write: two problems (housing, transport, sanitation) and one solution (urban planning, public transport).", rubric: grille(3, 4, 2), sFr: ["Problèmes : quartiers précaires et embouteillages dus à l'afflux de population.", "Solution : planifier l'urbanisme et développer les transports en commun."], sEn: ["Problems: informal settlements and traffic jams caused by the inflow of people.", "Solution: plan urban growth and develop public transport."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-geo-3",
    exam: "PROBATOIRE_A",
    subject: "GEO",
    kind: "PAPER",
    titleFr: "Probatoire A – Géographie, sujet type n° 3",
    titleEn: "Probatoire A – Geography, model paper no. 3",
    durationMin: mockMinutes("PROBATOIRE_A", "GEO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.CARTO",
            titleFr: "Exercice 1 – Lecture de documents géographiques (9 points)",
            titleEn: "Exercise 1 – Reading geographical documents (9 marks)",
            stemFr: "On révise les outils de lecture d'une carte (sans document joint).",
            stemEn: "We revise the tools for reading a map (with no document attached).",
            questions: [
              mcq({ d: 1, points: 3, fr: "À quoi sert l'échelle d'une carte ?", en: "What is the scale of a map for?", c: [{ fr: "à convertir une distance sur la carte en distance réelle", en: "to convert a map distance into a real distance" }, { fr: "à colorer les reliefs", en: "to colour the relief" }, { fr: "à indiquer la date", en: "to show the date" }, { fr: "à écrire le titre", en: "to write the title" }], ok: 0, sFr: ["L'échelle donne le rapport entre la carte et la réalité.", "Elle permet de calculer les distances réelles."], sEn: ["The scale gives the ratio between map and reality.", "It lets you compute real distances."] }),
              num({ d: 2, points: 3, fr: "Sur une carte à l'échelle 1/100 000, 2 cm représentent combien de kilomètres réels ?", en: "On a 1:100,000 map, how many real kilometres do 2 cm represent?", ans: 2, sFr: ["1 cm sur la carte = 100 000 cm = 1 km.", "2 cm représentent donc 2 km."], sEn: ["1 cm on the map = 100,000 cm = 1 km.", "So 2 cm represent 2 km."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : une légende explique les symboles employés sur une carte.", en: "True or false: a key explains the symbols used on a map.", ok: true, sFr: ["La légende donne le sens des couleurs et des figurés.", "L'affirmation est vraie."], sEn: ["The key gives the meaning of colours and symbols.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.MONDIALISATION",
            titleFr: "Situation – Transformer sur place (9 points)",
            titleEn: "Situation – Processing locally (9 marks)",
            stemFr: "En quelques lignes, explique pourquoi transformer le cacao au Cameroun plutôt que l'exporter brut serait un atout.",
            stemEn: "In a few lines, explain why processing cocoa in Cameroon rather than exporting it raw would be an asset.",
            questions: [
              essay({ d: 2, fr: "Rédige : valeur ajoutée, emplois locaux, et une difficulté à surmonter (énergie, financement).", en: "Write: added value, local jobs, and one difficulty to overcome (energy, financing).", rubric: grille(3, 4, 2), sFr: ["Transformer crée de la valeur ajoutée et des emplois au lieu d'exporter la matière brute.", "Difficulté : il faut de l'énergie fiable et des financements pour les usines."], sEn: ["Processing creates added value and jobs instead of exporting raw material.", "Difficulty: reliable energy and financing are needed for factories."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire A – ECM, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-probatoire_a-ecm-1",
    exam: "PROBATOIRE_A",
    subject: "ECM",
    kind: "PAPER",
    titleFr: "Probatoire A – Éducation à la citoyenneté et à la morale, sujet type n° 1",
    titleEn: "Probatoire A – Citizenship and moral education, model paper no. 1",
    durationMin: mockMinutes("PROBATOIRE_A", "ECM", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.INSTITUTIONS",
            titleFr: "Exercice 1 – Les institutions de la République (9 points)",
            titleEn: "Exercise 1 – The institutions of the Republic (9 marks)",
            stemFr: "On révise la séparation des pouvoirs.",
            stemEn: "We revise the separation of powers.",
            questions: [
              mcq({ d: 2, points: 3, fr: "La séparation des pouvoirs distingue trois pouvoirs. Lesquels ?", en: "The separation of powers distinguishes three powers. Which ones?", c: [{ fr: "exécutif, législatif, judiciaire", en: "executive, legislative, judicial" }, { fr: "militaire, religieux, économique", en: "military, religious, economic" }, { fr: "local, régional, national", en: "local, regional, national" }, { fr: "public, privé, associatif", en: "public, private, voluntary" }], ok: 0, sFr: ["Montesquieu distingue exécutif, législatif et judiciaire.", "Cette séparation protège les libertés."], sEn: ["Montesquieu distinguished executive, legislative and judicial.", "This separation protects freedoms."] }),
              mcq({ d: 2, points: 3, fr: "Quel pouvoir vote les lois ?", en: "Which power votes the laws?", c: [{ fr: "le pouvoir législatif", en: "the legislative power" }, { fr: "le pouvoir exécutif", en: "the executive power" }, { fr: "le pouvoir judiciaire", en: "the judicial power" }, { fr: "le pouvoir militaire", en: "the military power" }], ok: 0, sFr: ["Le Parlement (Assemblée et Sénat) vote les lois.", "C'est le pouvoir législatif."], sEn: ["Parliament (Assembly and Senate) votes the laws.", "That is the legislative power."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : l'indépendance de la justice protège le citoyen de l'arbitraire.", en: "True or false: an independent judiciary protects the citizen from arbitrary rule.", ok: true, sFr: ["Un juge indépendant peut trancher sans subir de pression.", "L'affirmation est vraie."], sEn: ["An independent judge can rule without pressure.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.MEDIAS",
            titleFr: "Situation – S'informer avec esprit critique (9 points)",
            titleEn: "Situation – Being a critical news consumer (9 marks)",
            stemFr: "Une rumeur circule sur les réseaux sociaux. En quelques lignes, explique le rôle des médias et comment vérifier une information.",
            stemEn: "A rumour spreads on social media. In a few lines, explain the role of the media and how to check information.",
            questions: [
              essay({ d: 2, fr: "Rédige : rôle d'information des médias, danger des fausses nouvelles, deux réflexes de vérification.", en: "Write: the media's information role, the danger of fake news, two checking habits.", rubric: grille(3, 4, 2), sFr: ["Les médias informent et permettent le débat, mais peuvent diffuser de fausses nouvelles.", "Vérifier : croiser plusieurs sources fiables, se méfier des messages non signés."], sEn: ["The media inform and enable debate but can spread fake news.", "Checking: cross several reliable sources, distrust unsigned messages."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-ecm-2",
    exam: "PROBATOIRE_A",
    subject: "ECM",
    kind: "PAPER",
    titleFr: "Probatoire A – Éducation à la citoyenneté et à la morale, sujet type n° 2",
    titleEn: "Probatoire A – Citizenship and moral education, model paper no. 2",
    durationMin: mockMinutes("PROBATOIRE_A", "ECM", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.ELECTIONS",
            titleFr: "Exercice 1 – Élections et démocratie (9 points)",
            titleEn: "Exercise 1 – Elections and democracy (9 marks)",
            stemFr: "On révise le processus électoral.",
            stemEn: "We revise the electoral process.",
            questions: [
              mcq({ d: 2, points: 3, fr: "Qu'est-ce que le suffrage universel ?", en: "What is universal suffrage?", c: [{ fr: "le droit de vote reconnu à tous les citoyens majeurs", en: "the right to vote granted to all adult citizens" }, { fr: "le vote réservé aux riches", en: "voting reserved to the rich" }, { fr: "le vote des seuls fonctionnaires", en: "voting by civil servants only" }, { fr: "un vote tiré au sort", en: "a vote drawn by lot" }], ok: 0, sFr: ["Le suffrage universel reconnaît à chaque citoyen majeur une voix.", "Il s'oppose au suffrage censitaire."], sEn: ["Universal suffrage grants each adult citizen one vote.", "It is opposed to suffrage limited by wealth."] }),
              mcq({ d: 1, points: 3, fr: "Quel organe organise les élections au Cameroun ?", en: "Which body organises elections in Cameroon?", c: [{ fr: "ELECAM", en: "ELECAM" }, { fr: "la mairie seule", en: "the town hall alone" }, { fr: "l'armée", en: "the army" }, { fr: "une entreprise privée", en: "a private company" }], ok: 0, sFr: ["Elections Cameroon (ELECAM) organise et supervise les scrutins.", "C'est l'organe de gestion des élections."], sEn: ["Elections Cameroon (ELECAM) organises and oversees the polls.", "It is the election-management body."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : s'abstenir massivement affaiblit la représentativité des élus.", en: "True or false: mass abstention weakens the representativeness of those elected.", ok: true, sFr: ["Moins il y a de votants, moins les élus représentent la population.", "L'affirmation est vraie."], sEn: ["The fewer voters, the less the elected represent the people.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.DECENTRALISATION",
            titleFr: "Situation – La région et le citoyen (9 points)",
            titleEn: "Situation – The region and the citizen (9 marks)",
            stemFr: "En quelques lignes, explique ce qu'apporte la décentralisation au développement local et un rôle du citoyen.",
            stemEn: "In a few lines, explain what decentralisation brings to local development and one role of the citizen.",
            questions: [
              essay({ d: 2, fr: "Rédige : transfert de compétences aux collectivités, un bénéfice local, et une façon de participer.", en: "Write: transfer of powers to local authorities, one local benefit, and one way to take part.", rubric: grille(3, 4, 2), sFr: ["La décentralisation rapproche les décisions des besoins (routes, eau, écoles).", "Le citoyen participe en votant et en suivant les projets de sa commune."], sEn: ["Decentralisation brings decisions closer to needs (roads, water, schools).", "The citizen takes part by voting and following council projects."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-ecm-3",
    exam: "PROBATOIRE_A",
    subject: "ECM",
    kind: "PAPER",
    titleFr: "Probatoire A – Éducation à la citoyenneté et à la morale, sujet type n° 3",
    titleEn: "Probatoire A – Citizenship and moral education, model paper no. 3",
    durationMin: mockMinutes("PROBATOIRE_A", "ECM", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.DROITS",
            titleFr: "Exercice 1 – Droits de l'homme et du citoyen (9 points)",
            titleEn: "Exercise 1 – Human and citizens' rights (9 marks)",
            stemFr: "On révise les droits et devoirs.",
            stemEn: "We revise rights and duties.",
            questions: [
              mcq({ d: 2, points: 3, fr: "Les droits de l'homme sont dits universels parce qu'ils :", en: "Human rights are called universal because they:", c: [{ fr: "appartiennent à toute personne sans distinction", en: "belong to every person without distinction" }, { fr: "ne concernent qu'un pays", en: "concern only one country" }, { fr: "s'achètent", en: "can be bought" }, { fr: "dépendent de l'âge", en: "depend on age" }], ok: 0, sFr: ["L'universalité signifie qu'ils valent pour tous les êtres humains.", "Sans distinction d'origine, de sexe ou de religion."], sEn: ["Universality means they apply to all human beings.", "Without distinction of origin, sex or religion."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : la liberté d'expression autorise à diffamer autrui.", en: "True or false: freedom of expression allows one to defame others.", ok: false, sFr: ["La liberté d'expression a pour limite le respect d'autrui et de la loi.", "La diffamation reste interdite : l'affirmation est fausse."], sEn: ["Freedom of expression is limited by respect for others and the law.", "Defamation remains forbidden: the statement is false."] }),
              mcq({ d: 1, points: 3, fr: "Lequel est un devoir citoyen essentiel ?", en: "Which is an essential civic duty?", c: [{ fr: "respecter la loi", en: "obeying the law" }, { fr: "ignorer les autres", en: "ignoring others" }, { fr: "fuir l'impôt", en: "dodging tax" }, { fr: "détruire les biens publics", en: "destroying public property" }], ok: 0, sFr: ["Respecter la loi garantit la vie commune.", "C'est un devoir citoyen essentiel."], sEn: ["Obeying the law secures common life.", "It is an essential civic duty."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.ENVIRONNEMENT",
            titleFr: "Situation – Développement durable (9 points)",
            titleEn: "Situation – Sustainable development (9 marks)",
            stemFr: "En quelques lignes, explique ce qu'est le développement durable et deux gestes concrets pour un lycéen.",
            stemEn: "In a few lines, explain what sustainable development is and two concrete actions for a secondary pupil.",
            questions: [
              essay({ d: 2, fr: "Rédige : définition (répondre aux besoins sans compromettre l'avenir), deux gestes (économiser l'eau, planter, trier).", en: "Write: a definition (meeting needs without harming the future), two actions (saving water, planting, sorting).", rubric: grille(3, 4, 2), sFr: ["Le développement durable concilie besoins présents et préservation pour les générations futures.", "Gestes : économiser l'eau et l'électricité, planter des arbres, trier les déchets."], sEn: ["Sustainable development reconciles present needs with preservation for future generations.", "Actions: save water and electricity, plant trees, sort waste."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire A – Anglais, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-probatoire_a-ang-1",
    exam: "PROBATOIRE_A",
    subject: "ANG",
    kind: "PAPER",
    titleFr: "Probatoire A – Anglais, sujet type n° 1",
    titleEn: "Probatoire A – English, model paper no. 1",
    durationMin: mockMinutes("PROBATOIRE_A", "ANG", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (12 points)",
        titleEn: "Part A – Assessment of resources (12 marks)",
        blocks: [
          {
            topic: "FL.ANG.TENSES",
            titleFr: "Exercice 1 – Temps et aspects (12 points)",
            titleEn: "Exercise 1 – Tenses and aspects (12 marks)",
            stemFr: "Choisis la forme correcte.",
            stemEn: "Choose the correct form.",
            questions: [
              mcq({ d: 2, points: 4, fr: "« By the time we arrived, the match ___ already ___. »", en: "'By the time we arrived, the match ___ already ___.'", c: [{ fr: "had … started", en: "had … started" }, { fr: "has … started", en: "has … started" }, { fr: "will … start", en: "will … start" }, { fr: "is … starting", en: "is … starting" }], ok: 0, sFr: ["Une action antérieure à un passé exige le past perfect.", "« had already started »."], sEn: ["An action before another past action needs the past perfect.", "'had already started'."] }),
              mcq({ d: 2, points: 4, fr: "« She ___ in Yaoundé since 2019. »", en: "'She ___ in Yaoundé since 2019.'", c: [{ fr: "has lived", en: "has lived" }, { fr: "lives", en: "lives" }, { fr: "lived", en: "lived" }, { fr: "is living", en: "is living" }], ok: 0, sFr: ["« since » + point de départ → present perfect.", "« has lived »."], sEn: ["'since' + a starting point → present perfect.", "'has lived'."] }),
              tf({ d: 1, points: 4, fr: "True or false: 'They are watching a film now' is in the present continuous.", en: "True or false: 'They are watching a film now' is in the present continuous.", ok: true, sFr: ["« be + V-ing » et « now » marquent le présent continu.", "L'affirmation est vraie."], sEn: ["'be + V-ing' and 'now' mark the present continuous.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (8 points)",
        titleEn: "Part B – Assessment of skills (8 marks)",
        blocks: [
          {
            topic: "FL.ANG.COMPOSITION",
            titleFr: "Composition – Essay (8 points)",
            titleEn: "Composition – Essay (8 marks)",
            stemFr: "Write a short essay (about 20 lines): 'Should secondary schools teach pupils how to farm?' Give your opinion with reasons.",
            stemEn: "Write a short essay (about 20 lines): 'Should secondary schools teach pupils how to farm?' Give your opinion with reasons.",
            questions: [
              essay({ d: 3, fr: "Rédige l'essai en anglais : introduction, deux arguments, une objection, conclusion.", en: "Write the essay in English: introduction, two arguments, one counter-point, conclusion.", rubric: grille(2, 4, 2), sFr: ["Thèse claire soutenue par deux arguments et une objection traitée.", "Langue correcte, connecteurs logiques, orthographe soignée."], sEn: ["A clear thesis supported by two arguments and one counter-point addressed.", "Correct language, logical connectors, careful spelling."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-ang-2",
    exam: "PROBATOIRE_A",
    subject: "ANG",
    kind: "PAPER",
    titleFr: "Probatoire A – Anglais, sujet type n° 2",
    titleEn: "Probatoire A – English, model paper no. 2",
    durationMin: mockMinutes("PROBATOIRE_A", "ANG", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (12 points)",
        titleEn: "Part A – Assessment of resources (12 marks)",
        blocks: [
          {
            topic: "FL.ANG.CLAUSES",
            titleFr: "Exercice 1 – Relatives et conditionnelles (12 points)",
            titleEn: "Exercise 1 – Relative and conditional clauses (12 marks)",
            stemFr: "Choisis la forme correcte.",
            stemEn: "Choose the correct form.",
            questions: [
              mcq({ d: 2, points: 4, fr: "« The teacher ___ helped me lives in Bamenda. »", en: "'The teacher ___ helped me lives in Bamenda.'", c: [{ fr: "who", en: "who" }, { fr: "which", en: "which" }, { fr: "whose", en: "whose" }, { fr: "where", en: "where" }], ok: 0, sFr: ["Le pronom relatif sujet pour une personne est « who ».", "« which » renvoie à une chose."], sEn: ["The subject relative pronoun for a person is 'who'.", "'which' refers to a thing."] }),
              mcq({ d: 2, points: 4, fr: "« If it ___ tomorrow, we will stay at home. »", en: "'If it ___ tomorrow, we will stay at home.'", c: [{ fr: "rains", en: "rains" }, { fr: "will rain", en: "will rain" }, { fr: "rained", en: "rained" }, { fr: "would rain", en: "would rain" }], ok: 0, sFr: ["Conditionnel de type 1 : « if + présent, will + base ».", "On écrit « if it rains »."], sEn: ["First conditional: 'if + present, will + base'.", "We write 'if it rains'."] }),
              tf({ d: 2, points: 4, fr: "True or false: in 'the house where I was born', 'where' refers to a place.", en: "True or false: in 'the house where I was born', 'where' refers to a place.", ok: true, sFr: ["« where » est un relatif de lieu.", "L'affirmation est vraie."], sEn: ["'where' is a relative of place.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (8 points)",
        titleEn: "Part B – Assessment of skills (8 marks)",
        blocks: [
          {
            topic: "FL.ANG.COMPOSITION",
            titleFr: "Composition – Formal letter (8 points)",
            titleEn: "Composition – Formal letter (8 marks)",
            stemFr: "Write a formal letter (about 20 lines) to a local radio station asking it to create a programme for students.",
            stemEn: "Write a formal letter (about 20 lines) to a local radio station asking it to create a programme for students.",
            questions: [
              essay({ d: 3, fr: "Rédige la lettre en anglais : en-tête, demande claire, deux arguments, formule de clôture.", en: "Write the letter in English: heading, clear request, two arguments, closing formula.", rubric: grille(2, 4, 2), sFr: ["Format de lettre formelle respecté et registre adapté.", "Demande claire appuyée par deux arguments."], sEn: ["Formal-letter format respected and an appropriate register.", "A clear request supported by two arguments."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-probatoire_a-ang-3",
    exam: "PROBATOIRE_A",
    subject: "ANG",
    kind: "PAPER",
    titleFr: "Probatoire A – Anglais, sujet type n° 3",
    titleEn: "Probatoire A – English, model paper no. 3",
    durationMin: mockMinutes("PROBATOIRE_A", "ANG", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (12 points)",
        titleEn: "Part A – Assessment of resources (12 marks)",
        blocks: [
          {
            topic: "FL.ANG.STRUCTURES",
            titleFr: "Exercice 1 – Passif et discours indirect (12 points)",
            titleEn: "Exercise 1 – Passive and reported speech (12 marks)",
            stemFr: "Transforme ou choisis la forme correcte.",
            stemEn: "Transform or choose the correct form.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Passive form of 'They build the road': ", en: "Passive form of 'They build the road':", c: [{ fr: "The road is built.", en: "The road is built." }, { fr: "The road builds.", en: "The road builds." }, { fr: "The road has build.", en: "The road has build." }, { fr: "The road building.", en: "The road building." }], ok: 0, sFr: ["Passif présent : be + participe passé.", "« The road is built »."], sEn: ["Present passive: be + past participle.", "'The road is built'."] }),
              mcq({ d: 2, points: 4, fr: "Reported speech of: She said, 'I am tired.'", en: "Reported speech of: She said, 'I am tired.'", c: [{ fr: "She said that she was tired.", en: "She said that she was tired." }, { fr: "She said that I am tired.", en: "She said that I am tired." }, { fr: "She says she is tired.", en: "She says she is tired." }, { fr: "She said she is tired now.", en: "She said she is tired now." }], ok: 0, sFr: ["Au discours indirect, « am » recule à « was » et « I » devient « she ».", "« She said that she was tired »."], sEn: ["In reported speech, 'am' backshifts to 'was' and 'I' becomes 'she'.", "'She said that she was tired'."] }),
              tf({ d: 2, points: 4, fr: "True or false: a question tag for 'You are a student' is ', aren't you?'", en: "True or false: a question tag for 'You are a student' is ', aren't you?'", ok: true, sFr: ["Un énoncé affirmatif prend un tag négatif.", "« aren't you? » convient : l'affirmation est vraie."], sEn: ["A positive statement takes a negative tag.", "'aren't you?' fits: the statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (8 points)",
        titleEn: "Part B – Assessment of skills (8 marks)",
        blocks: [
          {
            topic: "FL.ANG.COMPOSITION",
            titleFr: "Composition – Narrative (8 points)",
            titleEn: "Composition – Narrative (8 marks)",
            stemFr: "Write a short story (about 20 lines) that ends with the sentence: 'That day, I understood the value of friendship.'",
            stemEn: "Write a short story (about 20 lines) that ends with the sentence: 'That day, I understood the value of friendship.'",
            questions: [
              essay({ d: 3, fr: "Rédige le récit en anglais : situation initiale, événement, dénouement menant à la phrase imposée.", en: "Write the story in English: an opening situation, an event, a resolution leading to the required sentence.", rubric: grille(2, 4, 2), sFr: ["Récit cohérent se terminant par la phrase imposée.", "Emploi correct des temps du passé et de connecteurs narratifs."], sEn: ["A coherent story ending with the required sentence.", "Correct use of past tenses and narrative connectors."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ════════════════════════════════════ BACCALAURÉAT A ════════════════════════════════════
  // ───────────────────────────── BAC A – Langue française, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bac_a-fr-1",
    exam: "BAC_A",
    subject: "FR",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Langue française, sujet type n° 1",
    titleEn: "Baccalaureate A – French language, model paper no. 1",
    durationMin: mockMinutes("BAC_A", "FR", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (10 points)",
        titleEn: "Part A – Assessment of resources (10 marks)",
        blocks: [
          {
            topic: "FL.FR.MORPHOSYNTAXE",
            titleFr: "Exercice 1 – Analyse grammaticale (10 points)",
            titleEn: "Exercise 1 – Grammatical analysis (10 marks)",
            stemFr: "On analyse la langue d'énoncés variés.",
            stemEn: "We analyse the language of varied statements.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Dans « Il parle comme s'il savait tout », la subordonnée exprime :", en: "In 'He speaks as if he knew everything', the clause expresses:", c: [{ fr: "la comparaison hypothétique", en: "hypothetical comparison" }, { fr: "la cause", en: "cause" }, { fr: "la conséquence", en: "consequence" }, { fr: "le but", en: "purpose" }], ok: 0, sFr: ["« comme si » introduit une comparaison hypothétique.", "Le verbe est à l'imparfait de l'irréel."], sEn: ["'as if' introduces a hypothetical comparison.", "The verb is in the imperfect of the unreal."] }),
              mcq({ d: 2, points: 3, fr: "« Travaille, afin que tu réussisses. » Le mode du verbe « réussisses » est :", en: "'Work, so that you may succeed.' The mood of 'succeed' is:", c: [{ fr: "le subjonctif", en: "the subjunctive" }, { fr: "l'indicatif", en: "the indicative" }, { fr: "le conditionnel", en: "the conditional" }, { fr: "l'impératif", en: "the imperative" }], ok: 0, sFr: ["« afin que » exige le subjonctif.", "« réussisses » est au subjonctif présent."], sEn: ["'so that' requires the subjunctive.", "'succeed' is in the present subjunctive."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : dans « La route étant coupée, nous avons rebroussé chemin », la première partie est une proposition participiale.", en: "True or false: in 'The road being cut off, we turned back', the first part is a participial clause.", ok: true, sFr: ["« La route étant coupée » a un sujet propre et un participe.", "C'est une proposition participiale : vrai."], sEn: ["'The road being cut off' has its own subject and a participle.", "It is a participial clause: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (10 points)",
        titleEn: "Part B – Assessment of skills (10 marks)",
        blocks: [
          {
            topic: "FL.FR.STYLISTIQUE",
            titleFr: "Production écrite – Texte argumentatif stylisé (10 points)",
            titleEn: "Writing task – Stylised argumentative text (10 marks)",
            stemFr: "Rédige un texte argumentatif (environ 25 lignes) sur l'importance de la lecture, en employant au moins une anaphore et une gradation.",
            stemEn: "Write an argumentative text (about 25 lines) on the importance of reading, using at least one anaphora and one climax.",
            questions: [
              essay({ d: 3, fr: "Rédige le texte : thèse claire, arguments, et emploi maîtrisé d'une anaphore et d'une gradation (souligne-les).", en: "Write the text: a clear thesis, arguments, and a controlled use of an anaphora and a climax (underline them).", rubric: grille(3, 4, 3), sFr: ["Thèse défendue par des arguments ordonnés.", "Anaphore (répétition en tête de phrases) et gradation correctement employées."], sEn: ["A thesis defended by ordered arguments.", "An anaphora (repetition at the start of clauses) and a climax correctly used."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-fr-2",
    exam: "BAC_A",
    subject: "FR",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Langue française, sujet type n° 2",
    titleEn: "Baccalaureate A – French language, model paper no. 2",
    durationMin: mockMinutes("BAC_A", "FR", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (10 points)",
        titleEn: "Part A – Assessment of resources (10 marks)",
        blocks: [
          {
            topic: "FL.FR.COMMUNICATION",
            titleFr: "Exercice 1 – Énonciation et niveaux de langue (10 points)",
            titleEn: "Exercise 1 – Enunciation and registers (10 marks)",
            stemFr: "On étudie l'adaptation du message à la situation.",
            stemEn: "We study how a message adapts to its situation.",
            questions: [
              mcq({ d: 2, points: 4, fr: "« Veuillez agréer mes salutations distinguées » relève du registre :", en: "'Please accept my distinguished greetings' belongs to the register:", c: [{ fr: "soutenu", en: "formal" }, { fr: "familier", en: "informal" }, { fr: "argotique", en: "slang" }, { fr: "enfantin", en: "childish" }], ok: 0, sFr: ["La formule est une marque du registre soutenu, propre à la correspondance officielle.", "Elle convient à une lettre administrative."], sEn: ["The phrase marks the formal register used in official correspondence.", "It suits an administrative letter."] }),
              mcq({ d: 1, points: 3, fr: "Dans un dialogue, qui est l'émetteur ?", en: "In a dialogue, who is the sender?", c: [{ fr: "celui qui produit le message", en: "the one who produces the message" }, { fr: "celui qui reçoit le message", en: "the one who receives the message" }, { fr: "le canal", en: "the channel" }, { fr: "le code", en: "the code" }], ok: 0, sFr: ["L'émetteur est l'auteur du message.", "Le récepteur le reçoit."], sEn: ["The sender is the author of the message.", "The receiver gets it."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : un même locuteur peut changer de registre selon son interlocuteur.", en: "True or false: the same speaker can change register depending on the person addressed.", ok: true, sFr: ["On adapte sa langue à la situation et à l'interlocuteur.", "L'affirmation est vraie."], sEn: ["One adapts one's language to the situation and the addressee.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (10 points)",
        titleEn: "Part B – Assessment of skills (10 marks)",
        blocks: [
          {
            topic: "FL.FR.COMMUNICATION",
            titleFr: "Production écrite – Discours (10 points)",
            titleEn: "Writing task – Speech (10 marks)",
            stemFr: "Tu es délégué de classe. Rédige un bref discours (environ 25 lignes) pour encourager tes camarades à préparer sereinement l'examen.",
            stemEn: "You are the class representative. Write a short speech (about 25 lines) to encourage your classmates to prepare calmly for the exam.",
            questions: [
              essay({ d: 2, fr: "Rédige le discours : apostrophe à l'auditoire, deux conseils, une formule mobilisatrice finale.", en: "Write the speech: address to the audience, two pieces of advice, a final rallying phrase.", rubric: grille(3, 4, 3), sFr: ["Adapter le registre à un discours oral destiné à des camarades.", "Deux conseils concrets et une conclusion mobilisatrice."], sEn: ["Adapt the register to a spoken speech for classmates.", "Two concrete pieces of advice and a rallying conclusion."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-fr-3",
    exam: "BAC_A",
    subject: "FR",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Langue française, sujet type n° 3",
    titleEn: "Baccalaureate A – French language, model paper no. 3",
    durationMin: mockMinutes("BAC_A", "FR", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (10 points)",
        titleEn: "Part A – Assessment of resources (10 marks)",
        blocks: [
          {
            topic: "FL.FR.STYLISTIQUE",
            titleFr: "Exercice 1 – Figures et effets de style (10 points)",
            titleEn: "Exercise 1 – Figures and stylistic effects (10 marks)",
            stemFr: "On identifie des figures de style.",
            stemEn: "We identify figures of speech.",
            questions: [
              mcq({ d: 2, points: 4, fr: "« Paris tremble » pour dire « les habitants de Paris tremblent » est :", en: "'Paris trembles' to mean 'the people of Paris tremble' is:", c: [{ fr: "une métonymie", en: "a metonymy" }, { fr: "une hyperbole", en: "a hyperbole" }, { fr: "une litote", en: "a litotes" }, { fr: "une antithèse", en: "an antithesis" }], ok: 0, sFr: ["Nommer le lieu pour les habitants est une métonymie.", "Le contenant désigne le contenu."], sEn: ["Naming the place for its people is a metonymy.", "The container stands for the contents."] }),
              mcq({ d: 2, points: 3, fr: "« Cette obscure clarté » est :", en: "'That dark brightness' is:", c: [{ fr: "un oxymore", en: "an oxymoron" }, { fr: "une métaphore", en: "a metaphor" }, { fr: "une anaphore", en: "an anaphora" }, { fr: "une comparaison", en: "a simile" }], ok: 0, sFr: ["Deux termes contradictoires réunis forment un oxymore.", "« obscure clarté » en est un."], sEn: ["Two contradictory terms joined form an oxymoron.", "'dark brightness' is one."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : l'antithèse oppose deux idées pour les mettre en relief.", en: "True or false: antithesis opposes two ideas to highlight them.", ok: true, sFr: ["L'antithèse rapproche des termes opposés (« ombre » / « lumière »).", "L'affirmation est vraie."], sEn: ["Antithesis brings opposite terms together ('shadow' / 'light').", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (10 points)",
        titleEn: "Part B – Assessment of skills (10 marks)",
        blocks: [
          {
            topic: "FL.FR.MORPHOSYNTAXE",
            titleFr: "Production écrite – Portrait (10 points)",
            titleEn: "Writing task – Portrait (10 marks)",
            stemFr: "Rédige le portrait (environ 25 lignes) d'une personne que tu admires, en soignant l'emploi des temps et des subordonnées relatives.",
            stemEn: "Write a portrait (about 25 lines) of someone you admire, with careful use of tenses and relative clauses.",
            questions: [
              essay({ d: 2, fr: "Rédige le portrait : description physique et morale, emploi correct des relatives et des temps.", en: "Write the portrait: physical and moral description, correct use of relative clauses and tenses.", rubric: grille(3, 4, 3), sFr: ["Portrait organisé (physique puis morale) avec des exemples.", "Relatives et temps employés sans faute majeure."], sEn: ["An organised portrait (physical then moral) with examples.", "Relative clauses and tenses used without major error."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC A – Littérature, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bac_a-lit-1",
    exam: "BAC_A",
    subject: "LIT",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Littérature, sujet type n° 1",
    titleEn: "Baccalaureate A – Literature, model paper no. 1",
    durationMin: mockMinutes("BAC_A", "LIT", 2, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.LIT.CULTURE_GENERALE",
            titleFr: "Exercice 1 – Culture générale et grands enjeux (8 points)",
            titleEn: "Exercise 1 – General knowledge and major issues (8 marks)",
            stemFr: "On mobilise la culture générale littéraire.",
            stemEn: "We draw on literary general knowledge.",
            questions: [
              mcq({ d: 2, points: 4, fr: "La formule « Je pense, donc je suis » exprime surtout :", en: "The phrase 'I think, therefore I am' mainly expresses:", c: [{ fr: "la primauté de la pensée comme preuve de l'existence", en: "the primacy of thought as proof of existence" }, { fr: "l'éloge de la richesse", en: "praise of wealth" }, { fr: "la peur de la mort", en: "fear of death" }, { fr: "le refus de la science", en: "the rejection of science" }], ok: 0, sFr: ["La formule fait de la pensée la première certitude.", "Elle fonde le sujet pensant."], sEn: ["The phrase makes thought the first certainty.", "It grounds the thinking subject."] }),
              tf({ d: 2, points: 4, fr: "Vrai ou faux : une citation bien choisie peut servir d'argument d'autorité dans une dissertation.", en: "True or false: a well-chosen quotation can serve as an argument from authority in an essay.", ok: true, sFr: ["Une citation pertinente appuie et illustre un raisonnement.", "L'affirmation est vraie."], sEn: ["A relevant quotation supports and illustrates reasoning.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.LIT.DISSERTATION",
            titleFr: "Dissertation littéraire (12 points)",
            titleEn: "Literary essay (12 marks)",
            stemFr: "« La poésie n'est pas faite pour décrire le monde, mais pour le transformer. » Discutez.",
            stemEn: "'Poetry is not made to describe the world but to transform it.' Discuss.",
            questions: [
              essay({ d: 3, fr: "Rédigez la dissertation : la poésie qui décrit / la poésie qui agit et transforme, synthèse, exemples.", en: "Write the essay: poetry that describes / poetry that acts and transforms, a synthesis, examples.", rubric: grille(4, 5, 3), sFr: ["Thèse : la poésie peut peindre le réel (nature, émotions).", "Antithèse : elle peut aussi éveiller les consciences et changer le regard."], sEn: ["Thesis: poetry can paint the real (nature, emotions).", "Antithesis: it can also awaken consciences and change how we see."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-lit-2",
    exam: "BAC_A",
    subject: "LIT",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Littérature, sujet type n° 2",
    titleEn: "Baccalaureate A – Literature, model paper no. 2",
    durationMin: mockMinutes("BAC_A", "LIT", 2, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.LIT.MOUVEMENTS",
            titleFr: "Exercice 1 – Courants et engagements (8 points)",
            titleEn: "Exercise 1 – Movements and commitments (8 marks)",
            stemFr: "On révise les courants littéraires et l'engagement des auteurs.",
            stemEn: "We revise literary movements and authors' commitment.",
            questions: [
              mcq({ d: 2, points: 4, fr: "La littérature engagée se caractérise par :", en: "Committed literature is characterised by:", c: [{ fr: "la défense d'une cause par l'écriture", en: "defending a cause through writing" }, { fr: "l'absence totale de message", en: "a total absence of message" }, { fr: "le refus de publier", en: "a refusal to publish" }, { fr: "l'imitation servile", en: "slavish imitation" }], ok: 0, sFr: ["L'écrivain engagé met sa plume au service d'une cause.", "Il dénonce ou défend des idées."], sEn: ["The committed writer puts their pen at the service of a cause.", "They denounce or defend ideas."] }),
              tf({ d: 2, points: 4, fr: "Vrai ou faux : une œuvre peut être à la fois belle et porteuse d'un message social.", en: "True or false: a work can be both beautiful and carry a social message.", ok: true, sFr: ["Forme et engagement ne s'excluent pas.", "L'affirmation est vraie."], sEn: ["Form and commitment are not mutually exclusive.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.LIT.COMMENTAIRE",
            titleFr: "Commentaire composé (12 points)",
            titleEn: "Literary commentary (12 marks)",
            stemFr: "Faites le commentaire composé du poème suivant (texte original) :\n\n« Terre de mes aïeux, patiente et féconde,\nTu nourris chaque aube un peuple de bras forts ;\nQuand le soleil se lève et que la rosée fond,\nTes champs disent tout bas la douceur des efforts. »",
            stemEn: "Write a literary commentary on the following poem (original text):\n\n'Land of my forebears, patient and giving,\nYou feed each dawn a people of strong arms;\nWhen the sun climbs and the dew melts away,\nYour fields whisper the sweetness of toil.'",
            questions: [
              essay({ d: 3, fr: "Rédigez le commentaire : dégagez deux axes (l'éloge de la terre nourricière ; la valeur du travail), appuyés sur le texte.", en: "Write the commentary: develop two lines of analysis (praise of the nurturing land; the value of work), based on the text.", rubric: grille(4, 5, 3), sFr: ["Axe 1 : la personnification de la terre « patiente et féconde » qui « nourrit » le peuple.", "Axe 2 : la valorisation du travail, « la douceur des efforts », soutenue par les images de l'aube."], sEn: ["Line 1: the personification of the land 'patient and giving' that 'feeds' the people.", "Line 2: the praise of work, 'the sweetness of toil', supported by images of dawn."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-lit-3",
    exam: "BAC_A",
    subject: "LIT",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Littérature, sujet type n° 3",
    titleEn: "Baccalaureate A – Literature, model paper no. 3",
    durationMin: mockMinutes("BAC_A", "LIT", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.LIT.POESIE",
            titleFr: "Exercice 1 – Formes poétiques (8 points)",
            titleEn: "Exercise 1 – Poetic forms (8 marks)",
            stemFr: "On révise les formes et sonorités de la poésie.",
            stemEn: "We revise poetic forms and sounds.",
            questions: [
              num({ d: 1, points: 3, fr: "Combien de vers compte un sonnet ?", en: "How many lines does a sonnet have?", ans: 14, sFr: ["Le sonnet comprend deux quatrains et deux tercets.", "Soit 14 vers."], sEn: ["The sonnet has two quatrains and two tercets.", "That is 14 lines."] }),
              mcq({ d: 2, points: 3, fr: "La répétition d'une consonne pour créer un effet sonore est :", en: "The repetition of a consonant to create a sound effect is:", c: [{ fr: "une allitération", en: "an alliteration" }, { fr: "une assonance", en: "an assonance" }, { fr: "une rime", en: "a rhyme" }, { fr: "une césure", en: "a caesura" }], ok: 0, sFr: ["L'allitération répète des consonnes.", "L'assonance, elle, répète des voyelles."], sEn: ["Alliteration repeats consonants.", "Assonance repeats vowels."] }),
              tf({ d: 2, points: 2, fr: "Vrai ou faux : la césure est une pause à l'intérieur d'un vers.", en: "True or false: the caesura is a pause within a line of verse.", ok: true, sFr: ["La césure coupe le vers (6+6 dans l'alexandrin classique).", "L'affirmation est vraie."], sEn: ["The caesura cuts the line (6+6 in the classical alexandrine).", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.LIT.DISCUSSION",
            titleFr: "Discussion argumentée (12 points)",
            titleEn: "Argued discussion (12 marks)",
            stemFr: "« Le roman doit peindre la réalité telle qu'elle est. » Cette exigence vous paraît-elle suffisante pour juger une œuvre ?",
            stemEn: "'The novel must paint reality as it is.' Does this demand seem enough to judge a work?",
            questions: [
              essay({ d: 3, fr: "Rédigez la discussion : le réalisme comme valeur / les limites (imaginaire, idéal, style), position nuancée.", en: "Write the discussion: realism as a value / its limits (imagination, ideal, style), a nuanced stance.", rubric: grille(4, 5, 3), sFr: ["Thèse : peindre le réel donne de la vérité et un rôle social au roman.", "Nuance : l'imaginaire, le merveilleux ou la poésie du style ont aussi leur valeur."], sEn: ["Thesis: painting the real gives the novel truth and a social role.", "Nuance: imagination, the marvellous or stylistic poetry also have value."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC A – Philosophie, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bac_a-philo-1",
    exam: "BAC_A",
    subject: "PHILO",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Philosophie, sujet type n° 1",
    titleEn: "Baccalaureate A – Philosophy, model paper no. 1",
    durationMin: mockMinutes("BAC_A", "PHILO", 2, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.PHILO.NOTIONS",
            titleFr: "Exercice 1 – Clarifier les notions (8 points)",
            titleEn: "Exercise 1 – Clarifying concepts (8 marks)",
            stemFr: "On distingue des notions voisines.",
            stemEn: "We distinguish neighbouring concepts.",
            questions: [
              mcq({ d: 2, points: 4, fr: "La conscience morale désigne :", en: "Moral conscience refers to:", c: [{ fr: "la capacité de juger le bien et le mal de ses actes", en: "the ability to judge the good and evil of one's acts" }, { fr: "la simple perception sensorielle", en: "mere sensory perception" }, { fr: "la mémoire des dates", en: "the memory of dates" }, { fr: "la force physique", en: "physical strength" }], ok: 0, sFr: ["La conscience morale juge la valeur de nos actions.", "Elle distingue le bien du mal."], sEn: ["Moral conscience judges the worth of our actions.", "It tells good from evil."] }),
              tf({ d: 2, points: 4, fr: "Vrai ou faux : le bonheur et le plaisir sont exactement la même chose.", en: "True or false: happiness and pleasure are exactly the same thing.", ok: false, sFr: ["Le plaisir est bref et sensible ; le bonheur est un état durable et global.", "Ils ne sont pas identiques : l'affirmation est fausse."], sEn: ["Pleasure is brief and sensory; happiness is a lasting, overall state.", "They are not identical: the statement is false."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.PHILO.DISSERTATION",
            titleFr: "Dissertation philosophique (12 points)",
            titleEn: "Philosophical essay (12 marks)",
            stemFr: "Le travail n'est-il qu'une contrainte ?",
            stemEn: "Is work merely a constraint?",
            questions: [
              essay({ d: 3, fr: "Rédigez la dissertation : le travail comme contrainte / le travail comme réalisation de soi, synthèse argumentée.", en: "Write the essay: work as constraint / work as self-fulfilment, an argued synthesis.", rubric: grille(4, 5, 3), sFr: ["Thèse : le travail impose effort, fatigue et dépendance au besoin.", "Antithèse : il permet aussi de se réaliser, de transformer le monde et de gagner sa dignité."], sEn: ["Thesis: work imposes effort, fatigue and dependence on need.", "Antithesis: it also allows self-fulfilment, transforming the world and earning dignity."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-philo-2",
    exam: "BAC_A",
    subject: "PHILO",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Philosophie, sujet type n° 2",
    titleEn: "Baccalaureate A – Philosophy, model paper no. 2",
    durationMin: mockMinutes("BAC_A", "PHILO", 2, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.PHILO.EPISTEMOLOGIE",
            titleFr: "Exercice 1 – Science et vérité (8 points)",
            titleEn: "Exercise 1 – Science and truth (8 marks)",
            stemFr: "On interroge la démarche scientifique.",
            stemEn: "We question the scientific method.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Une hypothèse scientifique doit pouvoir être :", en: "A scientific hypothesis must be able to be:", c: [{ fr: "mise à l'épreuve de l'expérience", en: "tested by experiment" }, { fr: "crue sans preuve", en: "believed without proof" }, { fr: "imposée par l'autorité", en: "imposed by authority" }, { fr: "gardée secrète", en: "kept secret" }], ok: 0, sFr: ["La science confronte ses hypothèses à l'expérience.", "Une hypothèse doit être testable."], sEn: ["Science confronts its hypotheses with experiment.", "A hypothesis must be testable."] }),
              tf({ d: 2, points: 4, fr: "Vrai ou faux : l'observation seule, sans raisonnement, suffit à établir une loi scientifique.", en: "True or false: observation alone, without reasoning, is enough to establish a scientific law.", ok: false, sFr: ["L'observation fournit des données, mais la loi suppose hypothèse et raisonnement.", "L'affirmation est fausse."], sEn: ["Observation provides data, but a law requires hypothesis and reasoning.", "The statement is false."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.PHILO.DISSERTATION",
            titleFr: "Dissertation philosophique (12 points)",
            titleEn: "Philosophical essay (12 marks)",
            stemFr: "La science peut-elle tout expliquer ?",
            stemEn: "Can science explain everything?",
            questions: [
              essay({ d: 3, fr: "Rédigez la dissertation : la puissance de la science / ses limites (sens, valeurs, liberté), position nuancée.", en: "Write the essay: the power of science / its limits (meaning, values, freedom), a nuanced stance.", rubric: grille(4, 5, 3), sFr: ["Thèse : la science explique les phénomènes par des lois vérifiables.", "Limite : elle n'épuise pas les questions de sens, de morale et de liberté."], sEn: ["Thesis: science explains phenomena by testable laws.", "Limit: it does not exhaust questions of meaning, morality and freedom."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-philo-3",
    exam: "BAC_A",
    subject: "PHILO",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Philosophie, sujet type n° 3",
    titleEn: "Baccalaureate A – Philosophy, model paper no. 3",
    durationMin: mockMinutes("BAC_A", "PHILO", 2, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (8 points)",
        titleEn: "Part A – Assessment of resources (8 marks)",
        blocks: [
          {
            topic: "FL.PHILO.AFRIQUE",
            titleFr: "Exercice 1 – Philosophie africaine et identité (8 points)",
            titleEn: "Exercise 1 – African philosophy and identity (8 marks)",
            stemFr: "On interroge tradition, modernité et identité.",
            stemEn: "We question tradition, modernity and identity.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Valoriser sa culture tout en restant ouvert aux autres, c'est :", en: "To value one's culture while staying open to others is:", c: [{ fr: "concilier identité et universalité", en: "to reconcile identity and universality" }, { fr: "rejeter toute culture", en: "to reject all culture" }, { fr: "copier les autres sans réfléchir", en: "to copy others without thinking" }, { fr: "refuser le dialogue", en: "to refuse dialogue" }], ok: 0, sFr: ["L'identité assumée n'exclut pas l'ouverture au monde.", "C'est concilier le particulier et l'universel."], sEn: ["An assumed identity does not exclude openness to the world.", "It reconciles the particular and the universal."] }),
              tf({ d: 2, points: 4, fr: "Vrai ou faux : l'idéologie peut déformer la réalité pour servir des intérêts.", en: "True or false: ideology can distort reality to serve interests.", ok: true, sFr: ["Une idéologie présente parfois ses intérêts comme des vérités.", "L'affirmation est vraie."], sEn: ["An ideology sometimes presents its interests as truths.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (12 points)",
        titleEn: "Part B – Assessment of skills (12 marks)",
        blocks: [
          {
            topic: "FL.PHILO.AGIR_COMPETENT",
            titleFr: "Situation – Trancher un dilemme (12 points)",
            titleEn: "Situation – Resolving a dilemma (12 marks)",
            stemFr: "Un responsable doit choisir entre embaucher un parent peu qualifié ou un inconnu compétent. En mobilisant des notions philosophiques, rédige une réponse argumentée.",
            stemEn: "A manager must choose between hiring an under-qualified relative or a competent stranger. Drawing on philosophical concepts, write a reasoned answer.",
            questions: [
              essay({ d: 3, fr: "Rédige : oppose solidarité familiale et justice/compétence, mobilise devoir et bien commun, conclus.", en: "Write: weigh family solidarity against justice/competence, draw on duty and the common good, conclude.", rubric: grille(4, 5, 3), sFr: ["Le devoir de justice recommande de choisir selon la compétence et l'équité.", "Le favoritisme nuit au bien commun et à la confiance : il faut y résister."], sEn: ["The duty of justice recommends choosing by competence and fairness.", "Favouritism harms the common good and trust: it must be resisted."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC A – Histoire, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bac_a-hist-1",
    exam: "BAC_A",
    subject: "HIST",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Histoire, sujet type n° 1",
    titleEn: "Baccalaureate A – History, model paper no. 1",
    durationMin: mockMinutes("BAC_A", "HIST", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.DECOLONISATION",
            titleFr: "Exercice 1 – Décolonisation et unité africaine (9 points)",
            titleEn: "Exercise 1 – Decolonisation and African unity (9 marks)",
            stemFr: "On étudie l'accession des États africains à l'indépendance.",
            stemEn: "We study African states' rise to independence.",
            questions: [
              num({ d: 2, points: 3, fr: "En quelle année de nombreux États africains accèdent-ils à l'indépendance, année dite « année de l'Afrique » ?", en: "In which year did many African states gain independence, the so-called 'Year of Africa'?", ans: 1960, sFr: ["Dix-sept États africains deviennent indépendants la même année.", "C'est 1960, l'« année de l'Afrique »."], sEn: ["Seventeen African states became independent in the same year.", "It was 1960, the 'Year of Africa'."] }),
              mcq({ d: 2, points: 3, fr: "L'organisation panafricaine créée en 1963 pour unir le continent est :", en: "The pan-African organisation created in 1963 to unite the continent was:", c: [{ fr: "l'OUA (devenue l'Union africaine)", en: "the OAU (later the African Union)" }, { fr: "la CEMAC", en: "CEMAC" }, { fr: "l'OTAN", en: "NATO" }, { fr: "l'Union européenne", en: "the European Union" }], ok: 0, sFr: ["L'Organisation de l'unité africaine est fondée en 1963 à Addis-Abeba.", "Elle devient l'Union africaine en 2002."], sEn: ["The Organisation of African Unity was founded in 1963 in Addis Ababa.", "It became the African Union in 2002."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : la décolonisation s'est faite tantôt de façon pacifique, tantôt par la lutte armée.", en: "True or false: decolonisation happened sometimes peacefully, sometimes through armed struggle.", ok: true, sFr: ["Certains pays négocient leur indépendance, d'autres la conquièrent par les armes.", "L'affirmation est vraie."], sEn: ["Some countries negotiated independence, others won it by arms.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.NATIONALISME",
            titleFr: "Situation – Le combat nationaliste camerounais (9 points)",
            titleEn: "Situation – The Cameroonian nationalist struggle (9 marks)",
            stemFr: "En quelques lignes, explique les revendications du mouvement nationaliste camerounais et leur aboutissement.",
            stemEn: "In a few lines, explain the demands of the Cameroonian nationalist movement and their outcome.",
            questions: [
              essay({ d: 2, fr: "Rédige : revendications (indépendance, réunification), moyens d'action, aboutissement (1960-1961).", en: "Write: demands (independence, reunification), means of action, outcome (1960-1961).", rubric: grille(3, 4, 2), sFr: ["Le mouvement réclame l'indépendance et la réunification des deux Cameroun.", "Il aboutit à l'indépendance (1960) puis à la réunification (1961)."], sEn: ["The movement demanded independence and reunification of the two Cameroons.", "It led to independence (1960) then reunification (1961)."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-hist-2",
    exam: "BAC_A",
    subject: "HIST",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Histoire, sujet type n° 2",
    titleEn: "Baccalaureate A – History, model paper no. 2",
    durationMin: mockMinutes("BAC_A", "HIST", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.GUERRE_FROIDE",
            titleFr: "Exercice 1 – Le monde bipolaire (9 points)",
            titleEn: "Exercise 1 – The bipolar world (9 marks)",
            stemFr: "On étudie la guerre froide et ses crises.",
            stemEn: "We study the Cold War and its crises.",
            questions: [
              mcq({ d: 2, points: 3, fr: "Quel pacte militaire réunissait le bloc de l'Ouest ?", en: "Which military pact grouped the Western bloc?", c: [{ fr: "l'OTAN", en: "NATO" }, { fr: "le pacte de Varsovie", en: "the Warsaw Pact" }, { fr: "la CEMAC", en: "CEMAC" }, { fr: "l'OUA", en: "the OAU" }], ok: 0, sFr: ["L'OTAN regroupe les alliés des États-Unis.", "Le pacte de Varsovie regroupait le bloc de l'Est."], sEn: ["NATO grouped the United States' allies.", "The Warsaw Pact grouped the Eastern bloc."] }),
              num({ d: 2, points: 3, fr: "En quelle année l'URSS disparaît-elle, marquant la fin de la guerre froide ?", en: "In which year did the USSR collapse, marking the end of the Cold War?", ans: 1991, sFr: ["La dislocation de l'URSS intervient en 1991.", "Elle marque la fin de la guerre froide."], sEn: ["The USSR broke up in 1991.", "It marked the end of the Cold War."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : la course aux armements nucléaires caractérise la guerre froide.", en: "True or false: the nuclear arms race characterised the Cold War.", ok: true, sFr: ["Les deux blocs accumulent des armes nucléaires pour se dissuader.", "L'affirmation est vraie."], sEn: ["The two blocs stockpiled nuclear weapons to deter each other.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.PROCHE_ORIENT",
            titleFr: "Situation – Comprendre un conflit durable (9 points)",
            titleEn: "Situation – Understanding a lasting conflict (9 marks)",
            stemFr: "En quelques lignes, explique l'origine du conflit israélo-palestinien et une difficulté qui empêche la paix.",
            stemEn: "In a few lines, explain the origin of the Israeli-Palestinian conflict and one difficulty that blocks peace.",
            questions: [
              essay({ d: 3, fr: "Rédige : création de l'État d'Israël (1948) et revendications palestiniennes, puis une difficulté (territoires, Jérusalem, réfugiés).", en: "Write: creation of the State of Israel (1948) and Palestinian claims, then one difficulty (territories, Jerusalem, refugees).", rubric: grille(3, 4, 2), sFr: ["Le conflit naît avec la création d'Israël en 1948 et la question d'un État palestinien.", "Difficulté : le statut de Jérusalem, les territoires et les réfugiés restent disputés."], sEn: ["The conflict arose with Israel's creation in 1948 and the question of a Palestinian state.", "Difficulty: the status of Jerusalem, the territories and refugees remain disputed."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-hist-3",
    exam: "BAC_A",
    subject: "HIST",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Histoire, sujet type n° 3",
    titleEn: "Baccalaureate A – History, model paper no. 3",
    durationMin: mockMinutes("BAC_A", "HIST", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.ETAT_UNITAIRE",
            titleFr: "Exercice 1 – La construction de l'État camerounais (9 points)",
            titleEn: "Exercise 1 – Building the Cameroonian state (9 marks)",
            stemFr: "On étudie l'évolution des institutions après la réunification.",
            stemEn: "We study how institutions changed after reunification.",
            questions: [
              num({ d: 2, points: 3, fr: "En quelle année le référendum transforme-t-il la fédération en État unitaire ?", en: "In which year did the referendum turn the federation into a unitary state?", ans: 1972, sFr: ["Le référendum du 20 mai 1972 crée la République unie du Cameroun.", "L'État devient unitaire."], sEn: ["The referendum of 20 May 1972 created the United Republic of Cameroon.", "The state became unitary."] }),
              mcq({ d: 2, points: 3, fr: "Que crée la réunification de 1961 dans un premier temps ?", en: "What did the 1961 reunification first create?", c: [{ fr: "une République fédérale à deux États", en: "a federal republic with two states" }, { fr: "un État unitaire immédiat", en: "an immediate unitary state" }, { fr: "une monarchie", en: "a monarchy" }, { fr: "une colonie", en: "a colony" }], ok: 0, sFr: ["En 1961 naît la République fédérale du Cameroun.", "Elle comprend deux États fédérés."], sEn: ["In 1961 the Federal Republic of Cameroon was born.", "It comprised two federated states."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : l'État unitaire centralise davantage les institutions que la fédération.", en: "True or false: a unitary state centralises institutions more than a federation.", ok: true, sFr: ["L'État unitaire rassemble les pouvoirs sous une autorité centrale unique.", "L'affirmation est vraie."], sEn: ["A unitary state gathers powers under a single central authority.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.HIST.DECOLONISATION",
            titleFr: "Situation – Les défis des États nouveaux (9 points)",
            titleEn: "Situation – The challenges of new states (9 marks)",
            stemFr: "En quelques lignes, explique deux défis qu'ont dû relever les États africains après l'indépendance.",
            stemEn: "In a few lines, explain two challenges African states had to face after independence.",
            questions: [
              essay({ d: 2, fr: "Rédige : deux défis (unité nationale, développement économique, frontières héritées) et une piste de réponse.", en: "Write: two challenges (national unity, economic development, inherited borders) and one way forward.", rubric: grille(3, 4, 2), sFr: ["Défis : bâtir l'unité de peuples divers et développer une économie peu industrialisée.", "Pistes : écoles, infrastructures et coopération régionale."], sEn: ["Challenges: building unity among diverse peoples and developing a weakly industrialised economy.", "Ways forward: schools, infrastructure and regional cooperation."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC A – Géographie, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bac_a-geo-1",
    exam: "BAC_A",
    subject: "GEO",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Géographie, sujet type n° 1",
    titleEn: "Baccalaureate A – Geography, model paper no. 1",
    durationMin: mockMinutes("BAC_A", "GEO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.CAM_RELIEF",
            titleFr: "Exercice 1 – Milieux naturels du Cameroun (9 points)",
            titleEn: "Exercise 1 – Natural environments of Cameroon (9 marks)",
            stemFr: "On révise les grands ensembles de relief.",
            stemEn: "We revise the main relief regions.",
            questions: [
              mcq({ d: 2, points: 3, fr: "Le plateau situé au centre du pays, favorable à l'élevage, est :", en: "The plateau in the centre of the country, favourable to cattle-raising, is:", c: [{ fr: "l'Adamaoua", en: "the Adamawa" }, { fr: "le littoral", en: "the coast" }, { fr: "la plaine du Logone", en: "the Logone plain" }, { fr: "le mont Cameroun", en: "Mount Cameroon" }], ok: 0, sFr: ["Le plateau de l'Adamaoua, aux pâturages d'altitude, favorise l'élevage.", "Il sépare le Nord du Sud."], sEn: ["The Adamawa plateau, with its highland pastures, favours cattle-raising.", "It separates the north from the south."] }),
              mcq({ d: 2, points: 3, fr: "Les sols volcaniques, très fertiles, se trouvent surtout :", en: "The very fertile volcanic soils are found mainly:", c: [{ fr: "autour du mont Cameroun et dans l'Ouest", en: "around Mount Cameroon and in the west" }, { fr: "dans l'Extrême-Nord désertique", en: "in the desert Far North" }, { fr: "au large des côtes", en: "offshore" }, { fr: "sur le lac Tchad", en: "on Lake Chad" }], ok: 0, sFr: ["Le volcanisme de l'Ouest a enrichi les sols.", "Ils sont parmi les plus fertiles du pays."], sEn: ["Western volcanism enriched the soils.", "They are among the most fertile in the country."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : la diversité du relief explique la variété des climats au Cameroun.", en: "True or false: the diversity of relief explains the variety of climates in Cameroon.", ok: true, sFr: ["Altitude et exposition modifient température et pluies.", "L'affirmation est vraie."], sEn: ["Altitude and exposure change temperature and rainfall.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.CAM_ECONOMIE",
            titleFr: "Situation – Valoriser les atouts agricoles (9 points)",
            titleEn: "Situation – Making the most of farming strengths (9 marks)",
            stemFr: "En quelques lignes, explique comment les atouts naturels du Cameroun peuvent soutenir son agriculture, et une limite à dépasser.",
            stemEn: "In a few lines, explain how Cameroon's natural strengths can support its agriculture, and one limit to overcome.",
            questions: [
              essay({ d: 2, fr: "Rédige : atouts (sols, climats variés, réseau hydrographique), une limite (transport, transformation) et une solution.", en: "Write: strengths (soils, varied climates, river network), one limit (transport, processing) and one solution.", rubric: grille(3, 4, 2), sFr: ["Atouts : sols fertiles et climats variés permettent des cultures diverses.", "Limite : routes et unités de transformation insuffisantes ; solution : y investir."], sEn: ["Strengths: fertile soils and varied climates allow diverse crops.", "Limit: insufficient roads and processing units; solution: invest in them."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-geo-2",
    exam: "BAC_A",
    subject: "GEO",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Géographie, sujet type n° 2",
    titleEn: "Baccalaureate A – Geography, model paper no. 2",
    durationMin: mockMinutes("BAC_A", "GEO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.POPULATION",
            titleFr: "Exercice 1 – Population et développement (9 points)",
            titleEn: "Exercise 1 – Population and development (9 marks)",
            stemFr: "On étudie le lien entre population et développement.",
            stemEn: "We study the link between population and development.",
            questions: [
              mcq({ d: 2, points: 3, fr: "Une population majoritairement jeune se traduit souvent par :", en: "A mostly young population often means:", c: [{ fr: "un fort besoin d'écoles et d'emplois", en: "a strong need for schools and jobs" }, { fr: "une baisse de la natalité immédiate", en: "an immediate fall in births" }, { fr: "la fin de l'exode rural", en: "the end of rural exodus" }, { fr: "l'absence de besoins", en: "an absence of needs" }], ok: 0, sFr: ["Une population jeune demande davantage d'écoles, de soins et d'emplois.", "C'est un enjeu de développement."], sEn: ["A young population requires more schools, care and jobs.", "It is a development issue."] }),
              num({ d: 2, points: 3, fr: "Si une région compte 5 000 000 d'habitants sur 50 000 km², quelle est la densité, en habitants par km² ?", en: "If a region has 5,000,000 inhabitants over 50,000 km², what is the density, in inhabitants per km²?", ans: 100, sFr: ["Densité = population / superficie = 5 000 000 / 50 000.", "Soit 100 hab/km²."], sEn: ["Density = population / area = 5,000,000 / 50,000.", "That is 100 inhabitants/km²."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : la répartition de la population du Cameroun est inégale selon les régions.", en: "True or false: Cameroon's population is unevenly spread across regions.", ok: true, sFr: ["L'Ouest et le littoral sont denses, l'Est peu peuplé.", "L'affirmation est vraie."], sEn: ["The west and the coast are dense, the east sparsely populated.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.MONDIALISATION",
            titleFr: "Situation – Exporter autrement (9 points)",
            titleEn: "Situation – Exporting differently (9 marks)",
            stemFr: "En quelques lignes, explique pourquoi dépendre de l'exportation de matières premières est risqué, et une stratégie pour s'en protéger.",
            stemEn: "In a few lines, explain why relying on raw-material exports is risky, and one strategy to guard against it.",
            questions: [
              essay({ d: 2, fr: "Rédige : le risque (prix mondiaux instables) et une stratégie (diversifier, transformer, intégrer la région).", en: "Write: the risk (unstable world prices) and one strategy (diversify, process, integrate the region).", rubric: grille(3, 4, 2), sFr: ["Risque : une chute du cours mondial fragilise les recettes de l'État.", "Stratégie : diversifier les productions et transformer sur place pour vendre des produits finis."], sEn: ["Risk: a fall in world prices weakens state revenue.", "Strategy: diversify output and process locally to sell finished goods."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-geo-3",
    exam: "BAC_A",
    subject: "GEO",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Géographie, sujet type n° 3",
    titleEn: "Baccalaureate A – Geography, model paper no. 3",
    durationMin: mockMinutes("BAC_A", "GEO", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.CEMAC",
            titleFr: "Exercice 1 – Intégration régionale (9 points)",
            titleEn: "Exercise 1 – Regional integration (9 marks)",
            stemFr: "On étudie l'intégration en Afrique centrale.",
            stemEn: "We study integration in Central Africa.",
            questions: [
              mcq({ d: 2, points: 3, fr: "Un objectif majeur de la CEMAC est :", en: "A major goal of CEMAC is:", c: [{ fr: "créer un marché commun en Afrique centrale", en: "to create a common market in Central Africa" }, { fr: "fermer les frontières", en: "to close the borders" }, { fr: "interdire la monnaie commune", en: "to ban the common currency" }, { fr: "supprimer les routes", en: "to remove roads" }], ok: 0, sFr: ["La CEMAC vise l'intégration économique et un marché commun.", "Elle facilite la circulation des biens."], sEn: ["CEMAC aims at economic integration and a common market.", "It eases the movement of goods."] }),
              num({ d: 1, points: 3, fr: "Combien d'États composent la CEMAC ?", en: "How many states make up CEMAC?", ans: 6, sFr: ["La CEMAC compte six États membres.", "Dont le Cameroun."], sEn: ["CEMAC has six member states.", "Including Cameroon."] }),
              tf({ d: 2, points: 3, fr: "Vrai ou faux : la position géographique du Cameroun en fait une porte d'entrée vers plusieurs pays enclavés.", en: "True or false: Cameroon's location makes it a gateway to several landlocked countries.", ok: true, sFr: ["Ses ports desservent le Tchad et la Centrafrique, sans littoral.", "L'affirmation est vraie."], sEn: ["Its ports serve landlocked Chad and the Central African Republic.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.GEO.CAM_ECONOMIE",
            titleFr: "Situation – Le tourisme comme ressource (9 points)",
            titleEn: "Situation – Tourism as a resource (9 marks)",
            stemFr: "En quelques lignes, explique deux atouts touristiques du Cameroun et une condition pour développer ce secteur.",
            stemEn: "In a few lines, explain two tourism assets of Cameroon and one condition for developing this sector.",
            questions: [
              essay({ d: 2, fr: "Rédige : deux atouts (parcs, plages, diversité culturelle) et une condition (sécurité, infrastructures, promotion).", en: "Write: two assets (parks, beaches, cultural diversity) and one condition (security, infrastructure, promotion).", rubric: grille(3, 4, 2), sFr: ["Atouts : parcs nationaux, plages de Kribi-Limbe et grande diversité culturelle.", "Condition : des routes, des hôtels et une promotion touristique organisée."], sEn: ["Assets: national parks, Kribi-Limbe beaches and great cultural diversity.", "Condition: roads, hotels and organised tourism promotion."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC A – ECM, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bac_a-ecm-1",
    exam: "BAC_A",
    subject: "ECM",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Éducation à la citoyenneté et à la morale, sujet type n° 1",
    titleEn: "Baccalaureate A – Citizenship and moral education, model paper no. 1",
    durationMin: mockMinutes("BAC_A", "ECM", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.INSTITUTIONS",
            titleFr: "Exercice 1 – État de droit et institutions (9 points)",
            titleEn: "Exercise 1 – The rule of law and institutions (9 marks)",
            stemFr: "On révise l'organisation de l'État de droit.",
            stemEn: "We revise the organisation of the rule of law.",
            questions: [
              mcq({ d: 2, points: 3, fr: "Un État de droit se caractérise par :", en: "A state governed by the rule of law is characterised by:", c: [{ fr: "la soumission de tous à la loi, gouvernants compris", en: "everyone's submission to the law, including rulers" }, { fr: "le pouvoir sans limite d'un seul", en: "the unlimited power of one person" }, { fr: "l'absence de tribunaux", en: "the absence of courts" }, { fr: "la loi réservée aux citoyens pauvres", en: "law applying only to poor citizens" }], ok: 0, sFr: ["Dans l'État de droit, la loi s'impose à tous.", "Nul n'est au-dessus d'elle."], sEn: ["Under the rule of law, the law applies to all.", "No one is above it."] }),
              mcq({ d: 2, points: 3, fr: "La Constitution est :", en: "The Constitution is:", c: [{ fr: "la loi fondamentale qui organise l'État", en: "the fundamental law that organises the state" }, { fr: "un simple règlement de quartier", en: "a mere neighbourhood rule" }, { fr: "un contrat commercial", en: "a commercial contract" }, { fr: "un journal", en: "a newspaper" }], ok: 0, sFr: ["La Constitution fixe les règles supérieures de l'État.", "Les autres lois doivent la respecter."], sEn: ["The Constitution sets the state's highest rules.", "Other laws must respect it."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : la séparation des pouvoirs limite les abus de l'autorité.", en: "True or false: the separation of powers limits abuses of authority.", ok: true, sFr: ["En répartissant les pouvoirs, on évite leur concentration.", "L'affirmation est vraie."], sEn: ["By dividing powers, their concentration is avoided.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.ORG_INTERNATIONALES",
            titleFr: "Situation – Le Cameroun et les organisations internationales (9 points)",
            titleEn: "Situation – Cameroon and international organisations (9 marks)",
            stemFr: "En quelques lignes, explique l'intérêt pour le Cameroun d'appartenir à des organisations internationales, avec un exemple.",
            stemEn: "In a few lines, explain the benefit for Cameroon of belonging to international organisations, with one example.",
            questions: [
              essay({ d: 2, fr: "Rédige : rôle de la coopération (paix, développement, santé), un exemple (ONU, UA, CEMAC) et une limite.", en: "Write: the role of cooperation (peace, development, health), one example (UN, AU, CEMAC) and one limit.", rubric: grille(3, 4, 2), sFr: ["Appartenir à l'ONU ou à l'UA favorise la paix, l'aide au développement et la coopération.", "Limite : les décisions communes réduisent parfois la marge d'action nationale."], sEn: ["Belonging to the UN or the AU fosters peace, development aid and cooperation.", "Limit: common decisions sometimes reduce national room for action."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-ecm-2",
    exam: "BAC_A",
    subject: "ECM",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Éducation à la citoyenneté et à la morale, sujet type n° 2",
    titleEn: "Baccalaureate A – Citizenship and moral education, model paper no. 2",
    durationMin: mockMinutes("BAC_A", "ECM", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.MEDIAS",
            titleFr: "Exercice 1 – Médias et liberté de la presse (9 points)",
            titleEn: "Exercise 1 – Media and press freedom (9 marks)",
            stemFr: "On étudie le rôle des médias en démocratie.",
            stemEn: "We study the role of the media in a democracy.",
            questions: [
              mcq({ d: 2, points: 3, fr: "En démocratie, un rôle essentiel des médias est :", en: "In a democracy, an essential role of the media is:", c: [{ fr: "informer les citoyens et éclairer le débat public", en: "to inform citizens and enlighten public debate" }, { fr: "cacher les décisions publiques", en: "to hide public decisions" }, { fr: "interdire les opinions", en: "to ban opinions" }, { fr: "remplacer la justice", en: "to replace the courts" }], ok: 0, sFr: ["Les médias informent et permettent de débattre.", "Ils aident le citoyen à se forger une opinion."], sEn: ["The media inform and enable debate.", "They help the citizen form an opinion."] }),
              mcq({ d: 2, points: 3, fr: "La « désinformation » consiste à :", en: "'Disinformation' consists of:", c: [{ fr: "diffuser sciemment des informations fausses", en: "knowingly spreading false information" }, { fr: "vérifier les sources", en: "checking sources" }, { fr: "corriger une erreur", en: "correcting a mistake" }, { fr: "citer un expert", en: "quoting an expert" }], ok: 0, sFr: ["La désinformation répand volontairement le faux.", "Elle nuit au débat public."], sEn: ["Disinformation deliberately spreads falsehood.", "It harms public debate."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : la liberté de la presse s'accompagne de la responsabilité du journaliste.", en: "True or false: press freedom comes with the journalist's responsibility.", ok: true, sFr: ["Liberté et responsabilité vont de pair : vérifier et respecter autrui.", "L'affirmation est vraie."], sEn: ["Freedom and responsibility go together: verify and respect others.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.DECENTRALISATION",
            titleFr: "Situation – Participer à la vie de sa région (9 points)",
            titleEn: "Situation – Taking part in regional life (9 marks)",
            stemFr: "En quelques lignes, explique comment la décentralisation rapproche la décision du citoyen et comment un jeune peut y participer.",
            stemEn: "In a few lines, explain how decentralisation brings decision closer to the citizen and how a young person can take part.",
            questions: [
              essay({ d: 2, fr: "Rédige : rôle des collectivités locales, un bénéfice, et deux façons pour un jeune de s'engager.", en: "Write: the role of local authorities, one benefit, and two ways for a young person to get involved.", rubric: grille(3, 4, 2), sFr: ["Les communes et régions gèrent des services proches des habitants.", "Un jeune peut s'informer, voter à sa majorité et participer aux projets locaux."], sEn: ["Councils and regions run services close to residents.", "A young person can stay informed, vote at majority age and join local projects."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-ecm-3",
    exam: "BAC_A",
    subject: "ECM",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Éducation à la citoyenneté et à la morale, sujet type n° 3",
    titleEn: "Baccalaureate A – Citizenship and moral education, model paper no. 3",
    durationMin: mockMinutes("BAC_A", "ECM", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.ELECTIONS",
            titleFr: "Exercice 1 – Démocratie et participation (9 points)",
            titleEn: "Exercise 1 – Democracy and participation (9 marks)",
            stemFr: "On révise les principes de la démocratie.",
            stemEn: "We revise the principles of democracy.",
            questions: [
              mcq({ d: 2, points: 3, fr: "Dans une démocratie, la souveraineté appartient :", en: "In a democracy, sovereignty belongs to:", c: [{ fr: "au peuple", en: "the people" }, { fr: "à une seule famille", en: "a single family" }, { fr: "à l'armée", en: "the army" }, { fr: "aux entreprises", en: "companies" }], ok: 0, sFr: ["La démocratie est le gouvernement du peuple.", "La souveraineté appartient aux citoyens."], sEn: ["Democracy is government by the people.", "Sovereignty belongs to the citizens."] }),
              mcq({ d: 2, points: 3, fr: "Un scrutin crédible suppose notamment :", en: "A credible election notably requires:", c: [{ fr: "la transparence et le respect des règles", en: "transparency and respect for the rules" }, { fr: "l'absence de listes électorales", en: "the absence of voter rolls" }, { fr: "le vote d'une seule région", en: "voting by one region only" }, { fr: "l'interdiction d'observateurs", en: "a ban on observers" }], ok: 0, sFr: ["La crédibilité repose sur la transparence et le respect des procédures.", "Elle renforce la confiance."], sEn: ["Credibility rests on transparency and respect for procedures.", "It builds trust."] }),
              tf({ d: 1, points: 3, fr: "Vrai ou faux : la participation citoyenne ne se limite pas au vote.", en: "True or false: civic participation is not limited to voting.", ok: true, sFr: ["On participe aussi par les associations, le débat et l'action locale.", "L'affirmation est vraie."], sEn: ["One also participates through associations, debate and local action.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (9 points)",
        titleEn: "Part B – Assessment of skills (9 marks)",
        blocks: [
          {
            topic: "FH.ECM.ENVIRONNEMENT",
            titleFr: "Situation – Agir pour le climat (9 points)",
            titleEn: "Situation – Acting for the climate (9 marks)",
            stemFr: "En quelques lignes, explique un enjeu environnemental du Cameroun et deux actions citoyennes pour y répondre.",
            stemEn: "In a few lines, explain one environmental issue in Cameroon and two civic actions to address it.",
            questions: [
              essay({ d: 2, fr: "Rédige : un enjeu (déforestation, déchets, eau) et deux actions concrètes à l'échelle d'un lycée ou d'un quartier.", en: "Write: one issue (deforestation, waste, water) and two concrete actions at the scale of a school or neighbourhood.", rubric: grille(3, 4, 2), sFr: ["Enjeu : la déforestation réduit les forêts et aggrave l'érosion.", "Actions : planter des arbres et organiser le tri des déchets au lycée."], sEn: ["Issue: deforestation shrinks forests and worsens erosion.", "Actions: plant trees and organise waste sorting at school."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC A – Anglais, sujets 1 à 3 ─────────────────────────────
  paper({
    id: "paper-bac_a-ang-1",
    exam: "BAC_A",
    subject: "ANG",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Anglais, sujet type n° 1",
    titleEn: "Baccalaureate A – English, model paper no. 1",
    durationMin: mockMinutes("BAC_A", "ANG", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (12 points)",
        titleEn: "Part A – Assessment of resources (12 marks)",
        blocks: [
          {
            topic: "FL.ANG.TENSES",
            titleFr: "Exercice 1 – Temps et concordance (12 points)",
            titleEn: "Exercise 1 – Tenses and sequence (12 marks)",
            stemFr: "Choisis la forme correcte.",
            stemEn: "Choose the correct form.",
            questions: [
              mcq({ d: 2, points: 4, fr: "« If I had studied harder, I ___ the exam. »", en: "'If I had studied harder, I ___ the exam.'", c: [{ fr: "would have passed", en: "would have passed" }, { fr: "will pass", en: "will pass" }, { fr: "pass", en: "pass" }, { fr: "passed", en: "passed" }], ok: 0, sFr: ["Conditionnel de type 3 : « if + past perfect, would have + participe ».", "« would have passed »."], sEn: ["Third conditional: 'if + past perfect, would have + participle'.", "'would have passed'."] }),
              mcq({ d: 2, points: 4, fr: "« The students ___ their project by next Friday. »", en: "'The students ___ their project by next Friday.'", c: [{ fr: "will have finished", en: "will have finished" }, { fr: "finish", en: "finish" }, { fr: "finished", en: "finished" }, { fr: "are finishing", en: "are finishing" }], ok: 0, sFr: ["« by next Friday » + action achevée dans le futur → future perfect.", "« will have finished »."], sEn: ["'by next Friday' + a completed future action → future perfect.", "'will have finished'."] }),
              tf({ d: 2, points: 4, fr: "True or false: in 'She said she had seen the film', the backshift from 'has seen' is correct.", en: "True or false: in 'She said she had seen the film', the backshift from 'has seen' is correct.", ok: true, sFr: ["Au discours indirect passé, « has seen » recule à « had seen ».", "L'affirmation est vraie."], sEn: ["In past reported speech, 'has seen' backshifts to 'had seen'.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (8 points)",
        titleEn: "Part B – Assessment of skills (8 marks)",
        blocks: [
          {
            topic: "FL.ANG.COMPOSITION",
            titleFr: "Composition – Argumentative essay (8 points)",
            titleEn: "Composition – Argumentative essay (8 marks)",
            stemFr: "Write an essay (about 25 lines): 'Social media do more good than harm to young people.' Do you agree?",
            stemEn: "Write an essay (about 25 lines): 'Social media do more good than harm to young people.' Do you agree?",
            questions: [
              essay({ d: 3, fr: "Rédige l'essai en anglais : thèse, deux arguments, une objection réfutée, conclusion.", en: "Write the essay in English: thesis, two arguments, one refuted objection, conclusion.", rubric: grille(2, 4, 2), sFr: ["Prise de position claire et deux arguments développés.", "Langue correcte, connecteurs et conclusion nette."], sEn: ["A clear stance and two developed arguments.", "Correct language, connectors and a firm conclusion."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-ang-2",
    exam: "BAC_A",
    subject: "ANG",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Anglais, sujet type n° 2",
    titleEn: "Baccalaureate A – English, model paper no. 2",
    durationMin: mockMinutes("BAC_A", "ANG", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (12 points)",
        titleEn: "Part A – Assessment of resources (12 marks)",
        blocks: [
          {
            topic: "FL.ANG.STRUCTURES",
            titleFr: "Exercice 1 – Transformations (12 points)",
            titleEn: "Exercise 1 – Transformations (12 marks)",
            stemFr: "Choisis la bonne transformation.",
            stemEn: "Choose the correct transformation.",
            questions: [
              mcq({ d: 2, points: 4, fr: "Passive of 'Someone has stolen my bag':", en: "Passive of 'Someone has stolen my bag':", c: [{ fr: "My bag has been stolen.", en: "My bag has been stolen." }, { fr: "My bag has stolen.", en: "My bag has stolen." }, { fr: "My bag is stealing.", en: "My bag is stealing." }, { fr: "My bag was stole.", en: "My bag was stole." }], ok: 0, sFr: ["Present perfect passif : has/have been + participe.", "« My bag has been stolen »."], sEn: ["Present perfect passive: has/have been + participle.", "'My bag has been stolen'."] }),
              mcq({ d: 2, points: 4, fr: "Reported form of: He asked, 'Where do you live?'", en: "Reported form of: He asked, 'Where do you live?'", c: [{ fr: "He asked where I lived.", en: "He asked where I lived." }, { fr: "He asked where do I live.", en: "He asked where do I live." }, { fr: "He asked where I live?", en: "He asked where I live?" }, { fr: "He asked where did I live.", en: "He asked where did I live." }], ok: 0, sFr: ["Au discours indirect, on garde l'ordre sujet-verbe et on recule le temps.", "« He asked where I lived »."], sEn: ["In reported speech, keep subject-verb order and backshift the tense.", "'He asked where I lived'."] }),
              tf({ d: 2, points: 4, fr: "True or false: the tag for 'She can swim' is ', can't she?'", en: "True or false: the tag for 'She can swim' is ', can't she?'", ok: true, sFr: ["L'auxiliaire « can » se reprend au négatif dans le tag.", "« can't she? » : l'affirmation est vraie."], sEn: ["The auxiliary 'can' is echoed negatively in the tag.", "'can't she?': the statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (8 points)",
        titleEn: "Part B – Assessment of skills (8 marks)",
        blocks: [
          {
            topic: "FL.ANG.COMPOSITION",
            titleFr: "Composition – Opinion essay (8 points)",
            titleEn: "Composition – Opinion essay (8 marks)",
            stemFr: "Write an essay (about 25 lines): 'A good education is the best gift parents can give.' Discuss.",
            stemEn: "Write an essay (about 25 lines): 'A good education is the best gift parents can give.' Discuss.",
            questions: [
              essay({ d: 3, fr: "Rédige l'essai en anglais : introduction, arguments, nuance, conclusion.", en: "Write the essay in English: introduction, arguments, a nuance, conclusion.", rubric: grille(2, 4, 2), sFr: ["Arguments développés et nuancés, exemples concrets.", "Langue correcte et plan clair."], sEn: ["Developed, nuanced arguments with concrete examples.", "Correct language and a clear plan."] }),
            ],
          },
        ],
      },
    ],
  }),

  paper({
    id: "paper-bac_a-ang-3",
    exam: "BAC_A",
    subject: "ANG",
    kind: "PAPER",
    titleFr: "Baccalauréat A – Anglais, sujet type n° 3",
    titleEn: "Baccalaureate A – English, model paper no. 3",
    durationMin: mockMinutes("BAC_A", "ANG", 3, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (12 points)",
        titleEn: "Part A – Assessment of resources (12 marks)",
        blocks: [
          {
            topic: "FL.ANG.VOCABULARY",
            titleFr: "Exercice 1 – Vocabulaire et formation des mots (12 points)",
            titleEn: "Exercise 1 – Vocabulary and word formation (12 marks)",
            stemFr: "Choisis le mot correct.",
            stemEn: "Choose the correct word.",
            questions: [
              mcq({ d: 2, points: 4, fr: "The noun formed from the verb 'to decide' is:", en: "The noun formed from the verb 'to decide' is:", c: [{ fr: "decision", en: "decision" }, { fr: "decisive", en: "decisive" }, { fr: "decidedly", en: "decidedly" }, { fr: "deciding", en: "deciding" }], ok: 0, sFr: ["Le nom dérivé de « decide » est « decision ».", "« decisive » est un adjectif."], sEn: ["The noun from 'decide' is 'decision'.", "'decisive' is an adjective."] }),
              mcq({ d: 2, points: 4, fr: "Choose the correct word: 'She gave a very ___ speech.' (inspire)", en: "Choose the correct word: 'She gave a very ___ speech.' (inspire)", c: [{ fr: "inspiring", en: "inspiring" }, { fr: "inspiration", en: "inspiration" }, { fr: "inspires", en: "inspires" }, { fr: "inspire", en: "inspire" }], ok: 0, sFr: ["Devant le nom « speech », il faut un adjectif.", "« inspiring »."], sEn: ["Before the noun 'speech', an adjective is needed.", "'inspiring'."] }),
              tf({ d: 1, points: 4, fr: "True or false: the opposite of 'possible' formed with a prefix is 'impossible'.", en: "True or false: the opposite of 'possible' formed with a prefix is 'impossible'.", ok: true, sFr: ["Le préfixe « im- » forme le contraire de « possible ».", "L'affirmation est vraie."], sEn: ["The prefix 'im-' forms the opposite of 'possible'.", "The statement is true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (8 points)",
        titleEn: "Part B – Assessment of skills (8 marks)",
        blocks: [
          {
            topic: "FL.ANG.COMPOSITION",
            titleFr: "Composition – Letter to the editor (8 points)",
            titleEn: "Composition – Letter to the editor (8 marks)",
            stemFr: "Write a letter (about 25 lines) to a newspaper about the importance of keeping your town clean.",
            stemEn: "Write a letter (about 25 lines) to a newspaper about the importance of keeping your town clean.",
            questions: [
              essay({ d: 3, fr: "Rédige la lettre en anglais : en-tête, problème, deux propositions, formule de clôture.", en: "Write the letter in English: heading, problem, two proposals, closing formula.", rubric: grille(2, 4, 2), sFr: ["Format de lettre respecté et registre approprié.", "Deux propositions concrètes et réalistes."], sEn: ["Letter format respected and an appropriate register.", "Two concrete, realistic proposals."] }),
            ],
          },
        ],
      },
    ],
  }),
];
