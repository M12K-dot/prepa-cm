// Vérifie les cours de content/ : npx tsx scripts/check-content.mts [lot]
// Avec un lot, n'affiche que les problèmes qui le concernent (fichiers et ids préfixés par le nom du lot).
import { join } from "node:path";
import { checkContent, loadReferential } from "../src/lib/content-check";

const root = join(process.cwd(), "content");
const lot = process.argv[2];
const all = checkContent(root, loadReferential(root));
const bundle = all.bundle;
const errors = lot ? all.errors.filter((e) => e.includes(lot)) : all.errors;
console.log(`${bundle.lessons.length} leçons, ${bundle.sources.length} sources, ${bundle.syllabi.length} programmes, ${bundle.topics.length} notions nouvelles`);
for (const e of errors) console.log(`✗ ${e}`);
console.log(errors.length ? `${errors.length} problème(s)` : "OK");
process.exit(errors.length ? 1 : 0);
