// Épreuves de séquence CEP (CM2), séquences 2 à 6. Complète content-papers-cep.mts (sujets type + séquence 1).
// Niveau CM2, bilingue, sans figure. Notions = codes CEP.* de content-cep.mts. examCode "CEP" (pas de classe CM2).
// Une séquence CEP = 2 exercices courts sur des notions différentes, au format APC (ressources / compétences).
import { paper, type PaperSeed, type PaperBlock } from "./paper-kit.mts";
import { mcq, num, essay } from "./kit.mts";

type Qs = PaperBlock["questions"];
const B = (topic: string, titleFr: string, titleEn: string, questions: Qs): PaperBlock =>
  ({ topic, titleFr, titleEn, stemFr: "", stemEn: "", questions });

// Fabrique une séquence CEP : deux exercices, matière et numéro donnés.
const seq = (subject: string, s: number, titleFr: string, titleEn: string, durationMin: number, b1: PaperBlock, b2: PaperBlock): PaperSeed =>
  paper({
    id: `seq-cep-${subject.toLowerCase()}-s${s}`, exam: "CEP", subject, kind: "SEQUENCE", sequence: s, durationMin,
    titleFr, titleEn,
    parts: [{ titleFr: `Séquence ${s} (15 points)`, titleEn: `Sequence ${s} (15 points)`, blocks: [b1, b2] }],
  });

const M = "Mathématiques", MA = "Mathematics", FRn = "Français", FRa = "French", EV = "Éveil", EVa = "General awareness";

// ───────────── Mathématiques ─────────────
const MATH: PaperSeed[] = [
  seq("MATH", 2, `CEP – ${M} – Séquence 2`, `CEP – ${MA} – Sequence 2`, 45,
    B("CEP.MATH_FRACTIONS", "Exercice 1 – Fractions (7 points)", "Exercise 1 – Fractions (7 points)", [
      mcq({ d: 1, points: 4, fr: "Quelle fraction représente la moitié d'un gâteau ?", en: "Which fraction is half of a cake?",
        c: ["1/2", { fr: "1/4", en: "1/4", whyFr: "1/4 est le quart.", whyEn: "1/4 is a quarter." }, { fr: "2/2", en: "2/2", whyFr: "2/2 est le gâteau entier.", whyEn: "2/2 is the whole cake." }, { fr: "1/3", en: "1/3", whyFr: "1/3 est le tiers.", whyEn: "1/3 is a third." }],
        ok: 0, sFr: ["La moitié, c'est 1 part sur 2.", "La fraction est 1/2."], sEn: ["A half is 1 part out of 2.", "The fraction is 1/2."] }),
      num({ d: 2, points: 3, fr: "Combien font 1/4 + 1/4 ? Donne le résultat en quarts (écris le nombre de quarts).", en: "What is 1/4 + 1/4? Give the result in quarters (write the number of quarters).",
        ans: 2, sFr: ["1/4 + 1/4 = 2/4.", "Cela fait 2 quarts."], sEn: ["1/4 + 1/4 = 2/4.", "That is 2 quarters."] }),
    ]),
    B("CEP.MATH_PROBLEMES", "Exercice 2 – Problème (8 points)", "Exercise 2 – Word problem (8 points)", [
      num({ d: 1, points: 8, fr: "Un sac contient 48 billes partagées également entre 6 enfants. Combien de billes a chaque enfant ?", en: "A bag has 48 marbles shared equally among 6 children. How many does each child get?",
        ans: 8, sFr: ["On divise : 48 ÷ 6.", "48 ÷ 6 = 8 billes."], sEn: ["Divide: 48 ÷ 6.", "48 ÷ 6 = 8 marbles."] }),
    ])),
  seq("MATH", 3, `CEP – ${M} – Séquence 3`, `CEP – ${MA} – Sequence 3`, 45,
    B("CEP.MATH_GEOMETRIE", "Exercice 1 – Géométrie (7 points)", "Exercise 1 – Geometry (7 points)", [
      num({ d: 1, points: 4, fr: "Un rectangle mesure 6 cm de long et 4 cm de large. Quel est son périmètre, en cm ?", en: "A rectangle is 6 cm long and 4 cm wide. What is its perimeter, in cm?",
        ans: 20, sFr: ["Périmètre = (longueur + largeur) × 2.", "(6 + 4) × 2 = 20 cm."], sEn: ["Perimeter = (length + width) × 2.", "(6 + 4) × 2 = 20 cm."] }),
      num({ d: 2, points: 3, fr: "Quelle est l'aire de ce rectangle, en cm² ?", en: "What is the area of this rectangle, in cm²?",
        ans: 24, sFr: ["Aire d'un rectangle = longueur × largeur.", "6 × 4 = 24 cm²."], sEn: ["Area of a rectangle = length × width.", "6 × 4 = 24 cm²."] }),
    ]),
    B("CEP.MATH_MESURES", "Exercice 2 – Mesures (8 points)", "Exercise 2 – Measures (8 points)", [
      num({ d: 1, points: 8, fr: "Convertis 3 km en mètres.", en: "Convert 3 km into metres.",
        ans: 3000, sFr: ["1 km = 1 000 m.", "3 × 1 000 = 3 000 m."], sEn: ["1 km = 1,000 m.", "3 × 1,000 = 3,000 m."] }),
    ])),
  seq("MATH", 4, `CEP – ${M} – Séquence 4`, `CEP – ${MA} – Sequence 4`, 45,
    B("CEP.MATH_NUMERATION", "Exercice 1 – Numération (7 points)", "Exercise 1 – Numbers (7 points)", [
      num({ d: 1, points: 4, fr: "Écris en chiffres : cinq mille sept cent quatre-vingts.", en: "Write in digits: five thousand seven hundred and eighty.",
        ans: 5780, sFr: ["Cinq mille = 5 000, sept cents = 700, quatre-vingts = 80.", "5 000 + 700 + 80 = 5 780."], sEn: ["Five thousand = 5,000, seven hundred = 700, eighty = 80.", "5,000 + 700 + 80 = 5,780."] }),
      num({ d: 2, points: 3, fr: "Quel est le nombre juste après 3 999 ?", en: "Which number comes right after 3,999?",
        ans: 4000, sFr: ["On ajoute 1 à 3 999.", "3 999 + 1 = 4 000."], sEn: ["Add 1 to 3,999.", "3,999 + 1 = 4,000."] }),
    ]),
    B("CEP.MATH_PROBLEMES", "Exercice 2 – Problème (8 points)", "Exercise 2 – Word problem (8 points)", [
      num({ d: 1, points: 8, fr: "Papa achète 3 kg de riz à 650 F le kilo. Combien paie-t-il ?", en: "Dad buys 3 kg of rice at 650 F per kilo. How much does he pay?",
        ans: 1950, sFr: ["Prix = prix du kilo × nombre de kilos.", "650 × 3 = 1 950 F."], sEn: ["Price = price per kilo × number of kilos.", "650 × 3 = 1,950 F."] }),
    ])),
  seq("MATH", 5, `CEP – ${M} – Séquence 5`, `CEP – ${MA} – Sequence 5`, 45,
    B("CEP.MATH_FRACTIONS", "Exercice 1 – Fractions (7 points)", "Exercise 1 – Fractions (7 points)", [
      mcq({ d: 1, points: 7, fr: "Quelle fraction est la plus grande : 1/2 ou 1/4 ?", en: "Which fraction is larger: 1/2 or 1/4?",
        c: [{ fr: "1/2", en: "1/2" }, { fr: "1/4", en: "1/4", whyFr: "Plus on partage en parts, plus chaque part est petite.", whyEn: "The more parts, the smaller each part." }, { fr: "elles sont égales", en: "they are equal", whyFr: "1/2 = 2/4, donc 1/2 est plus grand.", whyEn: "1/2 = 2/4, so 1/2 is larger." }, { fr: "on ne peut pas savoir", en: "we cannot tell", whyFr: "On peut comparer : 1/2 > 1/4.", whyEn: "We can compare: 1/2 > 1/4." }],
        ok: 0, sFr: ["1/2 = 2/4 et 2/4 > 1/4.", "1/2 est plus grand que 1/4."], sEn: ["1/2 = 2/4 and 2/4 > 1/4.", "1/2 is larger than 1/4."] }),
    ]),
    B("CEP.MATH_MESURES", "Exercice 2 – Mesures (8 points)", "Exercise 2 – Measures (8 points)", [
      num({ d: 1, points: 8, fr: "Un bidon contient 5 litres d'eau. Combien de centilitres cela fait-il ?", en: "A can holds 5 litres of water. How many centilitres is that?",
        ans: 500, sFr: ["1 litre = 100 centilitres.", "5 × 100 = 500 cL."], sEn: ["1 litre = 100 centilitres.", "5 × 100 = 500 cL."] }),
    ])),
  seq("MATH", 6, `CEP – ${M} – Séquence 6`, `CEP – ${MA} – Sequence 6`, 45,
    B("CEP.MATH_GEOMETRIE", "Exercice 1 – Géométrie (7 points)", "Exercise 1 – Geometry (7 points)", [
      mcq({ d: 1, points: 7, fr: "Combien de côtés a un triangle ?", en: "How many sides does a triangle have?",
        c: ["3", { fr: "4", en: "4", whyFr: "4 côtés, c'est un quadrilatère.", whyEn: "4 sides is a quadrilateral." }, { fr: "2", en: "2", whyFr: "Avec 2 côtés on ne ferme pas une figure.", whyEn: "Two sides do not close a shape." }, { fr: "5", en: "5", whyFr: "5 côtés, c'est un pentagone.", whyEn: "5 sides is a pentagon." }],
        ok: 0, sFr: ["« Tri » veut dire trois.", "Un triangle a 3 côtés."], sEn: ["« Tri » means three.", "A triangle has 3 sides."] }),
    ]),
    B("CEP.MATH_PROBLEMES", "Exercice 2 – Problème (8 points)", "Exercise 2 – Word problem (8 points)", [
      num({ d: 1, points: 8, fr: "Une marchande a 2 000 F. Elle achète des tomates pour 1 350 F. Combien lui reste-t-il ?", en: "A seller has 2,000 F. She buys tomatoes for 1,350 F. How much is left?",
        ans: 650, sFr: ["Reste = ce qu'on avait − ce qu'on dépense.", "2 000 − 1 350 = 650 F."], sEn: ["Left = had − spent.", "2,000 − 1,350 = 650 F."] }),
    ])),
];

// ───────────── Français ─────────────
const FR: PaperSeed[] = [
  seq("FR", 2, `CEP – ${FRn} – Séquence 2`, `CEP – ${FRa} – Sequence 2`, 45,
    B("CEP.FR_GRAMMAIRE", "Exercice 1 – Grammaire (7 points)", "Exercise 1 – Grammar (7 points)", [
      mcq({ d: 1, points: 7, fr: "Dans « Les oiseaux chantent », quel est le sujet du verbe ?", en: "In « Les oiseaux chantent » (The birds sing), what is the subject of the verb?",
        c: [{ fr: "Les oiseaux", en: "Les oiseaux (the birds)" }, { fr: "chantent", en: "chantent (sing)", whyFr: "« chantent » est le verbe.", whyEn: "« chantent » is the verb." }, { fr: "Les", en: "Les (the)", whyFr: "« Les » est seulement l'article.", whyEn: "« Les » is only the article." }, { fr: "il n'y en a pas", en: "there is none", whyFr: "Toute phrase a un sujet.", whyEn: "Every sentence has a subject." }],
        ok: 0, sFr: ["Le sujet fait l'action. Qui chante ? Les oiseaux.", "Le sujet est « Les oiseaux »."], sEn: ["The subject does the action. Who sings? The birds.", "The subject is « Les oiseaux »."] }),
    ]),
    B("CEP.FR_CONJUGAISON", "Exercice 2 – Conjugaison (8 points)", "Exercise 2 – Verb tenses (8 points)", [
      mcq({ d: 1, points: 8, fr: "Conjugue « chanter » au présent avec « tu ».", en: "Conjugate « chanter » (to sing) in the present with « tu ».",
        c: [{ fr: "tu chantes", en: "tu chantes" }, { fr: "tu chante", en: "tu chante", whyFr: "Avec « tu », on ajoute -es.", whyEn: "With « tu », add -es." }, { fr: "tu chantent", en: "tu chantent", whyFr: "-ent va avec « ils ».", whyEn: "-ent goes with « ils »." }, { fr: "tu chanter", en: "tu chanter", whyFr: "C'est l'infinitif, pas conjugué.", whyEn: "That is the infinitive, not conjugated." }],
        ok: 0, sFr: ["Verbe en -er, avec « tu » : terminaison -es.", "« tu chantes »."], sEn: ["-er verb, with « tu »: ending -es.", "« tu chantes »."] }),
    ])),
  seq("FR", 3, `CEP – ${FRn} – Séquence 3`, `CEP – ${FRa} – Sequence 3`, 45,
    B("CEP.FR_GRAMMAIRE", "Exercice 1 – Grammaire (7 points)", "Exercise 1 – Grammar (7 points)", [
      mcq({ d: 1, points: 7, fr: "Quel mot est un nom dans « Le soleil brille » ?", en: "Which word is a noun in « Le soleil brille » (The sun shines)?",
        c: [{ fr: "soleil", en: "soleil (sun)" }, { fr: "brille", en: "brille (shines)", whyFr: "« brille » est un verbe.", whyEn: "« brille » is a verb." }, { fr: "Le", en: "Le (the)", whyFr: "« Le » est un article.", whyEn: "« Le » is an article." }, { fr: "il n'y en a pas", en: "there is none", whyFr: "« soleil » est un nom.", whyEn: "« soleil » is a noun." }],
        ok: 0, sFr: ["Un nom désigne une chose, un être.", "« soleil » est le nom."], sEn: ["A noun names a thing or being.", "« soleil » is the noun."] }),
    ]),
    B("CEP.FR_PRODUCTION", "Exercice 2 – Production (8 points)", "Exercise 2 – Writing (8 points)", [
      essay({ d: 2, fr: "En deux phrases, dis quel est ton jeu préféré et pourquoi.", en: "In two sentences, say what your favourite game is and why.",
        rubric: [["idees", "Idées claires", "Clear ideas", 4], ["langue", "Phrases correctes", "Correct sentences", 4]],
        sFr: ["Nomme le jeu, puis donne une raison.", "Relis pour les points et les majuscules."], sEn: ["Name the game, then give a reason.", "Reread for full stops and capitals."] }),
    ])),
  seq("FR", 4, `CEP – ${FRn} – Séquence 4`, `CEP – ${FRa} – Sequence 4`, 45,
    B("CEP.FR_CONJUGAISON", "Exercice 1 – Conjugaison (7 points)", "Exercise 1 – Verb tenses (7 points)", [
      mcq({ d: 1, points: 7, fr: "Mets « nous jouons » au futur simple.", en: "Put « nous jouons » (we play) into the simple future.",
        c: [{ fr: "nous jouerons", en: "nous jouerons" }, { fr: "nous jouions", en: "nous jouions", whyFr: "C'est l'imparfait.", whyEn: "That is the imperfect." }, { fr: "nous jouons", en: "nous jouons", whyFr: "C'est le présent.", whyEn: "That is the present." }, { fr: "nous jouer", en: "nous jouer", whyFr: "C'est l'infinitif.", whyEn: "That is the infinitive." }],
        ok: 0, sFr: ["Au futur, « jouer » + -ons avec « nous » : jouerons.", "« nous jouerons »."], sEn: ["In the future, « jouer » + -ons with « nous »: jouerons.", "« nous jouerons »."] }),
    ]),
    B("CEP.FR_PRODUCTION", "Exercice 2 – Production (8 points)", "Exercise 2 – Writing (8 points)", [
      essay({ d: 2, fr: "Écris deux ou trois phrases pour décrire ta maison.", en: "Write two or three sentences describing your home.",
        rubric: [["idees", "Idées claires", "Clear ideas", 4], ["langue", "Phrases correctes et ponctuées", "Correct, punctuated sentences", 4]],
        sFr: ["Dis où elle est et ce qu'il y a dedans.", "Fais des phrases courtes et relis-toi."], sEn: ["Say where it is and what is inside.", "Write short sentences and reread."] }),
    ])),
  seq("FR", 5, `CEP – ${FRn} – Séquence 5`, `CEP – ${FRa} – Sequence 5`, 45,
    B("CEP.FR_GRAMMAIRE", "Exercice 1 – Grammaire (7 points)", "Exercise 1 – Grammar (7 points)", [
      mcq({ d: 1, points: 7, fr: "Quel est le contraire de « grand » ?", en: "What is the opposite of « grand » (big)?",
        c: [{ fr: "petit", en: "petit (small)" }, { fr: "gros", en: "gros (fat)", whyFr: "« gros » n'est pas le contraire de « grand ».", whyEn: "« gros » is not the opposite of « grand »." }, { fr: "long", en: "long (long)", whyFr: "« long » parle de la longueur.", whyEn: "« long » is about length." }, { fr: "haut", en: "haut (high)", whyFr: "« haut » parle de la hauteur.", whyEn: "« haut » is about height." }],
        ok: 0, sFr: ["Le contraire de grand, c'est petit.", "La réponse est « petit »."], sEn: ["The opposite of big is small.", "The answer is « petit »."] }),
    ]),
    B("CEP.FR_CONJUGAISON", "Exercice 2 – Conjugaison (8 points)", "Exercise 2 – Verb tenses (8 points)", [
      mcq({ d: 1, points: 8, fr: "Conjugue « finir » au présent avec « nous ».", en: "Conjugate « finir » (to finish) in the present with « nous ».",
        c: [{ fr: "nous finissons", en: "nous finissons" }, { fr: "nous finons", en: "nous finons", whyFr: "Verbe en -ir : -issons avec « nous ».", whyEn: "-ir verb: -issons with « nous »." }, { fr: "nous finissez", en: "nous finissez", whyFr: "-ez va avec « vous ».", whyEn: "-ez goes with « vous »." }, { fr: "nous finir", en: "nous finir", whyFr: "C'est l'infinitif.", whyEn: "That is the infinitive." }],
        ok: 0, sFr: ["Verbe en -ir du 2e groupe : « nous finissons ».", "« nous finissons »."], sEn: ["Second-group -ir verb: « nous finissons ».", "« nous finissons »."] }),
    ])),
  seq("FR", 6, `CEP – ${FRn} – Séquence 6`, `CEP – ${FRa} – Sequence 6`, 45,
    B("CEP.FR_CONJUGAISON", "Exercice 1 – Conjugaison (7 points)", "Exercise 1 – Verb tenses (7 points)", [
      mcq({ d: 1, points: 7, fr: "Mets « il mange » au passé composé.", en: "Put « il mange » (he eats) into the passé composé.",
        c: [{ fr: "il a mangé", en: "il a mangé" }, { fr: "il mangeait", en: "il mangeait", whyFr: "C'est l'imparfait.", whyEn: "That is the imperfect." }, { fr: "il mangera", en: "il mangera", whyFr: "C'est le futur.", whyEn: "That is the future." }, { fr: "il manger", en: "il manger", whyFr: "C'est l'infinitif.", whyEn: "That is the infinitive." }],
        ok: 0, sFr: ["Passé composé = avoir au présent + participe passé.", "« il a mangé »."], sEn: ["Passé composé = « avoir » (present) + past participle.", "« il a mangé »."] }),
    ]),
    B("CEP.FR_PRODUCTION", "Exercice 2 – Production (8 points)", "Exercise 2 – Writing (8 points)", [
      essay({ d: 2, fr: "Raconte en quelques phrases ce que tu as fait hier soir.", en: "In a few sentences, tell what you did last night.",
        rubric: [["idees", "Idées dans l'ordre", "Ideas in order", 4], ["langue", "Verbes au passé corrects", "Correct past-tense verbs", 4]],
        sFr: ["Utilise le passé (hier soir).", "Range tes idées dans l'ordre et relis-toi."], sEn: ["Use the past tense (last night).", "Order your ideas and reread."] }),
    ])),
];

// ───────────── Éveil (sciences, civisme, histoire-géographie) ─────────────
const EVEIL: PaperSeed[] = [
  seq("SVT", 2, `CEP – ${EV} – Séquence 2`, `CEP – ${EVa} – Sequence 2`, 40,
    B("CEP.SCI_CORPS", "Exercice 1 – Le corps (8 points)", "Exercise 1 – The body (8 points)", [
      mcq({ d: 1, points: 8, fr: "Avec quel organe sentons-nous les odeurs ?", en: "Which organ do we smell with?",
        c: [{ fr: "le nez", en: "the nose" }, { fr: "l'oreille", en: "the ear", whyFr: "L'oreille sert à entendre.", whyEn: "The ear is for hearing." }, { fr: "l'œil", en: "the eye", whyFr: "L'œil sert à voir.", whyEn: "The eye is for seeing." }, { fr: "la langue", en: "the tongue", whyFr: "La langue sert au goût.", whyEn: "The tongue is for taste." }],
        ok: 0, sFr: ["L'odorat se fait par le nez.", "L'organe est le nez."], sEn: ["Smell works through the nose.", "The organ is the nose."] }),
    ]),
    B("CEP.HIST_CAMEROUN", "Exercice 2 – Histoire (7 points)", "Exercise 2 – History (7 points)", [
      num({ d: 1, points: 7, fr: "En quelle année a eu lieu la réunification des deux Cameroun ?", en: "In which year did the two Cameroons reunify?",
        ans: 1961, sFr: ["La réunification a lieu en 1961, après l'indépendance de 1960.", "La réponse est 1961."], sEn: ["Reunification took place in 1961, after independence in 1960.", "The answer is 1961."] }),
    ])),
  seq("SVT", 3, `CEP – ${EV} – Séquence 3`, `CEP – ${EVa} – Sequence 3`, 40,
    B("CEP.SCI_ENVIRONNEMENT", "Exercice 1 – Environnement (8 points)", "Exercise 1 – Environment (8 points)", [
      mcq({ d: 1, points: 8, fr: "Que faut-il faire des ordures pour garder le quartier propre ?", en: "What should be done with rubbish to keep the neighbourhood clean?",
        c: [{ fr: "les jeter dans une poubelle", en: "put it in a bin" }, { fr: "les jeter dans la rue", en: "throw it in the street", whyFr: "Cela salit et rend malade.", whyEn: "That dirties the area and spreads illness." }, { fr: "les brûler dans la maison", en: "burn it inside the house", whyFr: "C'est dangereux et pollue l'air.", whyEn: "That is dangerous and pollutes the air." }, { fr: "les jeter dans le ruisseau", en: "throw it in the stream", whyFr: "Cela pollue l'eau.", whyEn: "That pollutes the water." }],
        ok: 0, sFr: ["Les ordures vont dans une poubelle, puis au ramassage.", "On les jette dans une poubelle."], sEn: ["Rubbish goes in a bin, then to collection.", "Put it in a bin."] }),
    ]),
    B("CEP.GEO_CAMEROUN", "Exercice 2 – Géographie (7 points)", "Exercise 2 – Geography (7 points)", [
      mcq({ d: 1, points: 7, fr: "Quelle est la capitale politique du Cameroun ?", en: "What is the political capital of Cameroon?",
        c: [{ fr: "Yaoundé", en: "Yaoundé" }, { fr: "Douala", en: "Douala", whyFr: "Douala est la capitale économique.", whyEn: "Douala is the economic capital." }, { fr: "Bafoussam", en: "Bafoussam", whyFr: "Bafoussam n'est pas la capitale.", whyEn: "Bafoussam is not the capital." }, { fr: "Garoua", en: "Garoua", whyFr: "Garoua n'est pas la capitale.", whyEn: "Garoua is not the capital." }],
        ok: 0, sFr: ["La capitale politique est Yaoundé.", "Douala est la capitale économique."], sEn: ["The political capital is Yaoundé.", "Douala is the economic capital."] }),
    ])),
  seq("SVT", 4, `CEP – ${EV} – Séquence 4`, `CEP – ${EVa} – Sequence 4`, 40,
    B("CEP.SCI_SANTE", "Exercice 1 – Santé (8 points)", "Exercise 1 – Health (8 points)", [
      mcq({ d: 1, points: 8, fr: "Que faut-il faire avant de manger pour rester en bonne santé ?", en: "What should you do before eating to stay healthy?",
        c: [{ fr: "se laver les mains", en: "wash your hands" }, { fr: "courir dehors", en: "run outside", whyFr: "Courir ne protège pas des microbes.", whyEn: "Running does not protect from germs." }, { fr: "regarder la télévision", en: "watch television", whyFr: "Cela n'a aucun lien avec l'hygiène.", whyEn: "That has nothing to do with hygiene." }, { fr: "dormir", en: "sleep", whyFr: "Le sommeil est utile, mais pas avant de manger.", whyEn: "Sleep is useful, but not right before eating." }],
        ok: 0, sFr: ["Se laver les mains enlève les microbes.", "On se lave les mains avant de manger."], sEn: ["Washing hands removes germs.", "Wash your hands before eating."] }),
    ]),
    B("CEP.ECM_SYMBOLES", "Exercice 2 – Civisme (7 points)", "Exercise 2 – Civics (7 points)", [
      mcq({ d: 1, points: 7, fr: "Comment s'appelle l'hymne national du Cameroun ?", en: "What is the name of Cameroon's national anthem?",
        c: [{ fr: "Ô Cameroun, berceau de nos ancêtres", en: "O Cameroon, Cradle of our Fathers" }, { fr: "La Marseillaise", en: "La Marseillaise", whyFr: "C'est l'hymne de la France.", whyEn: "That is France's anthem." }, { fr: "God Save the King", en: "God Save the King", whyFr: "C'est l'hymne du Royaume-Uni.", whyEn: "That is the UK's anthem." }, { fr: "il n'y en a pas", en: "there is none", whyFr: "Le Cameroun a un hymne national.", whyEn: "Cameroon has a national anthem." }],
        ok: 0, sFr: ["L'hymne du Cameroun est « Ô Cameroun, berceau de nos ancêtres ».", "C'est la bonne réponse."], sEn: ["Cameroon's anthem is « O Cameroon, Cradle of our Fathers ».", "That is the answer."] }),
    ])),
  seq("SVT", 5, `CEP – ${EV} – Séquence 5`, `CEP – ${EVa} – Sequence 5`, 40,
    B("CEP.SCI_CORPS", "Exercice 1 – Le corps (8 points)", "Exercise 1 – The body (8 points)", [
      mcq({ d: 1, points: 8, fr: "Que faut-il manger pour bien grandir ?", en: "What should you eat to grow well?",
        c: [{ fr: "des aliments variés (fruits, légumes, poisson…)", en: "varied foods (fruit, vegetables, fish…)" }, { fr: "seulement des bonbons", en: "only sweets", whyFr: "Trop de sucre abîme les dents et la santé.", whyEn: "Too much sugar harms teeth and health." }, { fr: "rien le matin", en: "nothing in the morning", whyFr: "Il faut prendre un petit-déjeuner.", whyEn: "You need breakfast." }, { fr: "seulement du pain", en: "only bread", whyFr: "Un seul aliment ne suffit pas.", whyEn: "A single food is not enough." }],
        ok: 0, sFr: ["Une alimentation variée apporte tout ce qu'il faut.", "Il faut manger varié."], sEn: ["A varied diet gives everything the body needs.", "Eat a varied diet."] }),
    ]),
    B("CEP.ECM_CITOYEN", "Exercice 2 – Civisme (7 points)", "Exercise 2 – Civics (7 points)", [
      mcq({ d: 1, points: 7, fr: "Comment doit se comporter un bon citoyen envers les biens publics (école, route) ?", en: "How should a good citizen treat public property (school, road)?",
        c: [{ fr: "les respecter et en prendre soin", en: "respect and look after them" }, { fr: "les abîmer", en: "damage them", whyFr: "C'est le contraire du civisme.", whyEn: "That is the opposite of good citizenship." }, { fr: "les voler", en: "steal them", whyFr: "Voler est interdit.", whyEn: "Stealing is forbidden." }, { fr: "les salir", en: "dirty them", whyFr: "Il faut garder les lieux publics propres.", whyEn: "Public places must be kept clean." }],
        ok: 0, sFr: ["Les biens publics sont à tous : on en prend soin.", "Il faut les respecter."], sEn: ["Public property belongs to everyone: take care of it.", "Respect it."] }),
    ])),
  seq("SVT", 6, `CEP – ${EV} – Séquence 6`, `CEP – ${EVa} – Sequence 6`, 40,
    B("CEP.SCI_ENVIRONNEMENT", "Exercice 1 – Sciences (8 points)", "Exercise 1 – Science (8 points)", [
      mcq({ d: 1, points: 8, fr: "D'où vient la pluie ?", en: "Where does rain come from?",
        c: [{ fr: "de l'eau qui s'évapore puis retombe des nuages", en: "water that evaporates then falls from clouds" }, { fr: "des arbres", en: "from trees", whyFr: "Les arbres ne fabriquent pas la pluie.", whyEn: "Trees do not make rain." }, { fr: "du vent seul", en: "from wind alone", whyFr: "Le vent déplace les nuages mais ne crée pas l'eau.", whyEn: "Wind moves clouds but does not create water." }, { fr: "du feu", en: "from fire", whyFr: "Le feu n'a aucun rapport avec la pluie.", whyEn: "Fire has nothing to do with rain." }],
        ok: 0, sFr: ["L'eau s'évapore, forme des nuages, puis retombe en pluie.", "C'est le cycle de l'eau."], sEn: ["Water evaporates, forms clouds, then falls as rain.", "That is the water cycle."] }),
    ]),
    B("CEP.HIST_CAMEROUN", "Exercice 2 – Histoire (7 points)", "Exercise 2 – History (7 points)", [
      mcq({ d: 1, points: 7, fr: "Quel pays a colonisé le Cameroun en premier, à partir de 1884 ?", en: "Which country first colonised Cameroon, from 1884?",
        c: [{ fr: "l'Allemagne", en: "Germany" }, { fr: "la France", en: "France", whyFr: "La France administre le Cameroun après 1916, pas en premier.", whyEn: "France administered Cameroon after 1916, not first." }, { fr: "l'Angleterre", en: "England", whyFr: "L'Angleterre administre une partie après 1916.", whyEn: "England administered a part after 1916." }, { fr: "le Nigeria", en: "Nigeria", whyFr: "Le Nigeria n'a pas colonisé le Cameroun.", whyEn: "Nigeria did not colonise Cameroon." }],
        ok: 0, sFr: ["La colonisation allemande commence en 1884.", "Le premier pays est l'Allemagne."], sEn: ["German colonisation began in 1884.", "The first country is Germany."] }),
    ])),
];

export const PAPERS_CEP_SEQ: PaperSeed[] = [...MATH, ...FR, ...EVEIL];
