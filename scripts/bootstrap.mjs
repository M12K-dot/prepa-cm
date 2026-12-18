// Lancé avant `npm run dev` (hook predev) : rend `npm install && npm run dev` suffisant sur une machine neuve.
// 1. crée .env depuis .env.example avec des secrets locaux aléatoires (jamais écrasé s'il existe) ;
// 2. démarre le Postgres local (`prisma dev`) si la base visée est locale et éteinte ;
// 3. applique les migrations ; 4. charge les données de démo si la base est vide.
// Désactivable : SKIP_BOOTSTRAP=1. Ne fait rien sur Vercel ou en CI.
import { randomBytes } from "node:crypto";
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { connect } from "node:net";
import { spawnSync } from "node:child_process";

if (process.env.SKIP_BOOTSTRAP === "1" || process.env.VERCEL || process.env.CI) process.exit(0);

const say = (msg) => process.stdout.write(`[bootstrap] ${msg}\n`);
// Commandes fixes, sans entrée utilisateur : une seule chaîne passée au shell (npx est un .cmd sous Windows).
const run = (command) => {
  const r = spawnSync(command, { stdio: "inherit", shell: true });
  if (r.status !== 0) throw new Error(`${command} a échoué (code ${r.status})`);
};

// 1. .env
if (!existsSync(".env")) {
  copyFileSync(".env.example", ".env");
  const secrets = {
    AUTH_SECRET: randomBytes(32).toString("base64"),
    ENCRYPTION_KEY: randomBytes(32).toString("base64"),
    CRON_SECRET: randomBytes(32).toString("hex"),
  };
  let env = readFileSync(".env", "utf8");
  for (const [k, v] of Object.entries(secrets)) env = env.replace(new RegExp(`^${k}=""$`, "m"), `${k}="${v}"`);
  writeFileSync(".env", env);
  say(".env créé avec des secrets locaux aléatoires.");
}
for (const line of readFileSync(".env", "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)="?(.*?)"?$/);
  if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2];
}

// 2. Postgres local
const url = new URL(process.env.DIRECT_URL || process.env.DATABASE_URL || "postgresql://localhost:51214/x");
const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
const port = Number(url.port || 5432);
const isOpen = () =>
  new Promise((resolve) => {
    const s = connect({ host: url.hostname.replace(/^\[|\]$/g, ""), port }, () => { s.end(); resolve(true); });
    s.on("error", () => resolve(false));
    s.setTimeout(1500, () => { s.destroy(); resolve(false); });
  });

if (local && !(await isOpen())) {
  say(`Postgres local éteint (port ${port}) : démarrage avec prisma dev…`);
  run("npx prisma dev --detach");
  for (let i = 0; i < 30 && !(await isOpen()); i++) await new Promise((r) => setTimeout(r, 1000));
  if (!(await isOpen())) throw new Error(`Postgres ne répond pas sur le port ${port}. Lancez « npm run db:dev » et reportez l'URL affichée dans .env.`);
}

// 3. migrations (sans effet si à jour)
run("npx prisma migrate deploy");

// 4. données de démo si la base est vide
const { PrismaClient } = await import("@prisma/client");
const db = new PrismaClient();
try {
  if ((await db.plan.count()) === 0) {
    say("Base vide : chargement des données de démo…");
    run("node --env-file=.env prisma/seed/index.mts");
  }
} finally {
  await db.$disconnect();
}
say("prêt.");
