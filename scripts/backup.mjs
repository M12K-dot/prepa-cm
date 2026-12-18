// Sauvegarde logique de la base (sans pg_dump) : chaque table du schéma en JSON, fichier .json.gz horodaté.
// Usage : npm run db:backup (lit ~/.prepa-cm/backup.env si BACKUP_DATABASE_URL n'est pas déjà défini)
//   BACKUP_DATABASE_URL : URL Postgres (celle de DIRECT_URL en production) — secret, jamais dans le dépôt
//   BACKUP_DIR          : dossier de destination (défaut : ~/.prepa-cm/backups) ; les 8 plus récentes sont gardées.
// Restauration : scripts/restore.mjs.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { PrismaClient } from "@prisma/client";

const KEEP = 8;
const envFile = join(homedir(), ".prepa-cm", "backup.env");
if (!process.env.BACKUP_DATABASE_URL && existsSync(envFile)) process.loadEnvFile(envFile);
const url = process.env.BACKUP_DATABASE_URL;
if (!url) throw new Error("BACKUP_DATABASE_URL manquant");
const schema = new URL(url).searchParams.get("schema") ?? "public";
const dir = process.env.BACKUP_DIR ?? join(homedir(), ".prepa-cm", "backups");

const db = new PrismaClient({ datasourceUrl: url });
try {
  const tables = await db.$queryRaw`SELECT tablename FROM pg_tables WHERE schemaname = ${schema} ORDER BY tablename`;
  const data = {};
  for (const { tablename } of tables) {
    const [{ rows }] = await db.$queryRawUnsafe(`SELECT coalesce(json_agg(t), '[]'::json) AS rows FROM "${schema}"."${tablename}" t`);
    data[tablename] = rows;
  }
  mkdirSync(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const file = join(dir, `prepa-${stamp}.json.gz`);
  writeFileSync(file, gzipSync(JSON.stringify({ createdAt: new Date().toISOString(), schema, tables: data })));
  const old = readdirSync(dir).filter((f) => /^prepa-.*\.json\.gz$/.test(f)).sort().slice(0, -KEEP);
  for (const f of old) rmSync(join(dir, f));
  const counts = Object.entries(data).map(([t, r]) => `${t}=${r.length}`).join(" ");
  console.log(`Sauvegarde OK : ${file}\n${counts}`);
} finally {
  await db.$disconnect();
}
