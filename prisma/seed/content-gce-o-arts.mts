// GCE O Level (anglophone) : matières littéraires, économiques et sciences humaines.
// Structure des épreuves : docs/sources/scan/gce.md (P1 = QCM de 50 questions, P2 = questions structurées ou rédactions).
// Exercices originaux, rédigés en anglais puis traduits. Œuvres au programme : personnages et thèmes, sans citation.
import type { TopicSeed } from "./content.mts";
import { essay, mcq, num, tf, topic } from "./kit.mts";

const O5 = ["GCE_O", "FORM_5"];
const O45 = [...O5, "FORM_4"];
const O345 = [...O45, "FORM_3"];

// Textes courts originaux pour la compréhension et l'analyse.
const PASSAGE =
  "Every Saturday, Mama Ngum leaves her farm in Ndop before dawn. She carries three baskets of tomatoes to Bamenda, where traders wait for her at the motor park. Last year heavy rains washed away part of the road, and the journey that usually took two hours lasted almost five. Instead of complaining, Mama Ngum formed a group with other farmers. Together they hired a lorry, shared the cost and arrived early enough to sell at good prices. 'Alone, the road is long,' she told her children; 'together, it is shorter.'";
const POEM =
  "The harmattan comes with a dusty hand, / It paints the leaves a pale brown hue; / It cracks the lips, it dries the land, / And hides the hills from morning view.";
const EXTRACT =
  "When the rain stopped, Ewane walked to the river with his father's old net. The other boys laughed at the torn net, but he said nothing. By evening he returned with more fish than any of them, and he quietly gave half to the widow who lived beside the chapel.";

const WRITING_RUBRIC: [string, string, string, number][] = [
  ["content", "Contenu : idées pertinentes et développées", "Content: relevant, well-developed ideas", 8],
  ["organisation", "Organisation : introduction, paragraphes liés, conclusion", "Organisation: introduction, linked paragraphs, conclusion", 4],
  ["expression", "Expression : vocabulaire varié, phrases correctes", "Expression: varied vocabulary, correct sentences", 6],
  ["mechanics", "Orthographe et ponctuation", "Spelling and punctuation", 2],
];

export const GCE_O_ARTS_TOPICS: TopicSeed[] = [
  // ───────────── English Language 0530 ─────────────
  topic("GO.ANG.CONCORD", "ANG", "Accord sujet-verbe (concord)", "Subject-verb agreement (concord)", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Choisis le bon verbe : 'Neither the teacher nor the students ___ ready for the excursion to Limbe.'", en: "Choose the correct verb: 'Neither the teacher nor the students ___ ready for the excursion to Limbe.'",
      c: ["is", "are", "was", "has been"], ok: 1,
      sFr: ["Avec neither…nor, le verbe s'accorde avec le sujet le plus proche.", "Le sujet le plus proche, 'the students', est pluriel : 'are'."],
      sEn: ["With neither…nor, the verb agrees with the nearer subject.", "The nearer subject, 'the students', is plural, so the verb is 'are'."],
    }),
    mcq({
      d: 2,
      fr: "Complète : 'Each of the boys in Form 5 ___ his own uniform.'", en: "Complete: 'Each of the boys in Form 5 ___ his own uniform.'",
      c: ["has", "have", "are having", "were having"], ok: 0,
      sFr: ["Le sujet réel est 'each', qui est singulier ; 'of the boys' n'est qu'un complément.", "Verbe au singulier : 'has'."],
      sEn: ["The real subject is 'each', which is singular; 'of the boys' is only a qualifier.", "Singular verb: 'has'."],
    }),
    tf({
      d: 1,
      fr: "La phrase 'Mathematics are my favourite subject' est grammaticalement correcte.", en: "The sentence 'Mathematics are my favourite subject' is grammatically correct.",
      ok: false,
      sFr: ["'Mathematics' nomme une matière : c'est un nom singulier malgré le -s final.", "Forme correcte : 'Mathematics is my favourite subject'."],
      sEn: ["'Mathematics' names a subject: it is a singular noun despite the final -s.", "Correct form: 'Mathematics is my favourite subject'."],
    }),
    mcq({
      d: 2,
      fr: "Complète : 'A number of traders at Mokolo market ___ protesting against the new tax.'", en: "Complete: 'A number of traders at Mokolo market ___ protesting against the new tax.'",
      c: ["is", "are", { fr: "has", en: "has", whyFr: "'has protesting' n'est pas une forme verbale correcte.", whyEn: "'has protesting' is not a correct verb form." }, "was"], ok: 1,
      sFr: ["'A number of' signifie « plusieurs » et prend un verbe pluriel.", "À l'inverse, 'the number of traders' prend un verbe singulier. Réponse : 'are'."],
      sEn: ["'A number of' means 'several' and takes a plural verb.", "By contrast, 'the number of traders' takes a singular verb. Answer: 'are'."],
    }),
    mcq({
      d: 3,
      fr: "Complète : 'Bread and butter ___ my usual breakfast.'", en: "Complete: 'Bread and butter ___ my usual breakfast.'",
      c: ["is", "are", "were", "have been"], ok: 0,
      sFr: ["Deux noms reliés par 'and' qui forment une seule idée (un plat) prennent un verbe singulier.", "Réponse : 'is'."],
      sEn: ["Two nouns joined by 'and' that form a single idea (one dish) take a singular verb.", "Answer: 'is'."],
    }),
  ]),

  topic("GO.ANG.PREPOSITIONS", "ANG", "Prépositions et verbes à particule", "Prepositions and phrasal verbs", 2, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Complète : 'She is very good ___ Mathematics.'", en: "Complete: 'She is very good ___ Mathematics.'",
      c: ["in", "at", "on", "with"], ok: 1,
      sFr: ["L'adjectif 'good' suivi d'une matière ou d'une activité se construit avec 'at'.", "Réponse : 'good at Mathematics'."],
      sEn: ["The adjective 'good' followed by a subject or activity takes 'at'.", "Answer: 'good at Mathematics'."],
    }),
    mcq({
      d: 2,
      fr: "Complète : 'The principal insisted ___ seeing the parents.'", en: "Complete: 'The principal insisted ___ seeing the parents.'",
      c: ["on", "in", "to", "at"], ok: 0,
      sFr: ["Le verbe 'insist' se construit avec 'on' suivi d'un nom ou d'un verbe en -ing.", "Réponse : 'insisted on seeing'."],
      sEn: ["The verb 'insist' takes 'on' followed by a noun or an -ing verb.", "Answer: 'insisted on seeing'."],
    }),
    tf({
      d: 1,
      fr: "'We discussed about the problem' est correct en anglais.", en: "'We discussed about the problem' is correct English.",
      ok: false,
      sFr: ["'Discuss' est transitif : il prend directement son complément.", "Forme correcte : 'We discussed the problem'."],
      sEn: ["'Discuss' is transitive: it takes its object directly.", "Correct form: 'We discussed the problem'."],
    }),
    mcq({
      d: 2,
      fr: "Quel verbe à particule signifie « reporter » ? 'The meeting has been ___ until Friday.'", en: "Which phrasal verb means 'postpone'? 'The meeting has been ___ until Friday.'",
      c: ["put off", { fr: "put up", en: "put up", whyFr: "'put up' signifie héberger ou dresser.", whyEn: "'put up' means accommodate or erect." }, "put on", { fr: "put out", en: "put out", whyFr: "'put out' signifie éteindre.", whyEn: "'put out' means extinguish." }], ok: 0,
      sFr: ["'Put off' = reporter à plus tard.", "Réponse : 'put off'."],
      sEn: ["'Put off' = postpone.", "Answer: 'put off'."],
    }),
    mcq({
      d: 3,
      fr: "Complète : 'This hand-made basket is different ___ the one sold in Bafoussam.'", en: "Complete: 'This hand-made basket is different ___ the one sold in Bafoussam.'",
      c: ["from", "with", "of", "against"], ok: 0,
      sFr: ["En anglais britannique standard, on dit 'different from'.", "Réponse : 'from'."],
      sEn: ["In standard British English we say 'different from'.", "Answer: 'from'."],
    }),
  ]),

  topic("GO.ANG.TENSES", "ANG", "Temps, conditionnel et discours indirect", "Tenses, conditionals and reported speech", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Complète : 'If I ___ rich, I would build a library in my village.'", en: "Complete: 'If I ___ rich, I would build a library in my village.'",
      c: ["were", "am", "will be", { fr: "had been", en: "had been", whyFr: "'had been' demande 'would have built' (condition passée).", whyEn: "'had been' requires 'would have built' (past condition)." }], ok: 0,
      sFr: ["Condition irréelle au présent : if + prétérit, would + base verbale.", "Avec 'I', l'anglais soigné emploie 'were'."],
      sEn: ["Unreal present condition: if + past simple, would + base verb.", "With 'I', formal English uses 'were'."],
    }),
    mcq({
      d: 2,
      fr: "Mets au discours indirect : Ngozi said, 'I am tired.'", en: "Put into reported speech: Ngozi said, 'I am tired.'",
      c: ["Ngozi said that she was tired.", "Ngozi said that I am tired.", "Ngozi said that she is tired yesterday.", "Ngozi says that she was tired."], ok: 0,
      sFr: ["Le pronom change : 'I' devient 'she'.", "Le verbe recule d'un temps après 'said' : 'am' devient 'was'."],
      sEn: ["The pronoun changes: 'I' becomes 'she'.", "The verb moves one tense back after 'said': 'am' becomes 'was'."],
    }),
    mcq({
      d: 2,
      fr: "Complète : 'By June next year, Tabe ___ his GCE examinations.'", en: "Complete: 'By June next year, Tabe ___ his GCE examinations.'",
      c: ["will have written", "will write", "writes", "has written"], ok: 0,
      sFr: ["'By + moment futur' indique une action achevée avant ce moment.", "Temps : futur antérieur (future perfect), 'will have written'."],
      sEn: ["'By + future time' shows an action completed before that time.", "Tense: future perfect, 'will have written'."],
    }),
    tf({
      d: 2,
      fr: "'I have seen him yesterday' est correct.", en: "'I have seen him yesterday' is correct.",
      ok: false,
      sFr: ["Un repère passé précis ('yesterday') exige le prétérit, pas le present perfect.", "Forme correcte : 'I saw him yesterday'."],
      sEn: ["A definite past time ('yesterday') requires the past simple, not the present perfect.", "Correct form: 'I saw him yesterday'."],
    }),
    mcq({
      d: 1,
      fr: "Choisis la bonne question-tag : 'She is coming to the party, ___?'", en: "Choose the correct question tag: 'She is coming to the party, ___?'",
      c: ["isn't she", "is she", "doesn't she", "wasn't she"], ok: 0,
      sFr: ["Phrase affirmative, donc tag négatif ; on reprend l'auxiliaire 'is'.", "Réponse : 'isn't she'."],
      sEn: ["Positive statement, so a negative tag; repeat the auxiliary 'is'.", "Answer: 'isn't she'."],
    }),
  ]),

  topic("GO.ANG.COMPREHENSION", "ANG", "Compréhension de texte", "Reading comprehension", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: `Lis le texte : « ${PASSAGE} » Quelle est l'idée principale ?`, en: `Read the passage: '${PASSAGE}' What is the main idea?`,
      c: [
        { fr: "La coopération aide à résoudre les difficultés.", en: "Cooperation helps people overcome difficulties." },
        { fr: "Les pluies ont détruit Ndop.", en: "The rains destroyed Ndop.", whyFr: "Le texte parle seulement d'une partie de la route.", whyEn: "The passage only mentions part of the road." },
        { fr: "Les tomates sont chères à Bamenda.", en: "Tomatoes are expensive in Bamenda." },
        { fr: "Mama Ngum n'aime pas voyager.", en: "Mama Ngum dislikes travelling." },
      ], ok: 0,
      sFr: ["Le texte présente un problème (la route abîmée) puis une solution collective.", "La phrase finale de Mama Ngum résume l'idée : ensemble, le chemin est plus court."],
      sEn: ["The passage presents a problem (the damaged road) and then a group solution.", "Mama Ngum's final words sum it up: together, the road is shorter."],
    }),
    num({
      d: 1,
      fr: `Lis le texte : « ${PASSAGE} » Combien de paniers de tomates Mama Ngum transporte-t-elle ?`, en: `Read the passage: '${PASSAGE}' How many baskets of tomatoes does Mama Ngum carry?`,
      ans: 3,
      sFr: ["Repère la deuxième phrase du texte.", "Elle transporte trois paniers : 3."],
      sEn: ["Look at the second sentence.", "She carries three baskets: 3."],
    }),
    num({
      d: 2,
      fr: `Lis le texte : « ${PASSAGE} » De combien d'heures environ le trajet s'est-il allongé l'an dernier ?`, en: `Read the passage: '${PASSAGE}' By about how many hours did the journey become longer last year?`,
      ans: 3,
      sFr: ["Durée habituelle : 2 heures ; l'an dernier : presque 5 heures.", "5 − 2 = 3 heures de plus."],
      sEn: ["Usual time: 2 hours; last year: almost 5 hours.", "5 − 2 = 3 hours more."],
    }),
    mcq({
      d: 2,
      fr: `Lis le texte : « ${PASSAGE} » Dans le texte, 'shared the cost' signifie :`, en: `Read the passage: '${PASSAGE}' In the passage, 'shared the cost' means:`,
      c: [
        { fr: "chacun a payé une partie du prix", en: "each person paid part of the price" },
        { fr: "le transport était gratuit", en: "the transport was free" },
        { fr: "le prix a été affiché", en: "the price was displayed" },
        { fr: "le camion a été vendu", en: "the lorry was sold" },
      ], ok: 0,
      sFr: ["'Share' = diviser entre plusieurs personnes.", "Les agriculteurs se sont partagé le prix de location du camion."],
      sEn: ["'Share' = divide among several people.", "The farmers divided the cost of hiring the lorry among themselves."],
    }),
    tf({
      d: 2,
      fr: `Lis le texte : « ${PASSAGE} » On peut déduire que Mama Ngum croit à la solidarité.`, en: `Read the passage: '${PASSAGE}' We can infer that Mama Ngum believes in solidarity.`,
      ok: true,
      sFr: ["Elle forme un groupe au lieu de se plaindre.", "Sa phrase à ses enfants confirme qu'elle valorise l'entraide : vrai."],
      sEn: ["She forms a group instead of complaining.", "Her words to her children confirm she values working together: true."],
    }),
  ]),

  topic("GO.ANG.VOCAB", "ANG", "Vocabulaire : synonymes, antonymes, expressions", "Vocabulary: synonyms, antonyms, idioms", 2, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Quel est le synonyme de 'diligent' ?", en: "Which word is closest in meaning to 'diligent'?",
      c: ["hardworking", "lazy", "clever", "wealthy"], ok: 0,
      sFr: ["'Diligent' décrit une personne qui travaille avec soin et constance.", "Synonyme : 'hardworking'."],
      sEn: ["'Diligent' describes someone who works carefully and steadily.", "Synonym: 'hardworking'."],
    }),
    mcq({
      d: 1,
      fr: "Quel est l'antonyme de 'scarce' ?", en: "Which word is opposite in meaning to 'scarce'?",
      c: ["plentiful", "rare", "expensive", "small"], ok: 0,
      sFr: ["'Scarce' signifie rare, insuffisant.", "Le contraire est 'plentiful' (abondant) ; 'rare' en est un synonyme."],
      sEn: ["'Scarce' means rare or in short supply.", "The opposite is 'plentiful'; 'rare' is a synonym."],
    }),
    mcq({
      d: 2,
      fr: "Que signifie l'expression 'to let the cat out of the bag' ?", en: "What does the idiom 'to let the cat out of the bag' mean?",
      c: [
        { fr: "révéler un secret", en: "to reveal a secret" },
        { fr: "libérer un animal", en: "to free an animal" },
        { fr: "faire ses courses", en: "to go shopping" },
        { fr: "se mettre en colère", en: "to get angry" },
      ], ok: 0,
      sFr: ["Une expression idiomatique ne se comprend pas mot à mot.", "Elle signifie dévoiler, souvent par accident, une information cachée."],
      sEn: ["An idiom cannot be understood word for word.", "It means to reveal hidden information, often by accident."],
    }),
    tf({
      d: 1,
      fr: "'Borrow' et 'lend' ont le même sens.", en: "'Borrow' and 'lend' have the same meaning.",
      ok: false,
      sFr: ["'Borrow' = emprunter (recevoir) ; 'lend' = prêter (donner).", "Exemple : 'Can I borrow your pen?' / 'Can you lend me your pen?'."],
      sEn: ["'Borrow' = receive for a time; 'lend' = give for a time.", "Example: 'Can I borrow your pen?' / 'Can you lend me your pen?'."],
    }),
    mcq({
      d: 2,
      fr: "Quel est le nom formé à partir du verbe 'decide' ?", en: "Which is the noun formed from the verb 'decide'?",
      c: ["decision", "decisive", "decidedly", "decided"], ok: 0,
      sFr: ["'Decisive' est un adjectif, 'decidedly' un adverbe, 'decided' un participe.", "Le nom est 'decision'."],
      sEn: ["'Decisive' is an adjective, 'decidedly' an adverb, 'decided' a participle.", "The noun is 'decision'."],
    }),
  ]),

  topic("GO.ANG.DIRECTED", "ANG", "Écriture dirigée : lettre, discours, article", "Directed writing: letter, speech, article", 3, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Une lettre formelle qui commence par 'Dear Sir' se termine par :", en: "A formal letter that begins with 'Dear Sir' ends with:",
      c: ["Yours faithfully", { fr: "Yours sincerely", en: "Yours sincerely", whyFr: "S'emploie quand on nomme le destinataire (Dear Mr Atangana).", whyEn: "Used when the receiver is named (Dear Mr Atangana)." }, "Your loving friend", "Best wishes"], ok: 0,
      sFr: ["Destinataire non nommé ('Dear Sir/Madam') : 'Yours faithfully'.", "Destinataire nommé : 'Yours sincerely'."],
      sEn: ["Unnamed receiver ('Dear Sir/Madam'): 'Yours faithfully'.", "Named receiver: 'Yours sincerely'."],
    }),
    mcq({
      d: 2,
      fr: "Quel ordre de salutation convient au début d'un discours du chef de classe à l'assemblée ?", en: "Which order of salutation suits a class prefect's speech at assembly?",
      c: ["The Principal, teachers, fellow students", "Fellow students, teachers, the Principal", "Teachers, fellow students, the Principal", "Fellow students only"], ok: 0,
      sFr: ["On salue du rang le plus élevé au moins élevé.", "Le chef d'établissement d'abord, puis les enseignants, puis les camarades."],
      sEn: ["Greet from the highest rank to the lowest.", "The Principal first, then teachers, then fellow students."],
    }),
    tf({
      d: 1,
      fr: "Dans une lettre amicale (informal letter), on écrit l'adresse du destinataire sous la sienne.", en: "In an informal letter, you write the receiver's address under your own.",
      ok: false,
      sFr: ["La lettre amicale ne porte que l'adresse de l'expéditeur et la date.", "L'adresse du destinataire figure dans la lettre formelle."],
      sEn: ["An informal letter carries only the writer's address and the date.", "The receiver's address belongs to the formal letter."],
    }),
    essay({
      d: 3,
      fr: "Tu es senior prefect. Rédige en anglais un discours d'environ 250 mots, prononcé à l'assemblée, pour lancer une campagne de propreté dans ton établissement.", en: "You are the senior prefect. Write a speech of about 250 words, delivered at assembly, to launch a cleanliness campaign in your school.",
      rubric: [
        ["format", "Format : salutations, présentation, remerciements", "Format: salutations, self-introduction, thanks", 4],
        ["content", "Contenu : constat, actions concrètes, appel à agir", "Content: situation, concrete actions, call to action", 8],
        ["tone", "Ton adapté au public et à l'objectif", "Tone suited to audience and purpose", 4],
        ["language", "Langue correcte et variée", "Correct and varied language", 4],
      ],
      sFr: ["Salue dans l'ordre : Principal, enseignants, camarades ; présente-toi et ton objectif.", "Décris le problème (papiers, toilettes sales, risques de maladies comme le choléra).", "Propose des actions : corvées par classe, poubelles, concours de la classe la plus propre.", "Conclus par un appel à l'engagement et remercie l'auditoire."],
      sEn: ["Greet in order: Principal, teachers, fellow students; introduce yourself and your aim.", "Describe the problem (litter, dirty toilets, risk of diseases such as cholera).", "Propose actions: class work duties, bins, a 'cleanest class' competition.", "End with a call to commitment and thank the audience."],
    }),
    essay({
      d: 3,
      fr: "Rédige en anglais une lettre formelle (environ 250 mots) au maire de ta commune pour te plaindre des ordures accumulées près du marché et proposer des solutions.", en: "Write a formal letter (about 250 words) to the mayor of your council complaining about refuse piling up near the market and suggesting solutions.",
      rubric: [
        ["format", "Format : deux adresses, date, objet, 'Dear Sir', 'Yours faithfully'", "Format: two addresses, date, subject line, 'Dear Sir', 'Yours faithfully'", 4],
        ["content", "Contenu : problème, conséquences, solutions", "Content: problem, consequences, solutions", 8],
        ["register", "Registre formel et poli", "Formal, polite register", 4],
        ["language", "Langue correcte", "Correct language", 4],
      ],
      sFr: ["En-tête : ton adresse et la date, puis l'adresse du maire ; 'Dear Sir' et une ligne d'objet.", "Paragraphe 1 : motif de la lettre ; paragraphe 2 : odeurs, mouches, maladies, gêne pour les commerçants.", "Paragraphe 3 : solutions (bacs, ramassage régulier, sensibilisation des vendeurs).", "Formule finale 'Yours faithfully', signature et nom."],
      sEn: ["Heading: your address and the date, then the mayor's address; 'Dear Sir' and a subject line.", "Paragraph 1: reason for writing; paragraph 2: smell, flies, diseases, harm to traders.", "Paragraph 3: solutions (bins, regular collection, awareness among sellers).", "Close with 'Yours faithfully', signature and name."],
    }),
  ]),

  topic("GO.ANG.COMPOSITION", "ANG", "Composition : récit, description, argumentation", "Composition: narrative, descriptive, argumentative", 3, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Le sujet 'Describe a cultural festival you attended' demande quel type de composition ?", en: "The topic 'Describe a cultural festival you attended' asks for which type of composition?",
      c: [{ fr: "descriptive", en: "descriptive" }, { fr: "argumentative", en: "argumentative" }, { fr: "une lettre formelle", en: "a formal letter" }, { fr: "un discours", en: "a speech" }], ok: 0,
      sFr: ["Le verbe 'describe' annonce une description.", "On fait voir, entendre, sentir : costumes, danses, musique, nourriture."],
      sEn: ["The verb 'describe' signals a description.", "Make the reader see, hear and smell: costumes, dances, music, food."],
    }),
    tf({
      d: 1,
      fr: "Dans une composition argumentative, l'auteur prend une position claire et l'appuie par des raisons.", en: "In an argumentative composition, the writer takes a clear position and supports it with reasons.",
      ok: true,
      sFr: ["L'argumentation défend une thèse.", "Chaque paragraphe apporte un argument et un exemple."],
      sEn: ["Argument defends a point of view.", "Each paragraph gives one argument and one example."],
    }),
    mcq({
      d: 2,
      fr: "Quel temps utilise-t-on normalement pour raconter une histoire ?", en: "Which tense is normally used to tell a story?",
      c: ["simple past", "simple present", "future", "present perfect"], ok: 0,
      sFr: ["Un récit rapporte des événements terminés.", "On emploie le prétérit (simple past), et le past perfect pour les retours en arrière."],
      sEn: ["A narrative reports finished events.", "Use the simple past, and the past perfect for flashbacks."],
    }),
    essay({
      d: 3,
      fr: "Composition argumentative (environ 350 mots) : 'Boarding school is better than day school.' Es-tu d'accord ?", en: "Argumentative composition (about 350 words): 'Boarding school is better than day school.' Do you agree?",
      rubric: WRITING_RUBRIC,
      sFr: ["Introduction : définis les deux systèmes et annonce clairement ta position.", "Arguments (si tu es d'accord) : discipline, temps d'étude encadré, moins de distractions, vie en communauté.", "Réfute un argument adverse : coût élevé et éloignement de la famille, compensés par des visites et des bourses.", "Conclusion : rappelle ta position avec une phrase forte."],
      sEn: ["Introduction: define both systems and state your position clearly.", "Arguments (if you agree): discipline, supervised study time, fewer distractions, community life.", "Rebut an opposing point: high cost and distance from family, offset by visiting days and scholarships.", "Conclusion: restate your position with a strong sentence."],
    }),
    essay({
      d: 3,
      fr: "Écris un récit (environ 350 mots) qui illustre le proverbe : 'Patience can cook a stone.'", en: "Write a story (about 350 words) that illustrates the proverb: 'Patience can cook a stone.'",
      rubric: WRITING_RUBRIC,
      sFr: ["Choisis un personnage face à un but difficile (par ex. réussir un examen après un échec).", "Montre les obstacles et la tentation d'abandonner.", "Raconte les efforts répétés, au prétérit, avec des détails concrets.", "Dénouement : la réussite ; termine en reliant l'histoire au proverbe."],
      sEn: ["Choose a character facing a hard goal (e.g. passing an exam after failing).", "Show the obstacles and the temptation to give up.", "Narrate the repeated efforts in the past tense with concrete details.", "Ending: success; finish by linking the story to the proverb."],
    }),
  ]),

  // ───────────── Literature in English 0535 ─────────────
  topic("GO.LIT.DEVICES", "LIT", "Figures de style", "Literary devices", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: "'The wind whispered through the palm trees' contient :", en: "'The wind whispered through the palm trees' contains:",
      c: ["personification", "simile", "alliteration", "hyperbole"], ok: 0,
      sFr: ["Chuchoter est une action humaine attribuée au vent.", "C'est une personnification."],
      sEn: ["Whispering is a human action given to the wind.", "This is personification."],
    }),
    mcq({
      d: 1,
      fr: "'Her voice was as sweet as honey' est :", en: "'Her voice was as sweet as honey' is:",
      c: ["a simile", { fr: "a metaphor", en: "a metaphor", whyFr: "La métaphore compare sans 'like' ni 'as'.", whyEn: "A metaphor compares without 'like' or 'as'." }, "an oxymoron", "onomatopoeia"], ok: 0,
      sFr: ["Comparaison explicite avec 'as … as'.", "C'est une comparaison (simile)."],
      sEn: ["Explicit comparison with 'as … as'.", "This is a simile."],
    }),
    mcq({
      d: 2,
      fr: "Quelle figure trouve-t-on dans 'big black birds' ?", en: "Which device is found in 'big black birds'?",
      c: ["alliteration", "assonance", "irony", "euphemism"], ok: 0,
      sFr: ["Le son consonne /b/ se répète au début de mots voisins.", "C'est une allitération."],
      sEn: ["The consonant sound /b/ is repeated at the start of nearby words.", "This is alliteration."],
    }),
    tf({
      d: 1,
      fr: "'I have told you a million times' est un exemple d'hyperbole.", en: "'I have told you a million times' is an example of hyperbole.",
      ok: true,
      sFr: ["L'exagération volontaire marque l'agacement.", "C'est une hyperbole : vrai."],
      sEn: ["The deliberate exaggeration shows irritation.", "It is hyperbole: true."],
    }),
    mcq({
      d: 3,
      fr: "La maison d'un pompier brûle parce qu'il a oublié d'éteindre sa cuisinière. Il s'agit :", en: "A fire officer's house burns down because he forgot to switch off his cooker. This is:",
      c: [
        { fr: "d'ironie de situation", en: "situational irony" },
        { fr: "d'ironie dramatique", en: "dramatic irony", whyFr: "L'ironie dramatique suppose que le public sait ce que le personnage ignore.", whyEn: "Dramatic irony needs the audience to know what a character does not." },
        { fr: "d'un oxymore", en: "an oxymoron" },
        { fr: "d'une onomatopée", en: "onomatopoeia" },
      ], ok: 0,
      sFr: ["Le résultat est l'inverse de ce qu'on attend d'un pompier.", "C'est une ironie de situation."],
      sEn: ["The outcome is the opposite of what we expect from a fire officer.", "This is situational irony."],
    }),
  ]),

  topic("GO.LIT.POETRY", "LIT", "Poésie : forme, sons et images", "Poetry: form, sound and imagery", 3, O45, [
    mcq({
      d: 1, diag: true,
      fr: `Poème : « ${POEM} » Quel est le schéma des rimes ?`, en: `Poem: '${POEM}' What is the rhyme scheme?`,
      c: ["abab", "aabb", "abba", "abcb"], ok: 0,
      sFr: ["hand / land riment (a) ; hue / view riment (b).", "Les rimes alternent : abab (rimes croisées)."],
      sEn: ["hand / land rhyme (a); hue / view rhyme (b).", "The rhymes alternate: abab."],
    }),
    num({
      d: 1,
      fr: "Combien de vers compte un sonnet ?", en: "How many lines does a sonnet have?",
      ans: 14,
      sFr: ["Le sonnet est une forme fixe.", "Il compte 14 vers."],
      sEn: ["The sonnet is a fixed form.", "It has 14 lines."],
    }),
    mcq({
      d: 1,
      fr: "Une strophe de quatre vers s'appelle :", en: "A four-line stanza is called:",
      c: ["a quatrain", "a couplet", "a tercet", "a sestet"], ok: 0,
      sFr: ["Couplet = 2 vers, tercet = 3, quatrain = 4, sestet = 6.", "Réponse : quatrain."],
      sEn: ["Couplet = 2 lines, tercet = 3, quatrain = 4, sestet = 6.", "Answer: quatrain."],
    }),
    tf({
      d: 2,
      fr: `Poème : « ${POEM} » L'harmattan y est personnifié.`, en: `Poem: '${POEM}' The harmattan is personified in the poem.`,
      ok: true,
      sFr: ["Le vent a une « main », il « peint », « fend » les lèvres et « cache » les collines.", "Ces actions humaines en font une personnification : vrai."],
      sEn: ["The wind has a 'hand', it 'paints', 'cracks' lips and 'hides' the hills.", "These human actions make it a personification: true."],
    }),
    essay({
      d: 3,
      fr: `Poème : « ${POEM} » Rédige en anglais une appréciation du poème (sujet, ton, images, effets sonores).`, en: `Poem: '${POEM}' Write an appreciation of the poem (subject, tone, imagery, sound effects).`,
      rubric: [
        ["subject", "Sujet et idée principale identifiés", "Subject and main idea identified", 4],
        ["devices", "Procédés repérés et expliqués (personnification, rimes, répétition)", "Devices identified and explained (personification, rhyme, repetition)", 8],
        ["tone", "Ton et atmosphère justifiés", "Tone and mood justified", 4],
        ["expression", "Expression claire", "Clear expression", 4],
      ],
      sFr: ["Sujet : les effets de l'harmattan, vent sec et poussiéreux de la saison sèche.", "Procédés : personnification (main, peint, cache), répétition de 'It' qui accumule les dégâts, rimes croisées abab.", "Images : couleurs ternes (brun pâle), sensations (lèvres fendues), vue bouchée.", "Ton : observateur, un peu plaintif ; atmosphère sèche et voilée."],
      sEn: ["Subject: the effects of the harmattan, the dry dusty wind of the dry season.", "Devices: personification (hand, paints, hides), repetition of 'It' piling up the damage, alternate rhyme abab.", "Imagery: dull colours (pale brown), sensations (cracked lips), blocked view.", "Tone: observant, slightly complaining; mood dry and hazy."],
    }),
  ]),

  topic("GO.LIT.DRAMA", "LIT", "Le théâtre : notions clés", "Drama: key terms", 2, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Comment appelle-t-on la tirade d'un personnage seul en scène qui exprime ses pensées à voix haute ?", en: "What is a speech by a character alone on stage, thinking aloud, called?",
      c: ["soliloquy", { fr: "aside", en: "aside", whyFr: "L'aparté est une courte réplique au public, d'autres personnages étant présents.", whyEn: "An aside is a short remark to the audience while other characters are present." }, "dialogue", "chorus"], ok: 0,
      sFr: ["Personnage seul, pensées intimes, à voix haute.", "C'est un monologue intérieur appelé soliloque (soliloquy)."],
      sEn: ["Character alone, private thoughts, spoken aloud.", "This is a soliloquy."],
    }),
    mcq({
      d: 2,
      fr: "Il y a ironie dramatique quand :", en: "Dramatic irony occurs when:",
      c: [
        { fr: "le public sait quelque chose qu'un personnage ignore", en: "the audience knows something a character does not" },
        { fr: "un personnage se moque d'un autre", en: "a character mocks another" },
        { fr: "la pièce finit bien", en: "the play ends happily" },
        { fr: "un personnage parle seul", en: "a character speaks alone" },
      ], ok: 0,
      sFr: ["L'écart de savoir entre public et personnage crée la tension.", "Exemple : le public sait qu'un hôte prépare un meurtre ; l'invité l'ignore."],
      sEn: ["The gap in knowledge between audience and character creates tension.", "Example: the audience knows a host plans a murder; the guest does not."],
    }),
    tf({
      d: 1,
      fr: "Les didascalies (stage directions) sont normalement prononcées par les acteurs.", en: "Stage directions are normally spoken by the actors.",
      ok: false,
      sFr: ["Les didascalies indiquent les gestes, décors, entrées et sorties.", "Elles se lisent ou se jouent, mais ne se disent pas."],
      sEn: ["Stage directions give movements, setting, entrances and exits.", "They are read or acted, not spoken."],
    }),
    mcq({
      d: 2,
      fr: "Dans une tragédie, la « faille tragique » (tragic flaw) est :", en: "In a tragedy, the 'tragic flaw' is:",
      c: [
        { fr: "le défaut du héros qui cause sa chute", en: "the hero's weakness that causes his downfall" },
        { fr: "une erreur du metteur en scène", en: "a mistake by the director" },
        { fr: "le décor de la pièce", en: "the setting of the play" },
        { fr: "la fin heureuse", en: "the happy ending" },
      ], ok: 0,
      sFr: ["Le héros tragique a une qualité poussée à l'excès (ambition, orgueil, jalousie).", "Ce défaut provoque sa chute."],
      sEn: ["The tragic hero has a quality taken to excess (ambition, pride, jealousy).", "That weakness brings about his fall."],
    }),
    num({
      d: 1,
      fr: "En combien d'actes une pièce de Shakespeare est-elle traditionnellement divisée ?", en: "Into how many acts is a Shakespeare play traditionally divided?",
      ans: 5,
      sFr: ["Les éditions de Shakespeare suivent le modèle classique.", "Cinq actes."],
      sEn: ["Shakespeare's plays are printed on the classical model.", "Five acts."],
    }),
  ]),

  topic("GO.LIT.MACBETH", "LIT", "Macbeth : personnages et thèmes", "Macbeth: characters and themes", 3, O5, [
    mcq({
      d: 1, diag: true,
      fr: "Quel titre Macbeth possède-t-il déjà au début de la pièce ?", en: "Which title does Macbeth already hold at the start of the play?",
      c: ["Thane of Glamis", { fr: "Thane of Cawdor", en: "Thane of Cawdor", whyFr: "Ce titre lui est donné ensuite par Duncan, après la trahison de l'ancien thane.", whyEn: "Duncan gives him this title later, after the former thane's treason." }, "King of Scotland", { fr: "Prince of Cumberland", en: "Prince of Cumberland", whyFr: "Ce titre revient à Malcolm, l'héritier.", whyEn: "This title goes to Malcolm, the heir." }], ok: 0,
      sFr: ["Les sorcières le saluent comme Glamis (déjà vrai), Cawdor puis roi.", "Au départ, il n'est que Thane of Glamis."],
      sEn: ["The witches hail him as Glamis (already true), Cawdor and king.", "At first he is only Thane of Glamis."],
    }),
    mcq({
      d: 1,
      fr: "Qui pousse Macbeth à assassiner Duncan ?", en: "Who pushes Macbeth to murder Duncan?",
      c: ["Lady Macbeth", "Banquo", "Macduff", "Malcolm"], ok: 0,
      sFr: ["Après la lettre de Macbeth, Lady Macbeth met en doute son courage et organise le crime.", "Réponse : Lady Macbeth."],
      sEn: ["After Macbeth's letter, Lady Macbeth questions his courage and plans the crime.", "Answer: Lady Macbeth."],
    }),
    mcq({
      d: 2,
      fr: "Quel personnage s'échappe lors de l'attaque contre Banquo ?", en: "Which character escapes when Banquo is attacked?",
      c: ["Fleance", "Donalbain", "Malcolm", "Seyton"], ok: 0,
      sFr: ["Les assassins tuent Banquo mais son fils fuit.", "Fleance survit, ce qui menace Macbeth (la prophétie des rois issus de Banquo)."],
      sEn: ["The murderers kill Banquo but his son flees.", "Fleance survives, which threatens Macbeth (the prophecy of Banquo's royal line)."],
    }),
    tf({
      d: 1,
      fr: "L'ambition est un thème central de Macbeth.", en: "Ambition is a central theme of Macbeth.",
      ok: true,
      sFr: ["L'ambition démesurée de Macbeth et de sa femme mène aux meurtres.", "Elle conduit aussi à leur chute : vrai."],
      sEn: ["The excessive ambition of Macbeth and his wife leads to the murders.", "It also leads to their downfall: true."],
    }),
    essay({
      d: 3,
      fr: "Rédige un essai (environ 400 mots) : « Analyse le rôle des sorcières dans la chute de Macbeth. »", en: "Write an essay (about 400 words): 'Discuss the role of the witches in Macbeth's downfall.'",
      rubric: [
        ["knowledge", "Connaissance précise de l'intrigue", "Accurate knowledge of the plot", 6],
        ["argument", "Argumentation : influence des sorcières et responsabilité de Macbeth", "Argument: witches' influence and Macbeth's own responsibility", 8],
        ["structure", "Structure : introduction, paragraphes, conclusion", "Structure: introduction, paragraphs, conclusion", 3],
        ["language", "Langue claire", "Clear language", 3],
      ],
      sFr: ["Introduction : les sorcières ouvrent la pièce et éveillent l'ambition de Macbeth.", "Leurs prophéties (Cawdor, roi) le poussent à agir ; la réalisation de la première rend la seconde crédible.", "Les apparitions de l'acte IV lui donnent une fausse sécurité (Macduff, la forêt de Birnam qui marche sur Dunsinane).", "Nuance : elles ne lui ordonnent rien ; Banquo entend les mêmes prophéties sans tuer. Macbeth choisit.", "Conclusion : les sorcières déclenchent, mais l'ambition et les choix de Macbeth causent sa chute."],
      sEn: ["Introduction: the witches open the play and awaken Macbeth's ambition.", "Their prophecies (Cawdor, king) push him to act; the first coming true makes the second believable.", "The apparitions in Act IV give him false security (Macduff, Birnam Wood coming to Dunsinane).", "Balance: they order nothing; Banquo hears similar prophecies and does not kill. Macbeth chooses.", "Conclusion: the witches trigger events, but Macbeth's ambition and choices cause his fall."],
    }),
  ]),

  topic("GO.LIT.PROSE", "LIT", "Prose : narrateur, personnage, cadre", "Prose: narrator, character, setting", 2, O45, [
    mcq({
      d: 1, diag: true,
      fr: `Extrait : « ${EXTRACT} » Quel est le point de vue narratif ?`, en: `Extract: '${EXTRACT}' What is the narrative point of view?`,
      c: [{ fr: "troisième personne", en: "third person" }, { fr: "première personne", en: "first person" }, { fr: "deuxième personne", en: "second person" }, { fr: "dialogue théâtral", en: "dramatic dialogue" }], ok: 0,
      sFr: ["Le narrateur dit 'he', 'his', 'Ewane' ; il ne participe pas.", "Narration à la troisième personne."],
      sEn: ["The narrator says 'he', 'his', 'Ewane'; he takes no part.", "Third-person narration."],
    }),
    mcq({
      d: 2,
      fr: `Extrait : « ${EXTRACT} » Quels traits de caractère d'Ewane l'extrait révèle-t-il ?`, en: `Extract: '${EXTRACT}' Which of Ewane's traits does the extract reveal?`,
      c: [
        { fr: "calme et généreux", en: "calm and generous" },
        { fr: "vantard et égoïste", en: "boastful and selfish", whyFr: "Il ne répond pas aux moqueries et donne la moitié de sa pêche.", whyEn: "He ignores the mockery and gives away half his catch." },
        { fr: "paresseux et peureux", en: "lazy and fearful" },
        { fr: "colérique et violent", en: "hot-tempered and violent" },
      ], ok: 0,
      sFr: ["Il ne dit rien face aux moqueries : calme, patient.", "Il donne la moitié du poisson à la veuve : généreux."],
      sEn: ["He says nothing when mocked: calm, patient.", "He gives half the fish to the widow: generous."],
    }),
    tf({
      d: 1,
      fr: `Extrait : « ${EXTRACT} » Le cadre de l'extrait est surtout un marché urbain.`, en: `Extract: '${EXTRACT}' The setting of the extract is mainly a city market.`,
      ok: false,
      sFr: ["Lieux cités : la rivière, la chapelle, une communauté villageoise.", "Pas de marché urbain : faux."],
      sEn: ["Places mentioned: the river, the chapel, a village community.", "No city market: false."],
    }),
    mcq({
      d: 2,
      fr: `Extrait : « ${EXTRACT} » Quelle est la fonction principale des garçons moqueurs ?`, en: `Extract: '${EXTRACT}' What is the main function of the laughing boys?`,
      c: [
        { fr: "créer un contraste qui met en valeur Ewane", en: "to create a contrast that highlights Ewane" },
        { fr: "décrire le paysage", en: "to describe the landscape" },
        { fr: "annoncer la mort de la veuve", en: "to announce the widow's death" },
        { fr: "expliquer la pêche", en: "to explain how to fish" },
      ], ok: 0,
      sFr: ["Ils se moquent, puis Ewane les dépasse.", "Le contraste souligne sa détermination silencieuse."],
      sEn: ["They mock him, then Ewane outdoes them.", "The contrast stresses his quiet determination."],
    }),
    essay({
      d: 3,
      fr: `Extrait : « ${EXTRACT} » Rédige en anglais un portrait (character sketch) d'Ewane, chaque trait appuyé par un indice du texte.`, en: `Extract: '${EXTRACT}' Write a character sketch of Ewane, supporting each trait with evidence from the text.`,
      rubric: [
        ["traits", "Au moins trois traits pertinents", "At least three relevant traits", 6],
        ["evidence", "Chaque trait appuyé par un indice précis", "Each trait backed by precise evidence", 8],
        ["organisation", "Paragraphes organisés", "Organised paragraphs", 3],
        ["language", "Langue correcte", "Correct language", 3],
      ],
      sFr: ["Trait 1 : patient et calme — il ne répond pas aux moqueries.", "Trait 2 : travailleur et habile — il rapporte plus de poissons que les autres avec un filet abîmé.", "Trait 3 : généreux et humble — il donne la moitié 'quietly', sans se vanter.", "Conclusion : un personnage modèle, qui agit plus qu'il ne parle."],
      sEn: ["Trait 1: patient and calm — he ignores the mockery.", "Trait 2: hardworking and skilful — he catches more fish than the others with a torn net.", "Trait 3: generous and humble — he gives half away 'quietly', without boasting.", "Conclusion: a model character who acts rather than talks."],
    }),
  ]),

  // ───────────── French 0545 ─────────────
  topic("GO.FR.PRONOMS", "FR", "Pronoms compléments : le, lui, en, y", "Object pronouns: le, lui, en, y", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Complète : « Tu vas au marché ? — Oui, j'___ vais. »", en: "Complete: « Tu vas au marché ? — Oui, j'___ vais. »",
      c: ["y", "en", "le", "lui"], ok: 0,
      sFr: ["« au marché » est un complément de lieu introduit par « à ».", "Il se remplace par « y » : j'y vais."],
      sEn: ["« au marché » is a place introduced by « à ».", "It is replaced by « y »: j'y vais."],
    }),
    mcq({
      d: 1,
      fr: "Complète : « Tu as des mangues ? — Oui, j'___ ai trois. »", en: "Complete: « Tu as des mangues ? — Oui, j'___ ai trois. »",
      c: ["en", "y", "les", "leur"], ok: 0,
      sFr: ["« des mangues » est une quantité (article partitif ou indéfini).", "On le remplace par « en » et on garde le nombre : j'en ai trois."],
      sEn: ["« des mangues » expresses a quantity.", "It is replaced by « en », keeping the number: j'en ai trois."],
    }),
    mcq({
      d: 2,
      fr: "Complète : « Tu parles à ta mère ? — Oui, je ___ parle. »", en: "Complete: « Tu parles à ta mère ? — Oui, je ___ parle. »",
      c: ["lui", { fr: "la", en: "la", whyFr: "« la » remplace un COD ; ici on parle « à » quelqu'un (COI).", whyEn: "« la » replaces a direct object; here we speak « à » someone (indirect object)." }, "y", "en"], ok: 0,
      sFr: ["« à ta mère » : complément d'objet indirect désignant une personne.", "Pronom COI singulier : « lui »."],
      sEn: ["« à ta mère »: indirect object referring to a person.", "Singular indirect pronoun: « lui »."],
    }),
    tf({
      d: 1,
      fr: "Dans « Je la vois », « la » est un complément d'objet direct.", en: "In « Je la vois », « la » is a direct object.",
      ok: true,
      sFr: ["« voir » se construit sans préposition : voir quelqu'un.", "« la » est donc COD : vrai."],
      sEn: ["« voir » takes no preposition: voir quelqu'un.", "So « la » is a direct object: true."],
    }),
    mcq({
      d: 3,
      fr: "Remplace les deux compléments : « Il donne le livre à Paul. »", en: "Replace both objects: « Il donne le livre à Paul. »",
      c: ["Il le lui donne.", "Il lui le donne.", "Il le donne lui.", "Il lui en donne."], ok: 0,
      sFr: ["« le livre » → « le » (COD) ; « à Paul » → « lui » (COI).", "Ordre : le / la / les avant lui / leur : « Il le lui donne »."],
      sEn: ["« le livre » → « le » (direct); « à Paul » → « lui » (indirect).", "Order: le / la / les before lui / leur: « Il le lui donne »."],
    }),
  ]),

  topic("GO.FR.ACCORDS", "FR", "Accords de l'adjectif et du participe passé", "Agreement of adjectives and past participles", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Complète : « Les filles sont ___. » (content)", en: "Complete: « Les filles sont ___. » (content)",
      c: ["contentes", "content", "contents", "contente"], ok: 0,
      sFr: ["L'adjectif attribut s'accorde avec le sujet « les filles » : féminin pluriel.", "content + e + s = contentes."],
      sEn: ["The adjective agrees with the subject « les filles »: feminine plural.", "content + e + s = contentes."],
    }),
    mcq({
      d: 2,
      fr: "Complète : « Elles sont ___ à Douala hier. » (arriver)", en: "Complete: « Elles sont ___ à Douala hier. » (arriver)",
      c: ["arrivées", "arrivés", "arrivé", "arrivée"], ok: 0,
      sFr: ["Avec l'auxiliaire être, le participe s'accorde avec le sujet.", "Sujet « elles » : féminin pluriel, « arrivées »."],
      sEn: ["With the auxiliary être, the participle agrees with the subject.", "Subject « elles »: feminine plural, « arrivées »."],
    }),
    tf({
      d: 2,
      fr: "Dans « les mangues que j'ai achetées », le participe s'accorde avec le COD placé avant le verbe.", en: "In « les mangues que j'ai achetées », the participle agrees with the direct object placed before the verb.",
      ok: true,
      sFr: ["Avec avoir, le participe s'accorde avec le COD s'il est placé avant.", "« que » reprend « les mangues » (féminin pluriel) : achetées. Vrai."],
      sEn: ["With avoir, the participle agrees with a direct object placed before it.", "« que » stands for « les mangues » (feminine plural): achetées. True."],
    }),
    mcq({
      d: 2,
      fr: "Complète : « une ___ maison » (beau)", en: "Complete: « une ___ maison » (beau)",
      c: ["belle", "beau", { fr: "bel", en: "bel", whyFr: "« bel » s'emploie devant un nom masculin commençant par une voyelle (un bel homme).", whyEn: "« bel » is used before a masculine noun starting with a vowel (un bel homme)." }, "beaux"], ok: 0,
      sFr: ["« maison » est féminin singulier.", "Le féminin de « beau » est « belle »."],
      sEn: ["« maison » is feminine singular.", "The feminine of « beau » is « belle »."],
    }),
    mcq({
      d: 3,
      fr: "Complète : « Ils ont ___ leurs devoirs. » (finir)", en: "Complete: « Ils ont ___ leurs devoirs. » (finir)",
      c: ["fini", "finis", "finie", "finies"], ok: 0,
      sFr: ["Avec avoir, pas d'accord avec le sujet.", "Le COD « leurs devoirs » est placé après le verbe : pas d'accord, « fini »."],
      sEn: ["With avoir, no agreement with the subject.", "The direct object « leurs devoirs » comes after the verb: no agreement, « fini »."],
    }),
  ]),

  topic("GO.FR.TEMPS", "FR", "Conjugaison : passé, futur, conditionnel, subjonctif", "Verb tenses: past, future, conditional, subjunctive", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Mets au passé composé : « Nous ___ au stade. » (aller)", en: "Put into the passé composé: « Nous ___ au stade. » (aller)",
      c: ["sommes allés", "avons allé", "sommes allé", "allons allés"], ok: 0,
      sFr: ["« aller » se conjugue avec être.", "Le participe s'accorde avec « nous » (pluriel) : sommes allés."],
      sEn: ["« aller » takes the auxiliary être.", "The participle agrees with « nous » (plural): sommes allés."],
    }),
    mcq({
      d: 1,
      fr: "Complète à l'imparfait : « Quand j'étais petit, je ___ au football. » (jouer)", en: "Complete in the imperfect: « Quand j'étais petit, je ___ au football. » (jouer)",
      c: ["jouais", "jouai", "jouerai", "joue"], ok: 0,
      sFr: ["L'imparfait exprime une habitude dans le passé.", "Radical « jou- » + terminaison « -ais » : je jouais."],
      sEn: ["The imperfect expresses a past habit.", "Stem « jou- » + ending « -ais »: je jouais."],
    }),
    mcq({
      d: 2,
      fr: "Complète au futur : « Demain, elle ___. » (venir)", en: "Complete in the future: « Demain, elle ___. » (venir)",
      c: ["viendra", "venira", "vient", "viendrait"], ok: 0,
      sFr: ["« venir » a un radical irrégulier au futur : « viendr- ».", "Elle viendra (« viendrait » est le conditionnel)."],
      sEn: ["« venir » has an irregular future stem: « viendr- ».", "Elle viendra (« viendrait » is the conditional)."],
    }),
    mcq({
      d: 2,
      fr: "Complète : « Il faut que tu ___ tes devoirs. » (faire)", en: "Complete: « Il faut que tu ___ tes devoirs. » (faire)",
      c: ["fasses", "fais", "feras", "faisais"], ok: 0,
      sFr: ["« Il faut que » est suivi du subjonctif.", "Subjonctif de faire : que tu fasses."],
      sEn: ["« Il faut que » is followed by the subjunctive.", "Subjunctive of faire: que tu fasses."],
    }),
    tf({
      d: 2,
      fr: "« Si j'avais de l'argent, j'achèterais un vélo » emploie l'imparfait puis le conditionnel présent.", en: "« Si j'avais de l'argent, j'achèterais un vélo » uses the imperfect followed by the present conditional.",
      ok: true,
      sFr: ["Après « si » : imparfait (avais).", "Dans la principale : conditionnel présent (achèterais). Vrai."],
      sEn: ["After « si »: imperfect (avais).", "In the main clause: present conditional (achèterais). True."],
    }),
  ]),

  topic("GO.FR.VOCAB", "FR", "Lexique, prépositions et interrogatifs", "Vocabulary, prepositions and question words", 2, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Complète : « Le frère de mon père est mon ___. »", en: "Complete: « Le frère de mon père est mon ___. »",
      c: ["oncle", "cousin", "neveu", "grand-père"], ok: 0,
      sFr: ["Le frère du père ou de la mère est l'oncle.", "Réponse : oncle."],
      sEn: ["The brother of one's father or mother is the « oncle » (uncle).", "Answer: oncle."],
    }),
    mcq({
      d: 1,
      fr: "Complète : « La fille de ma sœur est ma ___. »", en: "Complete: « La fille de ma sœur est ma ___. »",
      c: ["nièce", "cousine", "tante", "belle-sœur"], ok: 0,
      sFr: ["L'enfant du frère ou de la sœur est le neveu ou la nièce.", "Fille : nièce."],
      sEn: ["The child of one's brother or sister is « neveu » or « nièce ».", "Daughter: nièce (niece)."],
    }),
    mcq({
      d: 2,
      fr: "Complète : « J'habite ___ Cameroun. »", en: "Complete: « J'habite ___ Cameroun. »",
      c: ["au", "en", "à", "dans"], ok: 0,
      sFr: ["Pays masculin commençant par une consonne : « au ».", "Pays féminin (la France) : « en »."],
      sEn: ["Masculine country starting with a consonant: « au ».", "Feminine country (la France): « en »."],
    }),
    tf({
      d: 1,
      fr: "Devant un nom de ville, on emploie « à » : « Je vais à Yaoundé ».", en: "Before a city name, French uses « à »: « Je vais à Yaoundé ».",
      ok: true,
      sFr: ["Villes : « à » (à Bamenda, à Douala).", "Vrai."],
      sEn: ["Cities: « à » (à Bamenda, à Douala).", "True."],
    }),
    mcq({
      d: 2,
      fr: "Complète : « ___ heure est-il ? »", en: "Complete: « ___ heure est-il ? »",
      c: ["Quelle", "Quel", "Quels", "Qu'est-ce"], ok: 0,
      sFr: ["L'adjectif interrogatif s'accorde avec le nom.", "« heure » est féminin singulier : Quelle."],
      sEn: ["The question adjective agrees with the noun.", "« heure » is feminine singular: Quelle."],
    }),
  ]),

  topic("GO.FR.TRADUCTION", "FR", "Traduction anglais → français", "Translation from English into French", 3, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Traduis : 'I have been living in Buea for two years.'", en: "Translate: 'I have been living in Buea for two years.'",
      c: [
        "J'habite à Buea depuis deux ans.",
        { fr: "J'ai habité à Buea pendant deux ans.", en: "J'ai habité à Buea pendant deux ans.", whyFr: "Cela signifie que l'action est terminée.", whyEn: "This means the action is over." },
        "Je suis habité à Buea pour deux ans.",
        "J'habitais Buea il y a deux ans.",
      ], ok: 0,
      sFr: ["Une action commencée dans le passé et qui dure encore se rend par présent + « depuis ».", "J'habite à Buea depuis deux ans."],
      sEn: ["An action that started in the past and still continues is rendered with present tense + « depuis ».", "J'habite à Buea depuis deux ans."],
    }),
    mcq({
      d: 2,
      fr: "Traduis : 'He has just arrived.'", en: "Translate: 'He has just arrived.'",
      c: ["Il vient d'arriver.", "Il a juste arrivé.", "Il arrive juste.", "Il est arrivé juste."], ok: 0,
      sFr: ["'Has just + participe' = passé récent.", "En français : venir de + infinitif, « Il vient d'arriver »."],
      sEn: ["'Has just + participle' = recent past.", "In French: venir de + infinitive, « Il vient d'arriver »."],
    }),
    mcq({
      d: 1,
      fr: "Traduis : 'She is fifteen years old.'", en: "Translate: 'She is fifteen years old.'",
      c: ["Elle a quinze ans.", "Elle est quinze ans.", "Elle est âgée quinze.", "Elle a quinze années vieille."], ok: 0,
      sFr: ["L'âge s'exprime avec « avoir » en français.", "Elle a quinze ans."],
      sEn: ["Age is expressed with « avoir » in French.", "Elle a quinze ans."],
    }),
    tf({
      d: 2,
      fr: "'I miss my mother' se traduit par « Ma mère me manque ».", en: "'I miss my mother' translates as « Ma mère me manque ».",
      ok: true,
      sFr: ["Avec « manquer », le sujet français est la personne absente.", "« Ma mère me manque » : vrai."],
      sEn: ["With « manquer », the French subject is the person who is missed.", "« Ma mère me manque »: true."],
    }),
    essay({
      d: 3,
      fr: "Traduis en français : 'Last Saturday, my friends and I went to the market in Kumba. We bought fruit and vegetables for our mothers. On the way back, it started to rain, so we took shelter in a small shop.'", en: "Translate into French: 'Last Saturday, my friends and I went to the market in Kumba. We bought fruit and vegetables for our mothers. On the way back, it started to rain, so we took shelter in a small shop.'",
      rubric: [
        ["meaning", "Sens fidèle, rien d'oublié", "Faithful meaning, nothing left out", 8],
        ["grammar", "Temps et accords corrects", "Correct tenses and agreements", 6],
        ["vocabulary", "Vocabulaire juste", "Accurate vocabulary", 4],
        ["spelling", "Orthographe et accents", "Spelling and accents", 2],
      ],
      sFr: ["Proposition : « Samedi dernier, mes amis et moi sommes allés au marché de Kumba. »", "« Nous avons acheté des fruits et des légumes pour nos mères. »", "« Sur le chemin du retour, il a commencé à pleuvoir, alors nous nous sommes abrités dans une petite boutique. »", "Points à vérifier : auxiliaire être pour aller et s'abriter, accord « allés / abrités », article partitif « des »."],
      sEn: ["Model: « Samedi dernier, mes amis et moi sommes allés au marché de Kumba. »", "« Nous avons acheté des fruits et des légumes pour nos mères. »", "« Sur le chemin du retour, il a commencé à pleuvoir, alors nous nous sommes abrités dans une petite boutique. »", "Check: auxiliary être for aller and s'abriter, agreement « allés / abrités », partitive « des »."],
    }),
  ]),

  topic("GO.FR.REDACTION", "FR", "Rédaction : lettre et récit", "Writing: letter and narrative", 3, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Quelle formule convient pour commencer une lettre à un ami ?", en: "Which opening suits a letter to a friend?",
      c: ["Cher Paul,", "Monsieur le Directeur,", "À qui de droit,", "Madame, Monsieur,"], ok: 0,
      sFr: ["La lettre amicale emploie le tutoiement et un ton familier.", "On commence par « Cher Paul, » ou « Chère Awa, »."],
      sEn: ["A friendly letter uses « tu » and a familiar tone.", "Start with « Cher Paul, » or « Chère Awa, »."],
    }),
    mcq({
      d: 2,
      fr: "Quelle formule de fin convient à une lettre amicale ?", en: "Which closing suits a friendly letter?",
      c: ["Je t'embrasse bien fort.", "Veuillez agréer, Monsieur, mes salutations distinguées.", "Dans l'attente d'une suite favorable.", "Recevez mes respectueux hommages."], ok: 0,
      sFr: ["Les trois autres formules sont réservées aux lettres officielles.", "Réponse : « Je t'embrasse bien fort »."],
      sEn: ["The other three closings belong to formal letters.", "Answer: « Je t'embrasse bien fort »."],
    }),
    tf({
      d: 2,
      fr: "Dans un récit au passé, on emploie le passé composé (ou le passé simple) pour les actions et l'imparfait pour les descriptions.", en: "In a past narrative, the passé composé (or passé simple) is used for actions and the imperfect for descriptions.",
      ok: true,
      sFr: ["Actions ponctuelles : passé composé ou passé simple.", "Décor, habitudes, descriptions : imparfait. Vrai."],
      sEn: ["One-off actions: passé composé or passé simple.", "Background, habits, descriptions: imperfect. True."],
    }),
    essay({
      d: 3,
      fr: "Rédaction (environ 200 mots) : racontez comment un voleur a été arrêté dans votre quartier.", en: "Composition in French (about 200 words): tell how a thief was caught in your neighbourhood.",
      rubric: [
        ["presentation", "Présentation et paragraphes", "Layout and paragraphs", 3],
        ["content", "Récit cohérent : situation, événement, dénouement", "Coherent story: situation, event, ending", 7],
        ["organisation", "Connecteurs de temps (d'abord, soudain, enfin)", "Time connectors (d'abord, soudain, enfin)", 4],
        ["language", "Temps du passé, accords, vocabulaire", "Past tenses, agreements, vocabulary", 6],
      ],
      sFr: ["Situation initiale à l'imparfait : « Il était vingt heures, le quartier était calme… »", "Événement au passé composé : cri d'une voisine, poursuite, voisins qui encerclent le voleur.", "Dénouement : arrivée de la police, objet rendu ; pas de justice populaire.", "Conclusion : leçon de solidarité et de vigilance."],
      sEn: ["Opening in the imperfect: « Il était vingt heures, le quartier était calme… »", "Event in the passé composé: a neighbour shouts, a chase, neighbours surround the thief.", "Ending: the police arrive, the item is returned; no mob justice.", "Conclusion: a lesson in solidarity and vigilance."],
    }),
    essay({
      d: 3,
      fr: "Rédaction (environ 200 mots) : écrivez une lettre à un ami qui passe trop de temps sur son téléphone pour le convaincre de changer.", en: "Composition in French (about 200 words): write a letter to a friend who spends too much time on his phone, persuading him to change.",
      rubric: [
        ["format", "Format de la lettre amicale (lieu, date, formules)", "Friendly-letter format (place, date, greetings)", 3],
        ["content", "Arguments et conseils concrets", "Arguments and concrete advice", 7],
        ["tone", "Ton amical et persuasif", "Friendly, persuasive tone", 4],
        ["language", "Langue correcte", "Correct language", 6],
      ],
      sFr: ["En-tête : « Bamenda, le 5 mars 2027 », puis « Cher Ali, ».", "Prends des nouvelles, puis expose le problème : notes en baisse, sommeil, isolement.", "Conseils : horaires fixes, téléphone hors de la chambre, sport et lecture.", "Termine avec affection : « Je t'embrasse, ton ami… »."],
      sEn: ["Heading: « Bamenda, le 5 mars 2027 », then « Cher Ali, ».", "Ask for news, then state the problem: falling grades, lack of sleep, isolation.", "Advice: fixed times, phone out of the bedroom, sport and reading.", "End warmly: « Je t'embrasse, ton ami… »."],
    }),
  ]),

  // ───────────── Economics 0525 ─────────────
  topic("GO.ECO.BASICS", "ECO", "Rareté, coût d'opportunité et facteurs de production", "Scarcity, opportunity cost and factors of production", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Le problème économique fondamental vient :", en: "The basic economic problem arises from:",
      c: [
        { fr: "de besoins illimités face à des ressources limitées", en: "unlimited wants facing limited resources" },
        { fr: "du manque de monnaie", en: "a shortage of money", whyFr: "Imprimer plus de monnaie ne crée pas plus de ressources.", whyEn: "Printing more money does not create more resources." },
        { fr: "de la paresse des travailleurs", en: "lazy workers" },
        { fr: "des impôts trop élevés", en: "high taxes" },
      ], ok: 0,
      sFr: ["Les ressources (terre, travail, capital) sont rares.", "Les besoins sont illimités : il faut choisir. C'est la rareté."],
      sEn: ["Resources (land, labour, capital) are scarce.", "Wants are unlimited, so choices must be made. This is scarcity."],
    }),
    num({
      d: 2,
      fr: "Sur sa terre à Foumbot, un agriculteur peut produire soit 400 sacs de maïs, soit 200 sacs de haricots (frontière linéaire). Quel est le coût d'opportunité d'un sac de haricots, en sacs de maïs ?", en: "On his land in Foumbot, a farmer can grow either 400 bags of maize or 200 bags of beans (straight-line PPC). What is the opportunity cost of one bag of beans, in bags of maize?",
      ans: 2,
      sFr: ["Renoncer à 400 sacs de maïs donne 200 sacs de haricots.", "Coût d'un sac de haricots : 400 ÷ 200 = 2 sacs de maïs."],
      sEn: ["Giving up 400 bags of maize yields 200 bags of beans.", "Cost of one bag of beans: 400 ÷ 200 = 2 bags of maize."],
    }),
    mcq({
      d: 1,
      fr: "La rémunération de l'entrepreneur (entrepreneurship) est :", en: "The reward for entrepreneurship is:",
      c: ["profit", "rent", "wages", "interest"], ok: 0,
      sFr: ["Terre → rente ; travail → salaire ; capital → intérêt.", "Entrepreneur → profit."],
      sEn: ["Land → rent; labour → wages; capital → interest.", "Entrepreneur → profit."],
    }),
    tf({
      d: 2,
      fr: "Un point situé à l'extérieur de la frontière des possibilités de production est réalisable avec les ressources actuelles.", en: "A point outside the production possibility curve can be reached with present resources.",
      ok: false,
      sFr: ["La frontière marque le maximum produit avec les ressources et la technique actuelles.", "Un point extérieur n'est atteignable qu'après une croissance (plus de ressources, progrès technique)."],
      sEn: ["The curve shows the maximum output with present resources and technology.", "A point outside is reachable only after growth (more resources, better technology)."],
    }),
    essay({
      d: 3,
      fr: "(a) Définis le coût d'opportunité. (b) Explique, avec des exemples camerounais, trois situations où un élève, une famille ou l'État fait face à un coût d'opportunité. (20 points)", en: "(a) Define opportunity cost. (b) Using Cameroonian examples, explain three situations in which a student, a household or the government faces an opportunity cost. (20 marks)",
      rubric: [
        ["define", "Définition exacte", "Accurate definition", 4],
        ["points", "Trois situations bien expliquées", "Three situations well explained", 10],
        ["examples", "Exemples concrets du Cameroun", "Concrete Cameroonian examples", 4],
        ["presentation", "Présentation claire", "Clear presentation", 2],
      ],
      sFr: ["(a) Coût d'opportunité : la meilleure alternative à laquelle on renonce quand on fait un choix.", "Élève : une heure de révision au lieu d'une heure de football ; le coût est le match.", "Famille : payer les frais de scolarité plutôt qu'acheter un poste de télévision.", "État : construire une route Douala–Yaoundé plutôt qu'un hôpital ; le coût est l'hôpital non construit."],
      sEn: ["(a) Opportunity cost: the next best alternative given up when a choice is made.", "Student: an hour of revision instead of an hour of football; the cost is the match.", "Household: paying school fees rather than buying a television set.", "Government: building a Douala–Yaoundé road rather than a hospital; the cost is the hospital not built."],
    }),
  ]),

  topic("GO.ECO.DEMAND_SUPPLY", "ECO", "Demande, offre et équilibre", "Demand, supply and equilibrium", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Selon la loi de la demande, toutes choses égales par ailleurs, quand le prix d'un bien augmente :", en: "According to the law of demand, other things being equal, when the price of a good rises:",
      c: [
        { fr: "la quantité demandée baisse", en: "the quantity demanded falls" },
        { fr: "la quantité demandée augmente", en: "the quantity demanded rises" },
        { fr: "l'offre baisse", en: "supply falls" },
        { fr: "rien ne change", en: "nothing changes" },
      ], ok: 0,
      sFr: ["Prix et quantité demandée varient en sens inverse.", "La courbe de demande est décroissante."],
      sEn: ["Price and quantity demanded move in opposite directions.", "The demand curve slopes downwards."],
    }),
    num({
      d: 2,
      fr: "Demande : Qd = 100 − 2P ; offre : Qs = 20 + 2P (P en centaines de FCFA). Calcule le prix d'équilibre P.", en: "Demand: Qd = 100 − 2P; supply: Qs = 20 + 2P (P in hundreds of FCFA). Calculate the equilibrium price P.",
      ans: 20,
      sFr: ["À l'équilibre, Qd = Qs : 100 − 2P = 20 + 2P.", "80 = 4P, donc P = 20."],
      sEn: ["At equilibrium, Qd = Qs: 100 − 2P = 20 + 2P.", "80 = 4P, so P = 20."],
    }),
    num({
      d: 2,
      fr: "Avec Qd = 100 − 2P et Qs = 20 + 2P, quelle est la quantité d'équilibre ?", en: "With Qd = 100 − 2P and Qs = 20 + 2P, what is the equilibrium quantity?",
      ans: 60,
      sFr: ["Le prix d'équilibre est P = 20.", "Q = 100 − 2 × 20 = 60 (vérification : 20 + 40 = 60)."],
      sEn: ["The equilibrium price is P = 20.", "Q = 100 − 2 × 20 = 60 (check: 20 + 40 = 60)."],
    }),
    mcq({
      d: 2,
      fr: "Qu'est-ce qui déplace vers la droite la courbe de demande de pain ?", en: "What shifts the demand curve for bread to the right?",
      c: [
        { fr: "une hausse du revenu des consommateurs", en: "a rise in consumers' incomes" },
        { fr: "une baisse du prix du pain", en: "a fall in the price of bread", whyFr: "C'est un mouvement le long de la courbe, pas un déplacement.", whyEn: "That is a movement along the curve, not a shift." },
        { fr: "une hausse du prix de la farine", en: "a rise in the price of flour", whyFr: "Cela agit sur l'offre de pain.", whyEn: "That affects the supply of bread." },
        { fr: "une bonne récolte de blé", en: "a good wheat harvest" },
      ], ok: 0,
      sFr: ["Un déplacement de la demande vient d'un facteur autre que le prix du bien.", "Pour un bien normal, un revenu plus élevé augmente la demande à chaque prix."],
      sEn: ["A shift in demand comes from a factor other than the good's own price.", "For a normal good, higher income raises demand at every price."],
    }),
    tf({
      d: 2,
      fr: "Un prix minimum (prix plancher) fixé au-dessus du prix d'équilibre crée un excédent.", en: "A minimum price (price floor) set above the equilibrium price creates a surplus.",
      ok: true,
      sFr: ["Au-dessus de l'équilibre, l'offre dépasse la demande.", "L'écart est un excédent (surplus) : vrai."],
      sEn: ["Above equilibrium, supply exceeds demand.", "The gap is a surplus: true."],
    }),
  ]),

  topic("GO.ECO.ELASTICITY", "ECO", "Élasticités", "Elasticity", 3, O45, [
    num({
      d: 2, diag: true,
      fr: "Le prix d'un savon passe de 200 à 250 FCFA ; la quantité demandée passe de 100 à 80 unités. Calcule la valeur absolue de l'élasticité-prix de la demande.", en: "The price of a soap rises from 200 to 250 FCFA; quantity demanded falls from 100 to 80 units. Calculate the absolute value of the price elasticity of demand.",
      ans: 0.8, tol: 0.01,
      sFr: ["%ΔQ = (80 − 100) / 100 = −20 % ; %ΔP = (250 − 200) / 200 = +25 %.", "PED = 20 / 25 = 0,8 en valeur absolue."],
      sEn: ["%ΔQ = (80 − 100) / 100 = −20%; %ΔP = (250 − 200) / 200 = +25%.", "PED = 20 / 25 = 0.8 in absolute value."],
    }),
    mcq({
      d: 1,
      fr: "Une élasticité-prix de 0,8 (en valeur absolue) signifie que la demande est :", en: "A price elasticity of 0.8 (absolute value) means demand is:",
      c: ["inelastic", "elastic", "unitary", "perfectly elastic"], ok: 0,
      sFr: ["Inférieure à 1 : la quantité réagit moins que le prix.", "Demande inélastique."],
      sEn: ["Less than 1: quantity responds less than price.", "Inelastic demand."],
    }),
    mcq({
      d: 2,
      fr: "Quel bien a probablement une demande inélastique ?", en: "Which good probably has inelastic demand?",
      c: [
        { fr: "le sel de cuisine", en: "cooking salt" },
        { fr: "une marque précise de jus", en: "one particular brand of juice", whyFr: "Elle a de nombreux substituts : demande élastique.", whyEn: "It has many substitutes: elastic demand." },
        { fr: "un téléviseur de luxe", en: "a luxury television" },
        { fr: "un billet pour un concert", en: "a concert ticket" },
      ], ok: 0,
      sFr: ["Bien de nécessité, sans substitut proche, faible part du budget.", "Le sel : demande inélastique."],
      sEn: ["A necessity with no close substitute and a small share of the budget.", "Salt: inelastic demand."],
    }),
    tf({
      d: 2,
      fr: "Si la demande est élastique, une baisse de prix augmente la recette totale.", en: "If demand is elastic, a fall in price increases total revenue.",
      ok: true,
      sFr: ["Demande élastique : la quantité augmente proportionnellement plus que le prix ne baisse.", "Recette = prix × quantité augmente : vrai."],
      sEn: ["Elastic demand: quantity rises proportionally more than price falls.", "Revenue = price × quantity rises: true."],
    }),
    num({
      d: 2,
      fr: "Le revenu des ménages augmente de 10 % et la quantité demandée de riz augmente de 5 %. Calcule l'élasticité-revenu.", en: "Household income rises by 10% and the quantity of rice demanded rises by 5%. Calculate the income elasticity of demand.",
      ans: 0.5, tol: 0.01,
      sFr: ["YED = %ΔQ / %ΔRevenu.", "YED = 5 / 10 = 0,5 : bien normal de nécessité."],
      sEn: ["YED = %ΔQ / %ΔIncome.", "YED = 5 / 10 = 0.5: a normal necessity."],
    }),
  ]),

  topic("GO.ECO.COSTS", "ECO", "Coûts de production et croissance des entreprises", "Costs of production and growth of firms", 2, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Lequel est un coût fixe ?", en: "Which of these is a fixed cost?",
      c: [
        { fr: "le loyer de l'usine", en: "rent of the factory" },
        { fr: "les matières premières", en: "raw materials", whyFr: "Elles augmentent avec la production : coût variable.", whyEn: "They rise with output: variable cost." },
        { fr: "les salaires payés à la pièce", en: "piece-rate wages" },
        { fr: "le carburant des machines", en: "fuel for the machines" },
      ], ok: 0,
      sFr: ["Un coût fixe ne dépend pas de la quantité produite à court terme.", "Le loyer est dû même si l'usine ne produit rien."],
      sEn: ["A fixed cost does not depend on output in the short run.", "Rent is paid even if nothing is produced."],
    }),
    num({
      d: 2,
      fr: "Coût fixe total : 50 000 FCFA ; coût variable moyen : 200 FCFA par unité. Calcule le coût total (en FCFA) pour 500 unités.", en: "Total fixed cost: 50,000 FCFA; average variable cost: 200 FCFA per unit. Calculate the total cost (in FCFA) of 500 units.",
      ans: 150000,
      sFr: ["Coût variable total = 200 × 500 = 100 000.", "Coût total = 50 000 + 100 000 = 150 000."],
      sEn: ["Total variable cost = 200 × 500 = 100,000.", "Total cost = 50,000 + 100,000 = 150,000."],
    }),
    num({
      d: 2,
      fr: "Avec un coût total de 150 000 FCFA pour 500 unités, quel est le coût moyen (en FCFA) ?", en: "With a total cost of 150,000 FCFA for 500 units, what is the average cost (in FCFA)?",
      ans: 300,
      sFr: ["Coût moyen = coût total ÷ quantité.", "150 000 ÷ 500 = 300."],
      sEn: ["Average cost = total cost ÷ output.", "150,000 ÷ 500 = 300."],
    }),
    mcq({
      d: 2,
      fr: "La fusion de deux brasseries est une intégration :", en: "A merger of two breweries is:",
      c: ["horizontal integration", { fr: "vertical backward integration", en: "vertical backward integration", whyFr: "Ce serait le cas si la brasserie rachetait un fournisseur (fabrique de bouteilles).", whyEn: "That would be a brewery buying a supplier (a bottle factory)." }, "vertical forward integration", "lateral integration"], ok: 0,
      sFr: ["Deux entreprises au même stade de production, dans la même branche.", "C'est une intégration horizontale."],
      sEn: ["Two firms at the same stage of production in the same industry.", "This is horizontal integration."],
    }),
    tf({
      d: 1,
      fr: "Acheter les matières premières en gros à un prix réduit est une économie d'échelle interne.", en: "Buying raw materials in bulk at a lower price is an internal economy of scale.",
      ok: true,
      sFr: ["Elle vient de la taille de l'entreprise elle-même.", "C'est une économie d'achat (purchasing economy) : vrai."],
      sEn: ["It comes from the firm's own size.", "It is a purchasing economy: true."],
    }),
  ]),

  topic("GO.ECO.MONEY_BANK", "ECO", "Monnaie, banques et BEAC", "Money, banks and the BEAC", 3, O45, [
    mcq({
      d: 1, diag: true,
      fr: "La banque centrale du Cameroun est :", en: "Cameroon's central bank is:",
      c: [
        { fr: "la BEAC", en: "the BEAC" },
        { fr: "la BCEAO", en: "the BCEAO", whyFr: "C'est la banque centrale des États d'Afrique de l'Ouest (UEMOA).", whyEn: "It is the central bank of West African states (WAEMU)." },
        { fr: "la Banque mondiale", en: "the World Bank" },
        { fr: "le FMI", en: "the IMF" },
      ], ok: 0,
      sFr: ["Le Cameroun fait partie de la CEMAC.", "Sa banque centrale commune est la BEAC (Banque des États de l'Afrique centrale), qui émet le franc CFA d'Afrique centrale."],
      sEn: ["Cameroon belongs to CEMAC.", "Its common central bank is the BEAC (Bank of Central African States), which issues the Central African CFA franc."],
    }),
    mcq({
      d: 1,
      fr: "Quand la monnaie sert à comparer la valeur de biens différents, elle joue le rôle :", en: "When money is used to compare the value of different goods, it acts as:",
      c: ["a unit of account", "a store of value", "a medium of exchange", "a standard of deferred payment"], ok: 0,
      sFr: ["Exprimer tous les prix en FCFA permet de les comparer.", "C'est la fonction d'unité de compte."],
      sEn: ["Expressing all prices in FCFA makes them comparable.", "This is the unit-of-account function."],
    }),
    num({
      d: 2,
      fr: "Le taux de réserves obligatoires est de 20 %. Quel est le multiplicateur de crédit ?", en: "The required reserve ratio is 20%. What is the credit multiplier?",
      ans: 5,
      sFr: ["Multiplicateur = 1 ÷ taux de réserves.", "1 ÷ 0,20 = 5."],
      sEn: ["Multiplier = 1 ÷ reserve ratio.", "1 ÷ 0.20 = 5."],
    }),
    num({
      d: 3,
      fr: "Un dépôt initial de 2 000 000 FCFA est fait dans le système bancaire ; taux de réserves : 20 %. Quel est le total des dépôts (en FCFA) finalement créés ?", en: "An initial deposit of 2,000,000 FCFA enters the banking system; reserve ratio 20%. What total deposits (in FCFA) are finally created?",
      ans: 10000000,
      sFr: ["Multiplicateur = 1 ÷ 0,20 = 5.", "Dépôts totaux = 2 000 000 × 5 = 10 000 000 FCFA."],
      sEn: ["Multiplier = 1 ÷ 0.20 = 5.", "Total deposits = 2,000,000 × 5 = 10,000,000 FCFA."],
    }),
    tf({
      d: 1,
      fr: "Le troc exige une double coïncidence des besoins.", en: "Barter requires a double coincidence of wants.",
      ok: true,
      sFr: ["Chacun doit vouloir exactement ce que l'autre offre.", "C'est le principal inconvénient du troc : vrai."],
      sEn: ["Each person must want exactly what the other offers.", "This is the main drawback of barter: true."],
    }),
  ]),

  topic("GO.ECO.PUBLIC_FIN", "ECO", "Finances publiques et impôts", "Public finance and taxation", 2, O5, [
    mcq({
      d: 1, diag: true,
      fr: "Lequel est un impôt indirect ?", en: "Which of these is an indirect tax?",
      c: [{ fr: "la TVA", en: "VAT" }, { fr: "l'impôt sur le revenu", en: "income tax" }, { fr: "l'impôt sur les sociétés", en: "company tax" }, { fr: "l'impôt foncier", en: "property tax" }], ok: 0,
      sFr: ["Un impôt indirect frappe la dépense et est collecté par un intermédiaire (le commerçant).", "La TVA est incluse dans le prix des biens : impôt indirect."],
      sEn: ["An indirect tax falls on spending and is collected by an intermediary (the seller).", "VAT is included in the price of goods: indirect tax."],
    }),
    num({
      d: 2,
      fr: "Barème : 10 % sur les premiers 500 000 FCFA de revenu, 20 % au-delà. Calcule l'impôt (en FCFA) sur un revenu de 800 000 FCFA.", en: "Tax schedule: 10% on the first 500,000 FCFA of income, 20% above that. Calculate the tax (in FCFA) on an income of 800,000 FCFA.",
      ans: 110000,
      sFr: ["Tranche 1 : 10 % × 500 000 = 50 000.", "Tranche 2 : 20 % × (800 000 − 500 000) = 60 000.", "Total : 50 000 + 60 000 = 110 000 FCFA."],
      sEn: ["Band 1: 10% × 500,000 = 50,000.", "Band 2: 20% × (800,000 − 500,000) = 60,000.", "Total: 50,000 + 60,000 = 110,000 FCFA."],
    }),
    mcq({
      d: 1,
      fr: "Un impôt dont le taux augmente avec le revenu est :", en: "A tax whose rate rises as income rises is:",
      c: ["progressive", "proportional", "regressive", "indirect"], ok: 0,
      sFr: ["Proportionnel : taux constant ; régressif : taux qui baisse.", "Taux croissant : progressif."],
      sEn: ["Proportional: constant rate; regressive: falling rate.", "Rising rate: progressive."],
    }),
    tf({
      d: 2,
      fr: "Un impôt régressif prélève un pourcentage plus élevé sur les petits revenus que sur les grands.", en: "A regressive tax takes a larger percentage of low incomes than of high incomes.",
      ok: true,
      sFr: ["Exemple : une taxe fixe de 5 000 FCFA pèse 5 % d'un revenu de 100 000 mais 0,5 % d'un revenu de 1 000 000.", "Vrai."],
      sEn: ["Example: a flat 5,000 FCFA charge is 5% of a 100,000 income but 0.5% of a 1,000,000 income.", "True."],
    }),
    essay({
      d: 3,
      fr: "Explique quatre raisons pour lesquelles l'État camerounais lève des impôts. (20 points)", en: "Explain four reasons why the government of Cameroon levies taxes. (20 marks)",
      rubric: [
        ["define", "Définition de l'impôt", "Definition of a tax", 2],
        ["points", "Quatre raisons bien expliquées (3 points chacune)", "Four reasons well explained (3 marks each)", 12],
        ["examples", "Exemples pertinents", "Relevant examples", 4],
        ["presentation", "Présentation claire", "Clear presentation", 2],
      ],
      sFr: ["Définition : prélèvement obligatoire sans contrepartie directe, versé à l'État.", "Financer les dépenses publiques : écoles, hôpitaux, routes, sécurité.", "Redistribuer les revenus : impôt progressif, aides aux plus pauvres.", "Décourager la consommation nuisible : taxes sur le tabac et l'alcool.", "Protéger les industries locales et corriger la balance commerciale : droits de douane sur les importations."],
      sEn: ["Definition: a compulsory payment to the government with no direct return.", "To finance public spending: schools, hospitals, roads, security.", "To redistribute income: progressive tax, help for the poor.", "To discourage harmful consumption: taxes on tobacco and alcohol.", "To protect local industries and correct the trade balance: import duties."],
    }),
  ]),

  topic("GO.ECO.TRADE", "ECO", "Commerce international et restrictions", "International trade and trade restrictions", 2, O5, [
    mcq({
      d: 1, diag: true,
      fr: "Un tarif douanier (tariff) est :", en: "A tariff is:",
      c: [
        { fr: "un impôt sur les importations", en: "a tax on imports" },
        { fr: "une limite de quantité importée", en: "a limit on the quantity imported", whyFr: "C'est un quota.", whyEn: "That is a quota." },
        { fr: "une interdiction totale du commerce", en: "a total ban on trade", whyFr: "C'est un embargo.", whyEn: "That is an embargo." },
        { fr: "une aide aux producteurs locaux", en: "a grant to local producers" },
      ], ok: 0,
      sFr: ["Le tarif renchérit les produits importés.", "Il protège les producteurs locaux et rapporte des recettes à l'État."],
      sEn: ["A tariff makes imports dearer.", "It protects local producers and raises government revenue."],
    }),
    num({
      d: 1,
      fr: "Exportations visibles : 1 200 milliards FCFA ; importations visibles : 1 500 milliards FCFA. Calcule la balance commerciale (en milliards FCFA).", en: "Visible exports: 1,200 billion FCFA; visible imports: 1,500 billion FCFA. Calculate the balance of trade (in billions of FCFA).",
      ans: -300,
      sFr: ["Balance commerciale = exportations visibles − importations visibles.", "1 200 − 1 500 = −300 : déficit."],
      sEn: ["Balance of trade = visible exports − visible imports.", "1,200 − 1,500 = −300: a deficit."],
    }),
    mcq({
      d: 3,
      fr: "En un jour, le pays A produit 10 pagnes ou 5 sacs de riz ; le pays B produit 6 pagnes ou 6 sacs de riz. Selon l'avantage comparatif :", en: "In one day, country A makes 10 cloths or 5 bags of rice; country B makes 6 cloths or 6 bags of rice. By comparative advantage:",
      c: [
        { fr: "B doit se spécialiser dans le riz", en: "B should specialise in rice" },
        { fr: "A doit se spécialiser dans le riz", en: "A should specialise in rice" },
        { fr: "B doit tout produire", en: "B should produce everything" },
        { fr: "aucun échange n'est utile", en: "no trade is useful" },
      ], ok: 0,
      sFr: ["Coût d'un sac de riz : 2 pagnes en A, 1 pagne en B.", "B produit le riz au plus faible coût d'opportunité ; A se spécialise dans les pagnes."],
      sEn: ["Cost of one bag of rice: 2 cloths in A, 1 cloth in B.", "B has the lower opportunity cost in rice; A specialises in cloth."],
    }),
    tf({
      d: 1,
      fr: "Un embargo est une interdiction totale de commercer certains biens ou avec un pays.", en: "An embargo is a complete ban on trade in certain goods or with a country.",
      ok: true,
      sFr: ["Quota : limite ; tarif : taxe ; embargo : interdiction.", "Vrai."],
      sEn: ["Quota: limit; tariff: tax; embargo: ban.", "True."],
    }),
    essay({
      d: 3,
      fr: "Discute des arguments pour et contre les restrictions commerciales pour un pays comme le Cameroun. (20 points)", en: "Discuss the arguments for and against trade restrictions for a country like Cameroon. (20 marks)",
      rubric: [
        ["define", "Définition et formes (tarif, quota, embargo)", "Definition and forms (tariff, quota, embargo)", 4],
        ["for", "Arguments pour expliqués", "Arguments for explained", 6],
        ["against", "Arguments contre expliqués", "Arguments against explained", 6],
        ["conclusion", "Conclusion nuancée", "Balanced conclusion", 4],
      ],
      sFr: ["Définition : mesures limitant les échanges extérieurs (tarifs, quotas, embargos, contrôle des changes).", "Pour : protéger les industries naissantes, préserver l'emploi, réduire le déficit commercial, recettes douanières, empêcher le dumping.", "Contre : prix plus élevés pour les consommateurs, moins de choix, représailles des partenaires, inefficacité des entreprises protégées, contrebande.", "Conclusion : restrictions utiles si temporaires et ciblées, dans le cadre des accords de la CEMAC."],
      sEn: ["Definition: measures limiting foreign trade (tariffs, quotas, embargoes, exchange control).", "For: protect infant industries, save jobs, reduce the trade deficit, customs revenue, prevent dumping.", "Against: higher prices for consumers, less choice, retaliation by partners, inefficiency of protected firms, smuggling.", "Conclusion: restrictions help if temporary and targeted, within CEMAC agreements."],
    }),
  ]),

  topic("GO.ECO.POPULATION", "ECO", "Population et indicateurs démographiques", "Population and demographic indicators", 2, O45, [
    num({
      d: 1, diag: true,
      fr: "Une ville de 100 000 habitants enregistre 3 600 naissances dans l'année. Calcule le taux brut de natalité (pour 1 000 habitants).", en: "A town of 100,000 people records 3,600 births in a year. Calculate the crude birth rate (per 1,000 people).",
      ans: 36,
      sFr: ["Taux = naissances ÷ population × 1 000.", "3 600 ÷ 100 000 × 1 000 = 36 ‰."],
      sEn: ["Rate = births ÷ population × 1,000.", "3,600 ÷ 100,000 × 1,000 = 36 per 1,000."],
    }),
    num({
      d: 2,
      fr: "Même ville : 3 600 naissances et 1 200 décès pour 100 000 habitants. Calcule le taux d'accroissement naturel (en %).", en: "Same town: 3,600 births and 1,200 deaths for 100,000 people. Calculate the rate of natural increase (in %).",
      ans: 2.4, tol: 0.01,
      sFr: ["Accroissement naturel = 3 600 − 1 200 = 2 400.", "2 400 ÷ 100 000 × 100 = 2,4 %."],
      sEn: ["Natural increase = 3,600 − 1,200 = 2,400.", "2,400 ÷ 100,000 × 100 = 2.4%."],
    }),
    num({
      d: 2,
      fr: "Dans une région, 150 enfants meurent avant leur premier anniversaire pour 3 000 naissances vivantes. Calcule le taux de mortalité infantile (pour 1 000 naissances vivantes).", en: "In a region, 150 babies die before their first birthday out of 3,000 live births. Calculate the infant mortality rate (per 1,000 live births).",
      ans: 50,
      sFr: ["Taux = décès d'enfants de moins d'un an ÷ naissances vivantes × 1 000.", "150 ÷ 3 000 × 1 000 = 50 ‰."],
      sEn: ["Rate = deaths under one year ÷ live births × 1,000.", "150 ÷ 3,000 × 1,000 = 50 per 1,000."],
    }),
    mcq({
      d: 2,
      fr: "Une pyramide des âges à base large et sommet étroit indique :", en: "An age pyramid with a broad base and a narrow top shows:",
      c: [
        { fr: "une natalité élevée et une population jeune", en: "a high birth rate and a young population" },
        { fr: "une population vieillissante", en: "an ageing population" },
        { fr: "une natalité très faible", en: "a very low birth rate" },
        { fr: "une forte immigration de retraités", en: "heavy immigration of retired people" },
      ], ok: 0,
      sFr: ["La base représente les jeunes ; une base large = beaucoup de naissances.", "Sommet étroit : peu de personnes âgées. C'est le cas de la plupart des pays en développement."],
      sEn: ["The base shows the young; a broad base = many births.", "A narrow top: few old people. This is typical of most developing countries."],
    }),
    tf({
      d: 1,
      fr: "L'exode rural contribue au surpeuplement de villes comme Douala.", en: "Rural-urban migration contributes to overcrowding in cities like Douala.",
      ok: true,
      sFr: ["Les jeunes quittent les campagnes pour chercher emploi et services en ville.", "Conséquences : quartiers spontanés, chômage, pression sur les services : vrai."],
      sEn: ["Young people leave rural areas to find jobs and services in towns.", "Results: slums, unemployment, pressure on services: true."],
    }),
  ]),

  // ───────────── Commerce 0520 ─────────────
  topic("GO.COMM.TRADE", "COMM", "Commerce intérieur et extérieur", "Home and foreign trade", 3, O345, [
    mcq({
      d: 1, diag: true,
      fr: "Lequel est une importation invisible pour le Cameroun ?", en: "Which is an invisible import for Cameroon?",
      c: [
        { fr: "le fret payé à une compagnie maritime étrangère", en: "freight paid to a foreign shipping line" },
        { fr: "des voitures venant du Japon", en: "cars from Japan", whyFr: "Ce sont des biens : importation visible.", whyEn: "These are goods: a visible import." },
        { fr: "le cacao vendu aux Pays-Bas", en: "cocoa sold to the Netherlands", whyFr: "C'est une exportation.", whyEn: "That is an export." },
        { fr: "du blé acheté en France", en: "wheat bought from France" },
      ], ok: 0,
      sFr: ["Les invisibles sont des services (transport, assurance, banque, tourisme).", "Payer un service à l'étranger est une importation invisible."],
      sEn: ["Invisibles are services (transport, insurance, banking, tourism).", "Paying for a foreign service is an invisible import."],
    }),
    mcq({
      d: 1,
      fr: "Le commerçant qui achète en grande quantité aux fabricants et revend en petites quantités aux détaillants est :", en: "The trader who buys in bulk from manufacturers and sells in smaller lots to retailers is:",
      c: ["a wholesaler", "a retailer", "a consumer", "an agent"], ok: 0,
      sFr: ["Le grossiste fait le lien entre producteur et détaillant.", "Il « casse le vrac » (breaking bulk)."],
      sEn: ["The wholesaler links producer and retailer.", "He breaks bulk."],
    }),
    num({
      d: 2,
      fr: "Exportations visibles 800, importations visibles 950, exportations invisibles 300, importations invisibles 200 (milliards FCFA). Calcule le solde de la balance courante.", en: "Visible exports 800, visible imports 950, invisible exports 300, invisible imports 200 (billion FCFA). Calculate the current account balance.",
      ans: -50,
      sFr: ["Balance visible : 800 − 950 = −150 ; balance invisible : 300 − 200 = +100.", "Balance courante : −150 + 100 = −50 (déficit)."],
      sEn: ["Visible balance: 800 − 950 = −150; invisible balance: 300 − 200 = +100.", "Current account: −150 + 100 = −50 (deficit)."],
    }),
    tf({
      d: 2,
      fr: "Le commerce d'entrepôt (entrepôt trade) consiste à importer des biens pour les réexporter.", en: "Entrepôt trade means importing goods in order to re-export them.",
      ok: true,
      sFr: ["Un port comme Douala peut recevoir des marchandises destinées au Tchad ou à la RCA.", "Importer pour réexporter : vrai."],
      sEn: ["A port such as Douala can receive goods bound for Chad or the CAR.", "Importing in order to re-export: true."],
    }),
    essay({
      d: 3,
      fr: "Explique cinq difficultés du commerce extérieur et la façon de les surmonter. (20 points)", en: "Explain five problems of foreign trade and how each is overcome. (20 marks)",
      rubric: [
        ["problems", "Cinq difficultés identifiées", "Five problems identified", 10],
        ["solutions", "Solution adaptée à chacune", "A matching solution for each", 8],
        ["presentation", "Présentation claire", "Clear presentation", 2],
      ],
      sFr: ["Langue → interprètes, agents locaux, correspondance en anglais ou français.", "Monnaies différentes → banques, marché des changes.", "Distance et transport → transitaires, transport maritime ou aérien.", "Risques de perte → assurance maritime.", "Formalités douanières et lois différentes → commissionnaires en douane, documents (connaissement, certificat d'origine)."],
      sEn: ["Language → interpreters, local agents, correspondence in English or French.", "Different currencies → banks, foreign exchange market.", "Distance and transport → forwarding agents, sea or air transport.", "Risk of loss → marine insurance.", "Customs formalities and different laws → clearing agents, documents (bill of lading, certificate of origin)."],
    }),
  ]),

  topic("GO.COMM.BUSINESS_UNITS", "COMM", "Formes d'entreprises", "Forms of business organisation", 3, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Entreprise possédée et dirigée par une seule personne, à responsabilité illimitée :", en: "A business owned and controlled by one person, with unlimited liability:",
      c: ["sole trader", "partnership", "public limited company", "cooperative"], ok: 0,
      sFr: ["Un seul propriétaire qui prend toutes les décisions.", "Ses biens personnels répondent des dettes : responsabilité illimitée."],
      sEn: ["One owner who takes all decisions.", "His personal property covers the debts: unlimited liability."],
    }),
    mcq({
      d: 2,
      fr: "La responsabilité limitée signifie que :", en: "Limited liability means that:",
      c: [
        { fr: "les actionnaires ne perdent au plus que leur apport", en: "shareholders can lose at most what they invested" },
        { fr: "l'entreprise ne peut pas faire faillite", en: "the business cannot go bankrupt" },
        { fr: "les bénéfices sont limités", en: "profits are limited" },
        { fr: "le nombre d'employés est limité", en: "the number of employees is limited" },
      ], ok: 0,
      sFr: ["La société est une personne morale distincte de ses propriétaires.", "En cas de faillite, les biens personnels des actionnaires sont protégés."],
      sEn: ["The company is a legal person separate from its owners.", "If it fails, shareholders' personal property is protected."],
    }),
    num({
      d: 2,
      fr: "Les associés Ayuk et Bello partagent les bénéfices dans le rapport 3 : 2. Le bénéfice est de 500 000 FCFA. Quelle est la part d'Ayuk (en FCFA) ?", en: "Partners Ayuk and Bello share profits in the ratio 3 : 2. The profit is 500,000 FCFA. What is Ayuk's share (in FCFA)?",
      ans: 300000,
      sFr: ["Total des parts : 3 + 2 = 5.", "Ayuk : 3/5 × 500 000 = 300 000 FCFA."],
      sEn: ["Total parts: 3 + 2 = 5.", "Ayuk: 3/5 × 500,000 = 300,000 FCFA."],
    }),
    tf({
      d: 1,
      fr: "Une coopérative fonctionne selon le principe « un membre, une voix ».", en: "A cooperative society works on the principle 'one member, one vote'.",
      ok: true,
      sFr: ["Le pouvoir ne dépend pas du capital apporté.", "Vrai : c'est une gestion démocratique."],
      sEn: ["Power does not depend on capital contributed.", "True: it is democratic control."],
    }),
    essay({
      d: 3,
      fr: "Compare l'entreprise individuelle et la société anonyme (propriété, responsabilité, capital, contrôle, continuité). (20 points)", en: "Compare a sole trader and a public limited company (ownership, liability, capital, control, continuity). (20 marks)",
      rubric: [
        ["points", "Cinq critères comparés (3 points chacun)", "Five criteria compared (3 marks each)", 15],
        ["examples", "Exemples", "Examples", 3],
        ["presentation", "Présentation (tableau ou paragraphes)", "Presentation (table or paragraphs)", 2],
      ],
      sFr: ["Propriété : une personne / de nombreux actionnaires.", "Responsabilité : illimitée / limitée.", "Capital : épargne personnelle, petits prêts / émission d'actions au public.", "Contrôle : le propriétaire / un conseil d'administration élu par les actionnaires.", "Continuité : cesse avec le décès du propriétaire / la société survit à ses membres."],
      sEn: ["Ownership: one person / many shareholders.", "Liability: unlimited / limited.", "Capital: personal savings, small loans / shares sold to the public.", "Control: the owner / a board of directors elected by shareholders.", "Continuity: ends with the owner's death / the company outlives its members."],
    }),
  ]),

  topic("GO.COMM.DOCUMENTS", "COMM", "Documents commerciaux et remises", "Business documents and discounts", 3, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Quel document le vendeur envoie-t-il pour corriger une facturation excessive ?", en: "Which document does the seller send to correct an overcharge?",
      c: ["credit note", { fr: "debit note", en: "debit note", whyFr: "La note de débit corrige une sous-facturation.", whyEn: "A debit note corrects an undercharge." }, "invoice", "statement of account"], ok: 0,
      sFr: ["La note de crédit (avoir) réduit la somme due par l'acheteur.", "Elle sert aussi pour les retours de marchandises."],
      sEn: ["A credit note reduces the amount the buyer owes.", "It is also used for returned goods."],
    }),
    num({
      d: 2,
      fr: "Prix catalogue : 200 000 FCFA ; remise commerciale 10 % ; escompte de règlement 5 % pour paiement rapide. Combien l'acheteur paie-t-il (en FCFA) s'il règle rapidement ?", en: "List price: 200,000 FCFA; trade discount 10%; cash discount 5% for prompt payment. How much does the buyer pay (in FCFA) if he pays promptly?",
      ans: 171000,
      sFr: ["Après remise commerciale : 200 000 × 0,90 = 180 000.", "Après escompte : 180 000 × 0,95 = 171 000 FCFA."],
      sEn: ["After trade discount: 200,000 × 0.90 = 180,000.", "After cash discount: 180,000 × 0.95 = 171,000 FCFA."],
    }),
    mcq({
      d: 1,
      fr: "Quel document un acheteur envoie-t-il pour demander les prix et conditions ?", en: "Which document does a buyer send to ask for prices and terms?",
      c: ["letter of enquiry", "quotation", "invoice", "receipt"], ok: 0,
      sFr: ["L'acheteur se renseigne d'abord.", "Le vendeur répond ensuite par un devis (quotation)."],
      sEn: ["The buyer first asks for information.", "The seller then replies with a quotation."],
    }),
    mcq({
      d: 2,
      fr: "Quel est l'ordre habituel des documents ?", en: "What is the usual order of documents?",
      c: ["enquiry → quotation → order → invoice", "order → enquiry → invoice → quotation", "quotation → enquiry → invoice → order", "invoice → order → quotation → enquiry"], ok: 0,
      sFr: ["Demande de renseignements, devis, bon de commande.", "La facture vient avec ou après la livraison."],
      sEn: ["Enquiry, quotation, order.", "The invoice comes with or after delivery."],
    }),
    tf({
      d: 2,
      fr: "Une facture pro forma peut être envoyée avant la livraison, par exemple pour un paiement d'avance.", en: "A pro-forma invoice may be sent before delivery, for example when payment is required in advance.",
      ok: true,
      sFr: ["Elle informe l'acheteur du montant exact à payer.", "Elle sert aussi aux démarches d'importation : vrai."],
      sEn: ["It tells the buyer the exact amount to pay.", "It is also used for import formalities: true."],
    }),
  ]),

  topic("GO.COMM.INSURANCE", "COMM", "Assurance", "Insurance", 3, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Quel principe oblige les deux parties à révéler tous les faits importants ?", en: "Which principle requires both parties to disclose all material facts?",
      c: ["utmost good faith", "indemnity", "subrogation", "contribution"], ok: 0,
      sFr: ["Uberrimae fidei : la plus grande bonne foi.", "Cacher un fait important peut annuler le contrat."],
      sEn: ["Uberrimae fidei: utmost good faith.", "Hiding a material fact can make the contract void."],
    }),
    mcq({
      d: 2,
      fr: "Le principe qui replace l'assuré dans la même situation financière qu'avant le sinistre est :", en: "The principle that restores the insured to the same financial position as before the loss is:",
      c: ["indemnity", "insurable interest", "proximate cause", "utmost good faith"], ok: 0,
      sFr: ["L'assurance ne doit pas enrichir l'assuré.", "C'est le principe d'indemnité."],
      sEn: ["Insurance must not make the insured richer.", "This is the principle of indemnity."],
    }),
    num({
      d: 1,
      fr: "Une boutique est assurée pour 5 000 000 FCFA au taux de 2 %. Calcule la prime annuelle (en FCFA).", en: "A shop is insured for 5,000,000 FCFA at a rate of 2%. Calculate the annual premium (in FCFA).",
      ans: 100000,
      sFr: ["Prime = somme assurée × taux.", "5 000 000 × 0,02 = 100 000 FCFA."],
      sEn: ["Premium = sum insured × rate.", "5,000,000 × 0.02 = 100,000 FCFA."],
    }),
    tf({
      d: 2,
      fr: "La réassurance consiste pour un assureur à assurer une partie de ses risques auprès d'un autre assureur.", en: "Reinsurance is when an insurer insures part of its risk with another insurer.",
      ok: true,
      sFr: ["Elle répartit les gros risques (navires, usines) entre plusieurs compagnies.", "Vrai."],
      sEn: ["It spreads large risks (ships, factories) among several companies.", "True."],
    }),
    essay({
      d: 3,
      fr: "Explique cinq principes de l'assurance, avec un exemple pour chacun. (20 points)", en: "Explain five principles of insurance, with an example for each. (20 marks)",
      rubric: [
        ["principles", "Cinq principes définis (2 points chacun)", "Five principles defined (2 marks each)", 10],
        ["examples", "Un exemple pertinent par principe", "A relevant example for each", 8],
        ["presentation", "Présentation claire", "Clear presentation", 2],
      ],
      sFr: ["Intérêt assurable : on n'assure que ce dont la perte nous nuit (ma voiture, pas celle du voisin).", "Bonne foi : déclarer qu'on est fumeur pour une assurance vie.", "Indemnité : une moto de 800 000 FCFA volée est remboursée 800 000, pas plus.", "Contribution : deux assureurs du même bien partagent l'indemnité.", "Subrogation : après paiement, l'assureur récupère l'épave et les droits contre le responsable ; cause proximale : seul le risque assuré à l'origine du dommage est couvert."],
      sEn: ["Insurable interest: you insure only what you would lose by (your car, not your neighbour's).", "Utmost good faith: declaring that you smoke for life assurance.", "Indemnity: a stolen 800,000 FCFA motorbike is paid at 800,000, no more.", "Contribution: two insurers of the same property share the payment.", "Subrogation: after paying, the insurer takes the wreck and rights against the guilty party; proximate cause: only damage caused by the insured risk is covered."],
    }),
  ]),

  topic("GO.COMM.DISTRIBUTION", "COMM", "Distribution, entreposage et transport", "Distribution, warehousing and transport", 2, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Quel est le circuit de distribution le plus court ?", en: "Which is the shortest channel of distribution?",
      c: ["manufacturer → consumer", "manufacturer → retailer → consumer", "manufacturer → wholesaler → retailer → consumer", "manufacturer → agent → wholesaler → consumer"], ok: 0,
      sFr: ["Le circuit direct n'a pas d'intermédiaire.", "Exemple : un tailleur qui vend directement à ses clients."],
      sEn: ["The direct channel has no middleman.", "Example: a tailor selling straight to customers."],
    }),
    num({
      d: 2,
      fr: "Coût des ventes : 1 200 000 FCFA ; stock initial : 180 000 ; stock final : 220 000. Calcule le taux de rotation des stocks.", en: "Cost of sales: 1,200,000 FCFA; opening stock: 180,000; closing stock: 220,000. Calculate the rate of stock turnover.",
      ans: 6,
      sFr: ["Stock moyen = (180 000 + 220 000) ÷ 2 = 200 000.", "Rotation = 1 200 000 ÷ 200 000 = 6 fois."],
      sEn: ["Average stock = (180,000 + 220,000) ÷ 2 = 200,000.", "Turnover = 1,200,000 ÷ 200,000 = 6 times."],
    }),
    mcq({
      d: 2,
      fr: "Quel mode convient le mieux aux marchandises lourdes et de faible valeur sur une longue distance à l'intérieur du pays ?", en: "Which mode best suits heavy, low-value goods over a long inland distance?",
      c: ["rail", { fr: "air", en: "air", whyFr: "Trop cher pour des biens de faible valeur.", whyEn: "Too expensive for low-value goods." }, { fr: "pipeline", en: "pipeline", whyFr: "Réservé aux liquides et aux gaz.", whyEn: "Only for liquids and gases." }, "motorcycle"], ok: 0,
      sFr: ["Le rail transporte de gros volumes à faible coût par tonne.", "Exemple : bois ou ciment sur la ligne Douala–Ngaoundéré."],
      sEn: ["Rail carries large volumes at a low cost per tonne.", "Example: timber or cement on the Douala–Ngaoundéré line."],
    }),
    tf({
      d: 2,
      fr: "Un entrepôt sous douane (bonded warehouse) garde des marchandises importées dont les droits de douane ne sont pas encore payés.", en: "A bonded warehouse stores imported goods on which customs duty has not yet been paid.",
      ok: true,
      sFr: ["L'importateur paie les droits au moment où il retire les biens.", "Vrai."],
      sEn: ["The importer pays duty when he withdraws the goods.", "True."],
    }),
    essay({
      d: 3,
      fr: "Explique cinq facteurs à prendre en compte pour choisir l'emplacement d'un entrepôt. (20 points)", en: "Explain five factors to consider when choosing the location of a warehouse. (20 marks)",
      rubric: [
        ["points", "Cinq facteurs expliqués (3 points chacun)", "Five factors explained (3 marks each)", 15],
        ["examples", "Exemples", "Examples", 3],
        ["presentation", "Présentation claire", "Clear presentation", 2],
      ],
      sFr: ["Proximité des voies de transport (port, rail, route) : Douala pour les importations.", "Proximité du marché ou des producteurs.", "Coût et disponibilité du terrain.", "Sécurité contre le vol, l'incendie et les inondations.", "Disponibilité de la main-d'œuvre et des services (électricité, eau, banques)."],
      sEn: ["Nearness to transport routes (port, rail, road): Douala for imports.", "Nearness to the market or the producers.", "Cost and availability of land.", "Security against theft, fire and flooding.", "Availability of labour and services (electricity, water, banks)."],
    }),
  ]),

  topic("GO.COMM.BANKING", "COMM", "Banque et moyens de paiement", "Banking and means of payment", 2, O45, [
    mcq({
      d: 1, diag: true,
      fr: "Quel compte, avec chéquier, sert aux opérations courantes d'un commerçant ?", en: "Which account, with a cheque book, is used for a trader's day-to-day payments?",
      c: ["current account", "savings account", "fixed deposit account", "loan account"], ok: 0,
      sFr: ["Le compte courant permet dépôts et retraits fréquents par chèque.", "Il ne rapporte en général pas d'intérêt."],
      sEn: ["A current account allows frequent deposits and withdrawals by cheque.", "It usually earns no interest."],
    }),
    num({
      d: 1,
      fr: "Calcule l'intérêt simple (en FCFA) sur 400 000 FCFA placés à 5 % par an pendant 3 ans.", en: "Calculate the simple interest (in FCFA) on 400,000 FCFA at 5% per year for 3 years.",
      ans: 60000,
      sFr: ["I = capital × taux × durée.", "400 000 × 0,05 × 3 = 60 000 FCFA."],
      sEn: ["I = principal × rate × time.", "400,000 × 0.05 × 3 = 60,000 FCFA."],
    }),
    mcq({
      d: 2,
      fr: "Un chèque barré :", en: "A crossed cheque:",
      c: [
        { fr: "doit être versé sur un compte bancaire", en: "must be paid into a bank account" },
        { fr: "peut être encaissé en espèces au guichet", en: "can be cashed over the counter" },
        { fr: "n'a pas de date", en: "has no date" },
        { fr: "est toujours sans provision", en: "is always dishonoured" },
      ], ok: 0,
      sFr: ["Les deux traits parallèles empêchent le paiement en espèces.", "Cela réduit le risque en cas de vol."],
      sEn: ["The two parallel lines prevent cash payment.", "This reduces the risk if the cheque is stolen."],
    }),
    tf({
      d: 1,
      fr: "Un compte à terme (fixed deposit) permet de retirer à tout moment sans préavis ni pénalité.", en: "A fixed deposit account allows withdrawal at any time without notice or penalty.",
      ok: false,
      sFr: ["L'argent est bloqué pour une durée convenue, en échange d'un intérêt plus élevé.", "Un retrait anticipé entraîne préavis ou pénalité : faux."],
      sEn: ["The money is locked for an agreed period in exchange for higher interest.", "Early withdrawal needs notice or carries a penalty: false."],
    }),
    essay({
      d: 3,
      fr: "Explique quatre services que les banques commerciales offrent aux commerçants. (20 points)", en: "Explain four services that commercial banks offer to traders. (20 marks)",
      rubric: [
        ["points", "Quatre services expliqués (4 points chacun)", "Four services explained (4 marks each)", 16],
        ["examples", "Exemples", "Examples", 2],
        ["presentation", "Présentation claire", "Clear presentation", 2],
      ],
      sFr: ["Garde de l'argent en sécurité (comptes courants et d'épargne).", "Prêts et découverts pour financer le stock.", "Moyens de paiement : chèques, virements, cartes, paiement mobile.", "Conseils financiers, change de devises et lettres de crédit pour le commerce extérieur."],
      sEn: ["Safe keeping of money (current and savings accounts).", "Loans and overdrafts to finance stock.", "Means of payment: cheques, transfers, cards, mobile payments.", "Financial advice, foreign exchange and letters of credit for foreign trade."],
    }),
  ]),

  // ───────────── Accounting 0505 ─────────────
  topic("GO.COMPTA.DOUBLE_ENTRY", "COMPTA", "Partie double et équation comptable", "Double entry and the accounting equation", 3, O345, [
    num({
      d: 1, diag: true,
      fr: "Actifs : 5 000 000 FCFA ; dettes : 1 500 000 FCFA. Calcule le capital (en FCFA).", en: "Assets: 5,000,000 FCFA; liabilities: 1,500,000 FCFA. Calculate the capital (in FCFA).",
      ans: 3500000,
      sFr: ["Équation comptable : Actifs = Capital + Dettes.", "Capital = 5 000 000 − 1 500 000 = 3 500 000 FCFA."],
      sEn: ["Accounting equation: Assets = Capital + Liabilities.", "Capital = 5,000,000 − 1,500,000 = 3,500,000 FCFA."],
    }),
    mcq({
      d: 1,
      fr: "Achat de marchandises à crédit au fournisseur Fon. Quelle écriture ?", en: "Goods bought on credit from the supplier Fon. Which entry?",
      c: [
        { fr: "Débit Achats, Crédit Fon", en: "Debit Purchases, Credit Fon" },
        { fr: "Débit Fon, Crédit Achats", en: "Debit Fon, Credit Purchases" },
        { fr: "Débit Achats, Crédit Caisse", en: "Debit Purchases, Credit Cash", whyFr: "Rien n'est payé : c'est un achat à crédit.", whyEn: "Nothing is paid: it is a credit purchase." },
        { fr: "Débit Caisse, Crédit Fon", en: "Debit Cash, Credit Fon" },
      ], ok: 0,
      sFr: ["Le compte Achats reçoit : débit.", "Le fournisseur Fon donne et devient créancier : crédit."],
      sEn: ["The Purchases account receives: debit.", "The supplier Fon gives and becomes a creditor: credit."],
    }),
    mcq({
      d: 2,
      fr: "Le propriétaire retire de l'argent de la caisse pour son usage personnel. Quelle écriture ?", en: "The owner takes cash from the business for personal use. Which entry?",
      c: [
        { fr: "Débit Prélèvements, Crédit Caisse", en: "Debit Drawings, Credit Cash" },
        { fr: "Débit Caisse, Crédit Prélèvements", en: "Debit Cash, Credit Drawings" },
        { fr: "Débit Charges, Crédit Capital", en: "Debit Expenses, Credit Capital" },
        { fr: "Débit Capital, Crédit Banque", en: "Debit Capital, Credit Bank" },
      ], ok: 0,
      sFr: ["Le compte Prélèvements (drawings) enregistre ce que le propriétaire retire : débit.", "La caisse diminue : crédit."],
      sEn: ["The Drawings account records what the owner takes: debit.", "Cash falls: credit."],
    }),
    tf({
      d: 1,
      fr: "Chaque écriture au débit doit avoir une écriture au crédit de même montant.", en: "Every debit entry must have a matching credit entry of the same amount.",
      ok: true,
      sFr: ["C'est le principe de la partie double.", "La balance (trial balance) est donc équilibrée : vrai."],
      sEn: ["This is the double-entry principle.", "So the trial balance agrees: true."],
    }),
    num({
      d: 2,
      fr: "Dans une balance, le total débit est 2 450 000 FCFA. Au crédit figurent : capital 1 800 000, fournisseurs 350 000 et un emprunt bancaire inconnu. Calcule l'emprunt (en FCFA).", en: "In a trial balance, the debit total is 2,450,000 FCFA. The credit side shows capital 1,800,000, creditors 350,000 and an unknown bank loan. Calculate the loan (in FCFA).",
      ans: 300000,
      sFr: ["Total crédit = total débit = 2 450 000.", "Emprunt = 2 450 000 − 1 800 000 − 350 000 = 300 000 FCFA."],
      sEn: ["Credit total = debit total = 2,450,000.", "Loan = 2,450,000 − 1,800,000 − 350,000 = 300,000 FCFA."],
    }),
  ]),

  topic("GO.COMPTA.DEPRECIATION", "COMPTA", "Amortissements", "Depreciation", 3, O45, [
    num({
      d: 1, diag: true,
      fr: "Machine : coût 1 200 000 FCFA, valeur résiduelle 200 000, durée 5 ans. Amortissement annuel (linéaire, en FCFA) ?", en: "Machine: cost 1,200,000 FCFA, residual value 200,000, life 5 years. Annual depreciation (straight line, in FCFA)?",
      ans: 200000,
      sFr: ["Linéaire : (coût − valeur résiduelle) ÷ durée.", "(1 200 000 − 200 000) ÷ 5 = 200 000 FCFA."],
      sEn: ["Straight line: (cost − residual value) ÷ life.", "(1,200,000 − 200,000) ÷ 5 = 200,000 FCFA."],
    }),
    num({
      d: 2,
      fr: "Même machine, amortissement linéaire : quelle est la valeur nette comptable (en FCFA) après 3 ans ?", en: "Same machine, straight line: what is the net book value (in FCFA) after 3 years?",
      ans: 600000,
      sFr: ["Amortissements cumulés : 3 × 200 000 = 600 000.", "VNC = 1 200 000 − 600 000 = 600 000 FCFA."],
      sEn: ["Accumulated depreciation: 3 × 200,000 = 600,000.", "NBV = 1,200,000 − 600,000 = 600,000 FCFA."],
    }),
    num({
      d: 2,
      fr: "Véhicule de 1 000 000 FCFA amorti en dégressif (reducing balance) à 20 %. Calcule l'amortissement de la 2e année (en FCFA).", en: "A 1,000,000 FCFA vehicle is depreciated at 20% reducing balance. Calculate the depreciation for year 2 (in FCFA).",
      ans: 160000,
      sFr: ["Année 1 : 20 % × 1 000 000 = 200 000 ; VNC = 800 000.", "Année 2 : 20 % × 800 000 = 160 000 FCFA."],
      sEn: ["Year 1: 20% × 1,000,000 = 200,000; NBV = 800,000.", "Year 2: 20% × 800,000 = 160,000 FCFA."],
    }),
    mcq({
      d: 1,
      fr: "Quelle méthode donne la même dotation chaque année ?", en: "Which method gives the same charge every year?",
      c: ["straight line", "reducing balance", "revaluation", "sum of digits"], ok: 0,
      sFr: ["Le linéaire répartit également le coût sur la durée.", "Le dégressif donne des dotations décroissantes."],
      sEn: ["Straight line spreads the cost equally over the life.", "Reducing balance gives falling charges."],
    }),
    tf({
      d: 2,
      fr: "Les terrains sont normalement amortis.", en: "Land is normally depreciated.",
      ok: false,
      sFr: ["Un terrain ne s'use pas et a une durée de vie illimitée.", "On ne l'amortit pas (sauf mines, carrières) : faux."],
      sEn: ["Land does not wear out and has an unlimited life.", "It is not depreciated (except mines, quarries): false."],
    }),
  ]),

  topic("GO.COMPTA.STOCK", "COMPTA", "Évaluation des stocks (FIFO, coût moyen)", "Stock valuation (FIFO, weighted average)", 2, O5, [
    mcq({
      d: 1, diag: true,
      fr: "La méthode FIFO suppose que :", en: "The FIFO method assumes that:",
      c: [
        { fr: "les premiers articles entrés sortent les premiers", en: "the first items received are the first issued" },
        { fr: "les derniers articles entrés sortent les premiers", en: "the last items received are the first issued" },
        { fr: "tous les articles ont le même prix", en: "all items have the same price" },
        { fr: "le stock n'est jamais évalué", en: "stock is never valued" },
      ], ok: 0,
      sFr: ["First In, First Out.", "Le stock final est donc valorisé aux prix les plus récents."],
      sEn: ["First In, First Out.", "So closing stock is valued at the most recent prices."],
    }),
    num({
      d: 2,
      fr: "Entrées : 1er janvier, 100 unités à 500 FCFA ; 10 janvier, 100 unités à 600 FCFA. Sortie le 15 janvier : 150 unités. Valeur du stock final en FIFO (en FCFA) ?", en: "Receipts: 1 January, 100 units at 500 FCFA; 10 January, 100 units at 600 FCFA. Issue on 15 January: 150 units. Value of closing stock under FIFO (in FCFA)?",
      ans: 30000,
      sFr: ["La sortie prend les 100 unités à 500 puis 50 unités à 600.", "Il reste 50 unités à 600 : 50 × 600 = 30 000 FCFA."],
      sEn: ["The issue takes the 100 units at 500, then 50 units at 600.", "50 units at 600 remain: 50 × 600 = 30,000 FCFA."],
    }),
    num({
      d: 2,
      fr: "Mêmes données : coût des 150 unités sorties en FIFO (en FCFA) ?", en: "Same data: cost of the 150 units issued under FIFO (in FCFA)?",
      ans: 80000,
      sFr: ["100 × 500 = 50 000 et 50 × 600 = 30 000.", "Total : 80 000 FCFA."],
      sEn: ["100 × 500 = 50,000 and 50 × 600 = 30,000.", "Total: 80,000 FCFA."],
    }),
    num({
      d: 2,
      fr: "Mêmes entrées : calcule le coût moyen pondéré unitaire (en FCFA).", en: "Same receipts: calculate the weighted average unit cost (in FCFA).",
      ans: 550,
      sFr: ["Valeur totale : 100 × 500 + 100 × 600 = 110 000 pour 200 unités.", "Coût moyen : 110 000 ÷ 200 = 550 FCFA."],
      sEn: ["Total value: 100 × 500 + 100 × 600 = 110,000 for 200 units.", "Average cost: 110,000 ÷ 200 = 550 FCFA."],
    }),
    tf({
      d: 3,
      fr: "Quand les prix montent, la méthode FIFO donne un stock final plus élevé que la méthode du coût moyen pondéré.", en: "When prices are rising, FIFO gives a higher closing stock than the weighted average method.",
      ok: true,
      sFr: ["FIFO valorise le stock restant aux derniers prix, les plus élevés.", "Exemple : 50 × 600 = 30 000 contre 50 × 550 = 27 500 : vrai."],
      sEn: ["FIFO values remaining stock at the latest, highest prices.", "Example: 50 × 600 = 30,000 against 50 × 550 = 27,500: true."],
    }),
  ]),

  topic("GO.COMPTA.BANK_REC", "COMPTA", "Rapprochement bancaire", "Bank reconciliation", 3, O5, [
    mcq({
      d: 1, diag: true,
      fr: "Les chèques émis par l'entreprise mais pas encore présentés à la banque sont appelés :", en: "Cheques issued by the business but not yet presented at the bank are called:",
      c: ["unpresented cheques", "uncredited cheques", "dishonoured cheques", "standing orders"], ok: 0,
      sFr: ["Ils figurent dans le livre de caisse mais pas encore sur le relevé.", "Ce sont des chèques non présentés."],
      sEn: ["They are in the cash book but not yet on the bank statement.", "They are unpresented cheques."],
    }),
    num({
      d: 2,
      fr: "Solde débiteur du livre de banque : 450 000 FCFA. Chèques non présentés : 80 000 ; versements non encore crédités : 50 000. Quel solde montre le relevé bancaire (en FCFA) ?", en: "Cash book (bank column) debit balance: 450,000 FCFA. Unpresented cheques: 80,000; deposits not yet credited: 50,000. What balance does the bank statement show (in FCFA)?",
      ans: 480000,
      sFr: ["Les chèques non présentés n'ont pas encore réduit le solde bancaire : + 80 000.", "Les versements non crédités ne l'ont pas encore augmenté : − 50 000.", "450 000 + 80 000 − 50 000 = 480 000 FCFA."],
      sEn: ["Unpresented cheques have not yet reduced the bank balance: + 80,000.", "Uncredited deposits have not yet increased it: − 50,000.", "450,000 + 80,000 − 50,000 = 480,000 FCFA."],
    }),
    num({
      d: 1,
      fr: "Livre de banque : 300 000 FCFA (débit). Le relevé montre des frais bancaires de 5 000 FCFA non enregistrés. Solde corrigé du livre de banque (en FCFA) ?", en: "Cash book: 300,000 FCFA (debit). The statement shows bank charges of 5,000 FCFA not yet recorded. Adjusted cash book balance (in FCFA)?",
      ans: 295000,
      sFr: ["Les frais réduisent l'argent en banque.", "300 000 − 5 000 = 295 000 FCFA."],
      sEn: ["Charges reduce the money in the bank.", "300,000 − 5,000 = 295,000 FCFA."],
    }),
    tf({
      d: 1,
      fr: "Les frais bancaires apparus sur le relevé doivent être enregistrés dans le livre de banque.", en: "Bank charges shown on the bank statement must be entered in the cash book.",
      ok: true,
      sFr: ["L'entreprise les découvre par le relevé.", "On met d'abord à jour le livre de banque, puis on fait le rapprochement : vrai."],
      sEn: ["The business learns of them from the statement.", "First update the cash book, then reconcile: true."],
    }),
    mcq({
      d: 2,
      fr: "Un client a payé directement sur notre compte bancaire (virement reçu). Comment met-on à jour le livre de banque ?", en: "A customer paid directly into our bank account (credit transfer). How is the cash book updated?",
      c: [
        { fr: "au débit du livre de banque", en: "debit the cash book" },
        { fr: "au crédit du livre de banque", en: "credit the cash book", whyFr: "Le crédit du livre de banque correspond aux sorties d'argent.", whyEn: "The credit side of the cash book records money going out." },
        { fr: "aucune écriture", en: "no entry" },
        { fr: "seulement dans le compte du client", en: "only in the customer's account" },
      ], ok: 0,
      sFr: ["L'argent en banque augmente : débit du livre de banque.", "Contrepartie : crédit du compte du client."],
      sEn: ["Money in the bank increases: debit the cash book.", "Double entry: credit the customer's account."],
    }),
  ]),

  topic("GO.COMPTA.FINAL_ACCOUNTS", "COMPTA", "États financiers de l'entrepreneur individuel", "Final accounts of a sole trader", 3, O5, [
    num({
      d: 1, diag: true,
      fr: "Ventes : 2 000 000 FCFA ; coût des ventes : 1 200 000 FCFA. Calcule la marge brute (en FCFA).", en: "Sales: 2,000,000 FCFA; cost of sales: 1,200,000 FCFA. Calculate the gross profit (in FCFA).",
      ans: 800000,
      sFr: ["Marge brute = ventes − coût des ventes.", "2 000 000 − 1 200 000 = 800 000 FCFA."],
      sEn: ["Gross profit = sales − cost of sales.", "2,000,000 − 1,200,000 = 800,000 FCFA."],
    }),
    num({
      d: 2,
      fr: "Stock initial : 150 000 ; achats : 900 000 ; stock final : 250 000 (FCFA). Calcule le coût des ventes (en FCFA).", en: "Opening stock: 150,000; purchases: 900,000; closing stock: 250,000 (FCFA). Calculate the cost of sales (in FCFA).",
      ans: 800000,
      sFr: ["Coût des ventes = stock initial + achats − stock final.", "150 000 + 900 000 − 250 000 = 800 000 FCFA."],
      sEn: ["Cost of sales = opening stock + purchases − closing stock.", "150,000 + 900,000 − 250,000 = 800,000 FCFA."],
    }),
    num({
      d: 2,
      fr: "Marge brute : 800 000 ; escomptes obtenus : 20 000 ; charges (loyer, salaires, électricité) : 350 000 (FCFA). Calcule le bénéfice net (en FCFA).", en: "Gross profit: 800,000; discount received: 20,000; expenses (rent, wages, electricity): 350,000 (FCFA). Calculate the net profit (in FCFA).",
      ans: 470000,
      sFr: ["Bénéfice net = marge brute + autres produits − charges.", "800 000 + 20 000 − 350 000 = 470 000 FCFA."],
      sEn: ["Net profit = gross profit + other income − expenses.", "800,000 + 20,000 − 350,000 = 470,000 FCFA."],
    }),
    mcq({
      d: 1,
      fr: "Lequel est un actif courant au bilan ?", en: "Which is a current asset in the balance sheet?",
      c: [
        { fr: "les clients (débiteurs)", en: "debtors" },
        { fr: "les bâtiments", en: "premises", whyFr: "Actif non courant (immobilisation).", whyEn: "A non-current (fixed) asset." },
        { fr: "les fournisseurs", en: "creditors", whyFr: "C'est une dette.", whyEn: "That is a liability." },
        { fr: "le capital", en: "capital" },
      ], ok: 0,
      sFr: ["Les actifs courants se transforment en argent à court terme.", "Stock, clients, banque, caisse."],
      sEn: ["Current assets turn into cash in the short term.", "Stock, debtors, bank, cash."],
    }),
    tf({
      d: 2,
      fr: "Les prélèvements du propriétaire sont enregistrés comme une charge dans le compte de résultat.", en: "The owner's drawings are recorded as an expense in the profit and loss account.",
      ok: false,
      sFr: ["Les prélèvements ne sont pas des charges de l'entreprise.", "Ils sont déduits du capital au bilan : faux."],
      sEn: ["Drawings are not business expenses.", "They are deducted from capital in the balance sheet: false."],
    }),
  ]),

  topic("GO.COMPTA.NPO", "COMPTA", "Associations à but non lucratif", "Non-profit-making organisations", 2, O5, [
    mcq({
      d: 1, diag: true,
      fr: "Dans une association à but non lucratif, l'équivalent du capital s'appelle :", en: "In a non-profit-making organisation, the equivalent of capital is called:",
      c: ["accumulated fund", "share capital", "drawings", "goodwill"], ok: 0,
      sFr: ["L'association n'a pas de propriétaire qui apporte un capital.", "Ses ressources nettes forment le fonds accumulé (accumulated fund)."],
      sEn: ["The club has no owner contributing capital.", "Its net resources form the accumulated fund."],
    }),
    mcq({
      d: 1,
      fr: "Le compte des recettes et paiements (receipts and payments account) est :", en: "The receipts and payments account is:",
      c: [
        { fr: "un résumé du livre de caisse", en: "a summary of the cash book" },
        { fr: "l'équivalent du compte de résultat", en: "the equivalent of the profit and loss account", whyFr: "C'est le rôle du compte des produits et charges (income and expenditure).", whyEn: "That is the role of the income and expenditure account." },
        { fr: "un bilan", en: "a balance sheet" },
        { fr: "un compte de stock", en: "a stock account" },
      ], ok: 0,
      sFr: ["Il reprend tous les encaissements et décaissements de l'année, quelle que soit la période concernée.", "Il commence et finit par des soldes de trésorerie."],
      sEn: ["It lists all cash received and paid during the year, whatever period they concern.", "It starts and ends with cash balances."],
    }),
    num({
      d: 3,
      fr: "Cotisations reçues dans l'année : 300 000 FCFA, dont 30 000 d'arriérés de l'an dernier et 20 000 payées d'avance pour l'an prochain. Cotisations dues non payées en fin d'année : 40 000. Montant des cotisations à porter au compte des produits et charges (en FCFA) ?", en: "Subscriptions received in the year: 300,000 FCFA, including 30,000 arrears for last year and 20,000 paid in advance for next year. Subscriptions owing at year end: 40,000. Amount for the income and expenditure account (in FCFA)?",
      ans: 290000,
      sFr: ["Retire ce qui ne concerne pas l'année : 300 000 − 30 000 − 20 000 = 250 000.", "Ajoute ce qui est dû pour l'année : 250 000 + 40 000 = 290 000 FCFA."],
      sEn: ["Remove what does not belong to this year: 300,000 − 30,000 − 20,000 = 250,000.", "Add what is owing for this year: 250,000 + 40,000 = 290,000 FCFA."],
    }),
    num({
      d: 1,
      fr: "Un club possède des actifs de 1 500 000 FCFA et des dettes de 200 000 FCFA. Calcule le fonds accumulé (en FCFA).", en: "A club has assets of 1,500,000 FCFA and liabilities of 200,000 FCFA. Calculate the accumulated fund (in FCFA).",
      ans: 1300000,
      sFr: ["Fonds accumulé = actifs − dettes.", "1 500 000 − 200 000 = 1 300 000 FCFA."],
      sEn: ["Accumulated fund = assets − liabilities.", "1,500,000 − 200,000 = 1,300,000 FCFA."],
    }),
    tf({
      d: 1,
      fr: "L'excédent des produits sur les charges d'une association s'appelle un excédent (surplus).", en: "An excess of income over expenditure in a club is called a surplus.",
      ok: true,
      sFr: ["On ne parle pas de bénéfice pour une association.", "Excédent (surplus) ou déficit : vrai."],
      sEn: ["We do not speak of profit for a club.", "Surplus or deficit: true."],
    }),
  ]),
  // Suite (Geography, History, Citizenship, Religious Studies, Logic) : content-gce-o-arts-2.mts.
];
