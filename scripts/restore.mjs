// Restaure une sauvegarde de scripts/backup.mjs dans une base VIDE déjà migrée (npx prisma migrate deploy).
// Usage : npm run db:restore -- <fichier .json.gz>
//   BACKUP_DATABASE_URL : URL Postgres de la base cible (sinon lue dans ~/.prepa-cm/backup.env)
// Refuse d'écrire si une table de la cible contient déjà des lignes : jamais d'écrasement.
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { PrismaClient } from "@prisma/client";

const envFile = join(homedir(), ".prepa-cm", "backup.env");
if (!process.env.BACKUP_DATABASE_URL && existsSync(envFile)) process.loadEnvFile(envFile);
const file = process.argv[2];
const url = process.env.BACKUP_DATABASE_URL;
if (!file || !url) throw new Error("Usage : BACKUP_DATABASE_URL=… node scripts/restore.mjs <fichier .json.gz>");
const schema = new URL(url).searchParams.get("schema") ?? "public";
const { tables } = JSON.parse(gunzipSync(readFileSync(file)).toString("utf8"));
delete tables._prisma_migrations; // recréée par prisma migrate deploy

const db = new PrismaClient({ datasourceUrl: url });
try {
  const deps = await db.$queryRaw`
    SELECT c.relname AS child, p.relname AS parent FROM pg_constraint k
    JOIN pg_class c ON c.oid = k.conrelid JOIN pg_class p ON p.oid = k.confrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE k.contype = 'f' AND n.nspname = ${schema} AND c.relname <> p.relname`;
  // Ordre d'insertion : une table après celles qu'elle référence.
  const order = [];
  const pending = new Set(Object.keys(tables));
  while (pending.size) {
    const ready = [...pending].filter((t) => !deps.some((d) => d.child === t && pending.has(d.parent)));
    if (!ready.length) throw new Error(`Dépendances circulaires : ${[...pending].join(", ")}`);
    for (const t of ready) { order.push(t); pending.delete(t); }
  }
  for (const t of order) {
    const [{ n }] = await db.$queryRawUnsafe(`SELECT count(*)::int AS n FROM "${schema}"."${t}"`);
    if (n > 0) throw new Error(`La table ${t} n'est pas vide : restauration annulée (base cible non vide)`);
  }
  await db.$transaction(async (tx) => {
    for (const t of order) {
      if (!tables[t].length) continue;
      // Un seul INSERT par table : une auto-référence dans la même table est vérifiée en fin d'instruction.
      await tx.$executeRawUnsafe(
        `INSERT INTO "${schema}"."${t}" SELECT * FROM json_populate_recordset(null::"${schema}"."${t}", $1::json)`,
        JSON.stringify(tables[t]),
      );
    }
  }, { timeout: 120_000 });
  console.log(`Restauration OK : ${order.map((t) => `${t}=${tables[t].length}`).join(" ")}`);
} finally {
  await db.$disconnect();
}
