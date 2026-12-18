// Épreuves CEP (CM2) : sujets type examen et épreuves de séquence, au format officiel, en plus court.
// Le CEP n'avait aucune épreuve blanche. Niveau CM2, énoncés simples et bilingues, sans figure.
// Les notions évaluées viennent de content-cep.mts (codes CEP.*). Toutes les épreuves visent l'examen "CEP"
// (il n'existe pas de classe CM2 au catalogue, et classesFor("CEP") est vide : l'élève CEP ne voit que les
// épreuves d'examCode "CEP"). Les séquences gardent exam "CEP" + un numéro de séquence.
import { paper, type PaperSeed, type PaperBlock } from "./paper-kit.mts";
import { mcq, num, essay } from "./kit.mts";

type Qs = PaperBlock["questions"];
// Exercice d'une épreuve : un énoncé commun (souvent vide au CEP) et ses questions.
const B = (topic: string, titleFr: string, titleEn: string, questions: Qs, stemFr = "", stemEn = ""): PaperBlock =>
  ({ topic, titleFr, titleEn, stemFr, stemEn, questions });

// ───────────────────────── Sujets type examen ─────────────────────────

const PAPER_MATH = paper({
  id: "paper-cep-math-1", exam: "CEP", subject: "MATH", kind: "PAPER",
  titleFr: "CEP – Mathématiques – Sujet type n°1", titleEn: "CEP – Mathematics – Practice paper 1", durationMin: 90,
  parts: [
    {
      titleFr: "Partie A – Évaluation des ressources (10 points)", titleEn: "Part A – Knowledge (10 points)",
      blocks: [
        B("CEP.MATH_NUMERATION", "Exercice 1 – Numération (4 points)", "Exercise 1 – Numbers (4 points)", [
          num({ d: 1, points: 2, fr: "Écris en chiffres le nombre : trois mille deux cent cinq.", en: "Write in digits: three thousand two hundred and five.",
            ans: 3205, sFr: ["Trois mille = 3 000, deux cents = 200, cinq = 5.", "3 000 + 200 + 5 = 3 205."], sEn: ["Three thousand = 3,000, two hundred = 200, five = 5.", "3,000 + 200 + 5 = 3,205."] }),
          mcq({ d: 1, points: 2, fr: "Dans le nombre 6 040, quel est le chiffre des dizaines ?", en: "In the number 6,040, which digit is in the tens place?",
            c: ["4", { fr: "0", en: "0", whyFr: "0 est le chiffre des unités.", whyEn: "0 is the units digit." }, { fr: "6", en: "6", whyFr: "6 est le chiffre des milliers.", whyEn: "6 is the thousands digit." }, { fr: "40", en: "40", whyFr: "On demande un seul chiffre.", whyEn: "The question asks for a single digit." }],
            ok: 0, sFr: ["De droite à gauche : unités (0), dizaines (4).", "Le chiffre des dizaines est 4."], sEn: ["Right to left: units (0), tens (4).", "The tens digit is 4."] }),
        ]),
        B("CEP.MATH_MESURES", "Exercice 2 – Mesures (3 points)", "Exercise 2 – Measures (3 points)", [
          num({ d: 1, points: 3, fr: "Convertis 2 kg en grammes.", en: "Convert 2 kg into grams.",
            ans: 2000, sFr: ["1 kg = 1 000 g.", "2 × 1 000 = 2 000 g."], sEn: ["1 kg = 1,000 g.", "2 × 1,000 = 2,000 g."] }),
        ]),
        B("CEP.MATH_GEOMETRIE", "Exercice 3 – Géométrie (3 points)", "Exercise 3 – Geometry (3 points)", [
          num({ d: 1, points: 3, fr: "Un champ carré a un côté de 8 m. Quel est son périmètre, en mètres ?", en: "A square field has a side of 8 m. What is its perimeter, in metres?",
            ans: 32, sFr: ["Périmètre d'un carré = côté × 4.", "8 × 4 = 32 m."], sEn: ["Perimeter of a square = side × 4.", "8 × 4 = 32 m."] }),
        ]),
      ],
    },
    {
      titleFr: "Partie B – Évaluation des compétences (10 points)", titleEn: "Part B – Problem solving (10 points)",
      blocks: [
        B("CEP.MATH_PROBLEMES", "Exercice 4 – Problème (10 points)", "Exercise 4 – Word problem (10 points)",
          [
            num({ d: 1, points: 5, fr: "Un commerçant achète 12 stylos à 125 F l'un. Combien paie-t-il en tout ?", en: "A trader buys 12 pens at 125 F each. How much does he pay in total?",
              ans: 1500, sFr: ["Prix total = prix d'un stylo × nombre de stylos.", "125 × 12 = 1 500 F."], sEn: ["Total = price of one pen × number of pens.", "125 × 12 = 1,500 F."] }),
            num({ d: 2, points: 5, fr: "Il revend les 12 stylos à 2 100 F en tout. Quel est son bénéfice, en francs ?", en: "He resells the 12 pens for 2,100 F in total. What is his profit, in francs?",
              ans: 600, sFr: ["Bénéfice = prix de vente − prix d'achat.", "2 100 − 1 500 = 600 F."], sEn: ["Profit = selling price − buying price.", "2,100 − 1,500 = 600 F."] }),
          ]),
      ],
    },
  ],
});

const PAPER_FR = paper({
  id: "paper-cep-fr-1", exam: "CEP", subject: "FR", kind: "PAPER",
  titleFr: "CEP – Français – Sujet type n°1", titleEn: "CEP – French – Practice paper 1", durationMin: 90,
  parts: [
    {
      titleFr: "Partie A – Langue (10 points)", titleEn: "Part A – Language (10 points)",
      blocks: [
        B("CEP.FR_GRAMMAIRE", "Exercice 1 – Grammaire (5 points)", "Exercise 1 – Grammar (5 points)", [
          mcq({ d: 1, points: 3, fr: "Dans « La petite fille lit un livre », quel est le verbe ?", en: "In « La petite fille lit un livre » (The little girl reads a book), which word is the verb?",
            c: [{ fr: "lit", en: "lit (reads)" }, { fr: "fille", en: "fille (girl)", whyFr: "« fille » est un nom.", whyEn: "« fille » is a noun." }, { fr: "petite", en: "petite (little)", whyFr: "« petite » est un adjectif.", whyEn: "« petite » is an adjective." }, { fr: "livre", en: "livre (book)", whyFr: "« livre » est un nom.", whyEn: "« livre » is a noun." }],
            ok: 0, sFr: ["Le verbe dit l'action.", "« lit » est l'action : c'est le verbe."], sEn: ["The verb names the action.", "« lit » is the action: it is the verb."] }),
          mcq({ d: 1, points: 2, fr: "Quel est le féminin de « un ami » ?", en: "What is the feminine of « un ami » (a male friend)?",
            c: [{ fr: "une amie", en: "une amie" }, { fr: "une ami", en: "une ami", whyFr: "Au féminin, on ajoute un « e ».", whyEn: "The feminine adds an « e »." }, { fr: "un amie", en: "un amie", whyFr: "« un » est masculin.", whyEn: "« un » is masculine." }, { fr: "des amis", en: "des amis", whyFr: "C'est un pluriel, pas un féminin.", whyEn: "That is a plural, not a feminine." }],
            ok: 0, sFr: ["Le féminin ajoute souvent un « e ».", "« un ami » → « une amie »."], sEn: ["The feminine often adds an « e ».", "« un ami » → « une amie »."] }),
        ]),
        B("CEP.FR_CONJUGAISON", "Exercice 2 – Conjugaison (5 points)", "Exercise 2 – Verb tenses (5 points)", [
          mcq({ d: 1, points: 3, fr: "Conjugue « être » au présent avec « ils ».", en: "Conjugate « être » (to be) in the present with « ils » (they).",
            c: [{ fr: "ils sont", en: "ils sont" }, { fr: "ils ont", en: "ils ont", whyFr: "« ils ont » vient du verbe « avoir ».", whyEn: "« ils ont » comes from « avoir » (to have)." }, { fr: "ils est", en: "ils est", whyFr: "« est » va avec « il », pas « ils ».", whyEn: "« est » goes with « il », not « ils »." }, { fr: "ils serons", en: "ils serons", whyFr: "C'est du futur, et mal écrit.", whyEn: "That is future tense, and misspelled." }],
            ok: 0, sFr: ["Au présent, « être » donne : je suis, tu es, il est, nous sommes, vous êtes, ils sont.", "« ils sont »."], sEn: ["Present of « être »: je suis, tu es, il est, nous sommes, vous êtes, ils sont.", "« ils sont »."] }),
          mcq({ d: 2, points: 2, fr: "Mets « je mange » à l'imparfait.", en: "Put « je mange » (I eat) into the imperfect tense.",
            c: [{ fr: "je mangeais", en: "je mangeais" }, { fr: "je mangerai", en: "je mangerai", whyFr: "C'est le futur.", whyEn: "That is the future." }, { fr: "je mangé", en: "je mangé", whyFr: "Forme incorrecte.", whyEn: "Incorrect form." }, { fr: "je mange", en: "je mange", whyFr: "C'est le présent.", whyEn: "That is the present." }],
            ok: 0, sFr: ["À l'imparfait, « manger » prend -ais avec « je » (on garde le « e »).", "« je mangeais »."], sEn: ["In the imperfect, « manger » takes -ais with « je » (keep the « e »).", "« je mangeais »."] }),
        ]),
      ],
    },
    {
      titleFr: "Partie B – Production d'écrits (10 points)", titleEn: "Part B – Writing (10 points)",
      blocks: [
        B("CEP.FR_PRODUCTION", "Exercice 3 – Rédaction (10 points)", "Exercise 3 – Composition (10 points)", [
          essay({ d: 2, fr: "Raconte en quelques phrases une journée à ton école : ce que tu fais le matin, à midi et le soir.",
            en: "In a few sentences, tell about a day at your school: what you do in the morning, at noon and in the evening.",
            rubric: [["idees", "Idées claires et dans l'ordre", "Clear ideas in order", 4], ["langue", "Phrases correctes et bien ponctuées", "Correct, well-punctuated sentences", 4], ["ortho", "Orthographe soignée", "Careful spelling", 2]],
            sFr: ["Fais des phrases courtes, une idée par phrase.", "Range tes idées : matin, midi, soir. Relis pour l'orthographe."],
            sEn: ["Write short sentences, one idea each.", "Order your ideas: morning, noon, evening. Reread for spelling."] }),
        ]),
      ],
    },
  ],
});

const PAPER_EVEIL = paper({
  id: "paper-cep-eveil-1", exam: "CEP", subject: "SVT", kind: "PAPER",
  titleFr: "CEP – Éveil (sciences, civisme, histoire-géographie) – Sujet type n°1", titleEn: "CEP – General awareness (science, civics, history-geography) – Practice paper 1", durationMin: 60,
  parts: [
    {
      titleFr: "Partie A – Sciences et santé (8 points)", titleEn: "Part A – Science and health (8 points)",
      blocks: [
        B("CEP.SCI_SANTE", "Exercice 1 – Santé (4 points)", "Exercise 1 – Health (4 points)", [
          mcq({ d: 1, points: 4, fr: "Comment se protège-t-on le mieux des piqûres de moustique la nuit ?", en: "What is the best protection from mosquito bites at night?",
            c: [{ fr: "dormir sous une moustiquaire", en: "sleep under a mosquito net" }, { fr: "laisser la lumière allumée", en: "leave the light on", whyFr: "La lumière n'arrête pas les moustiques.", whyEn: "Light does not stop mosquitoes." }, { fr: "boire beaucoup d'eau", en: "drink a lot of water", whyFr: "Cela ne protège pas des piqûres.", whyEn: "That does not protect from bites." }, { fr: "ouvrir les fenêtres", en: "open the windows", whyFr: "Cela laisse entrer les moustiques.", whyEn: "That lets mosquitoes in." }],
            ok: 0, sFr: ["Le moustique transmet le paludisme la nuit.", "La moustiquaire imprégnée est la meilleure protection."], sEn: ["Mosquitoes spread malaria at night.", "A treated mosquito net is the best protection."] }),
        ]),
        B("CEP.SCI_CORPS", "Exercice 2 – Le corps humain (4 points)", "Exercise 2 – The human body (4 points)", [
          mcq({ d: 1, points: 4, fr: "Quel organe fait circuler le sang dans le corps ?", en: "Which organ pumps blood around the body?",
            c: [{ fr: "le cœur", en: "the heart" }, { fr: "les poumons", en: "the lungs", whyFr: "Les poumons servent à respirer.", whyEn: "The lungs are for breathing." }, { fr: "l'estomac", en: "the stomach", whyFr: "L'estomac sert à digérer.", whyEn: "The stomach digests food." }, { fr: "les reins", en: "the kidneys", whyFr: "Les reins filtrent le sang, ils ne le pompent pas.", whyEn: "The kidneys filter blood, they do not pump it." }],
            ok: 0, sFr: ["Le cœur est un muscle qui pompe le sang.", "L'organe est le cœur."], sEn: ["The heart is a muscle that pumps blood.", "The organ is the heart."] }),
        ]),
      ],
    },
    {
      titleFr: "Partie B – Civisme, histoire et géographie (12 points)", titleEn: "Part B – Civics, history and geography (12 points)",
      blocks: [
        B("CEP.ECM_SYMBOLES", "Exercice 3 – Civisme (4 points)", "Exercise 3 – Civics (4 points)", [
          mcq({ d: 1, points: 4, fr: "Quelles sont les trois couleurs du drapeau du Cameroun ?", en: "What are the three colours of the flag of Cameroon?",
            c: [{ fr: "vert, rouge, jaune", en: "green, red, yellow" }, { fr: "bleu, blanc, rouge", en: "blue, white, red", whyFr: "Ce sont d'autres couleurs.", whyEn: "Those are other colours." }, { fr: "vert, blanc, orange", en: "green, white, orange", whyFr: "Ce ne sont pas les couleurs du Cameroun.", whyEn: "Those are not Cameroon's colours." }, { fr: "rouge, noir, jaune", en: "red, black, yellow", whyFr: "Le drapeau n'a pas de noir.", whyEn: "The flag has no black." }],
            ok: 0, sFr: ["Le drapeau a trois bandes : verte, rouge, jaune, avec une étoile d'or.", "Les couleurs sont vert, rouge, jaune."], sEn: ["The flag has three stripes: green, red, yellow, with a gold star.", "The colours are green, red, yellow."] }),
        ]),
        B("CEP.HIST_CAMEROUN", "Exercice 4 – Histoire (4 points)", "Exercise 4 – History (4 points)", [
          num({ d: 1, points: 4, fr: "En quelle année le Cameroun sous administration française est-il devenu indépendant ?", en: "In which year did French-administered Cameroon become independent?",
            ans: 1960, sFr: ["L'indépendance a lieu le 1er janvier 1960.", "La réponse est 1960."], sEn: ["Independence took place on 1 January 1960.", "The answer is 1960."] }),
        ]),
        B("CEP.GEO_CAMEROUN", "Exercice 5 – Géographie (4 points)", "Exercise 5 – Geography (4 points)", [
          num({ d: 1, points: 4, fr: "En combien de régions le Cameroun est-il divisé ?", en: "Into how many regions is Cameroon divided?",
            ans: 10, sFr: ["Le Cameroun compte 10 régions.", "La réponse est 10."], sEn: ["Cameroon has 10 regions.", "The answer is 10."] }),
        ]),
      ],
    },
  ],
});

// ───────────────────────── Épreuves de séquence (séquence 1) ─────────────────────────

const SEQ_MATH = paper({
  id: "seq-cep-math-s1", exam: "CEP", subject: "MATH", kind: "SEQUENCE", sequence: 1,
  titleFr: "CEP – Mathématiques – Séquence 1", titleEn: "CEP – Mathematics – Sequence 1", durationMin: 45,
  parts: [
    {
      titleFr: "Évaluation des ressources (10 points)", titleEn: "Knowledge (10 points)",
      blocks: [
        B("CEP.MATH_NUMERATION", "Exercice 1 – Numération (5 points)", "Exercise 1 – Numbers (5 points)", [
          num({ d: 1, points: 2, fr: "Écris en chiffres : mille deux cents.", en: "Write in digits: one thousand two hundred.",
            ans: 1200, sFr: ["Mille = 1 000, deux cents = 200.", "1 000 + 200 = 1 200."], sEn: ["One thousand = 1,000, two hundred = 200.", "1,000 + 200 = 1,200."] }),
          num({ d: 1, points: 3, fr: "Parmi 305 ; 350 ; 503, donne le plus grand nombre.", en: "Among 305; 350; 503, give the largest number.",
            ans: 503, sFr: ["On compare : 305 < 350 < 503.", "Le plus grand est 503."], sEn: ["Compare: 305 < 350 < 503.", "The largest is 503."] }),
        ]),
        B("CEP.MATH_MESURES", "Exercice 2 – Mesures (5 points)", "Exercise 2 – Measures (5 points)", [
          num({ d: 1, points: 5, fr: "Combien de minutes y a-t-il dans 2 heures ?", en: "How many minutes are there in 2 hours?",
            ans: 120, sFr: ["1 heure = 60 minutes.", "2 × 60 = 120 minutes."], sEn: ["1 hour = 60 minutes.", "2 × 60 = 120 minutes."] }),
        ]),
      ],
    },
    {
      titleFr: "Évaluation des compétences (5 points)", titleEn: "Problem solving (5 points)",
      blocks: [
        B("CEP.MATH_PROBLEMES", "Exercice 3 – Problème (5 points)", "Exercise 3 – Word problem (5 points)", [
          num({ d: 1, points: 5, fr: "Maman partage 24 oranges entre 4 enfants, à parts égales. Combien d'oranges a chaque enfant ?", en: "Mum shares 24 oranges equally among 4 children. How many does each child get?",
            ans: 6, sFr: ["On partage à parts égales : 24 ÷ 4.", "24 ÷ 4 = 6 oranges."], sEn: ["Share equally: 24 ÷ 4.", "24 ÷ 4 = 6 oranges."] }),
        ]),
      ],
    },
  ],
});

const SEQ_FR = paper({
  id: "seq-cep-fr-s1", exam: "CEP", subject: "FR", kind: "SEQUENCE", sequence: 1,
  titleFr: "CEP – Français – Séquence 1", titleEn: "CEP – French – Sequence 1", durationMin: 45,
  parts: [
    {
      titleFr: "Langue (10 points)", titleEn: "Language (10 points)",
      blocks: [
        B("CEP.FR_GRAMMAIRE", "Exercice 1 – Grammaire (5 points)", "Exercise 1 – Grammar (5 points)", [
          mcq({ d: 1, points: 5, fr: "Quel est le pluriel de « un chien » ?", en: "What is the plural of « un chien » (a dog)?",
            c: [{ fr: "des chiens", en: "des chiens" }, { fr: "un chiens", en: "un chiens", whyFr: "« un » est au singulier.", whyEn: "« un » is singular." }, { fr: "des chien", en: "des chien", whyFr: "Au pluriel, le nom prend un « s ».", whyEn: "In the plural, the noun takes an « s »." }, { fr: "les chien", en: "les chien", whyFr: "Il manque le « s » du pluriel.", whyEn: "The plural « s » is missing." }],
            ok: 0, sFr: ["Au pluriel, « un » devient « des » et le nom prend un « s ».", "« des chiens »."], sEn: ["In the plural, « un » becomes « des » and the noun takes an « s ».", "« des chiens »."] }),
        ]),
        B("CEP.FR_CONJUGAISON", "Exercice 2 – Conjugaison (5 points)", "Exercise 2 – Verb tenses (5 points)", [
          mcq({ d: 1, points: 5, fr: "Conjugue « avoir » au présent avec « j' ».", en: "Conjugate « avoir » (to have) in the present with « j' ».",
            c: [{ fr: "j'ai", en: "j'ai" }, { fr: "je suis", en: "je suis", whyFr: "« je suis » vient de « être ».", whyEn: "« je suis » comes from « être »." }, { fr: "j'as", en: "j'as", whyFr: "« as » va avec « tu ».", whyEn: "« as » goes with « tu »." }, { fr: "j'avais", en: "j'avais", whyFr: "C'est l'imparfait.", whyEn: "That is the imperfect." }],
            ok: 0, sFr: ["Présent de « avoir » : j'ai, tu as, il a, nous avons, vous avez, ils ont.", "« j'ai »."], sEn: ["Present of « avoir »: j'ai, tu as, il a, nous avons, vous avez, ils ont.", "« j'ai »."] }),
        ]),
      ],
    },
    {
      titleFr: "Production (5 points)", titleEn: "Writing (5 points)",
      blocks: [
        B("CEP.FR_PRODUCTION", "Exercice 3 – Petite rédaction (5 points)", "Exercise 3 – Short composition (5 points)", [
          essay({ d: 2, fr: "En deux ou trois phrases, présente ton meilleur ami ou ta meilleure amie.", en: "In two or three sentences, describe your best friend.",
            rubric: [["idees", "Idées claires", "Clear ideas", 2], ["langue", "Phrases correctes", "Correct sentences", 2], ["ortho", "Orthographe", "Spelling", 1]],
            sFr: ["Dis son nom, son âge et pourquoi tu l'aimes bien.", "Fais des phrases courtes et relis-toi."],
            sEn: ["Give their name, age and why you like them.", "Write short sentences and reread."] }),
        ]),
      ],
    },
  ],
});

const SEQ_EVEIL = paper({
  id: "seq-cep-eveil-s1", exam: "CEP", subject: "SVT", kind: "SEQUENCE", sequence: 1,
  titleFr: "CEP – Éveil – Séquence 1", titleEn: "CEP – General awareness – Sequence 1", durationMin: 40,
  parts: [
    {
      titleFr: "Sciences et civisme (10 points)", titleEn: "Science and civics (10 points)",
      blocks: [
        B("CEP.SCI_ENVIRONNEMENT", "Exercice 1 – Sciences (5 points)", "Exercise 1 – Science (5 points)", [
          mcq({ d: 1, points: 5, fr: "L'eau qui bout se transforme en vapeur. C'est le passage de l'état liquide à quel état ?", en: "Boiling water turns into steam. That is a change from liquid to which state?",
            c: [{ fr: "gazeux", en: "gas" }, { fr: "solide", en: "solid", whyFr: "L'état solide de l'eau est la glace.", whyEn: "The solid state of water is ice." }, { fr: "liquide", en: "liquid", whyFr: "L'eau est déjà liquide au départ.", whyEn: "The water starts out liquid." }, { fr: "dur", en: "hard", whyFr: "« dur » n'est pas un état de l'eau.", whyEn: "« hard » is not a state of water." }],
            ok: 0, sFr: ["En bouillant, l'eau devient de la vapeur.", "C'est le passage à l'état gazeux."], sEn: ["When boiling, water becomes steam.", "That is a change to the gas state."] }),
        ]),
        B("CEP.ECM_CITOYEN", "Exercice 2 – Civisme (5 points)", "Exercise 2 – Civics (5 points)", [
          mcq({ d: 1, points: 5, fr: "Quel est un droit de l'enfant ?", en: "Which of these is a right of the child?",
            c: [{ fr: "être soigné quand il est malade", en: "to be cared for when ill" }, { fr: "travailler toute la journée", en: "to work all day", whyFr: "Le travail des enfants n'est pas un droit.", whyEn: "Child labour is not a right." }, { fr: "ne pas aller à l'école", en: "to skip school", whyFr: "L'école est un droit et un devoir.", whyEn: "School is both a right and a duty." }, { fr: "désobéir aux lois", en: "to disobey the law", whyFr: "Il faut respecter les lois.", whyEn: "The law must be respected." }],
            ok: 0, sFr: ["L'enfant a droit à la santé, à l'éducation et à la protection.", "Être soigné est un droit."], sEn: ["A child has the right to health, education and protection.", "Being cared for is a right."] }),
        ]),
      ],
    },
  ],
});

export const PAPERS_CEP: PaperSeed[] = [PAPER_MATH, PAPER_FR, PAPER_EVEIL, SEQ_MATH, SEQ_FR, SEQ_EVEIL];
