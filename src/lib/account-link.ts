import type { AdapterAccount } from "next-auth/adapters";
import { db } from "@/lib/db";

// Un compte Google ne se rattache qu'au compte Prépa CM qui a le même e-mail, vérifié par Google.
// Sans ce verrou, Auth.js rattache un compte Google à la session déjà ouverte : une session volée ou oubliée
// (téléphone prêté, cybercafé) permettrait d'ajouter son propre Google au compte d'un autre et d'y revenir à volonté.

export class AccountLinkRefused extends Error {
  constructor() {
    super("account_link_refused");
  }
}

// Le jeton d'identité vient directement de Google (échange de code serveur à serveur, déjà vérifié par Auth.js).
export function verifiedEmailFromIdToken(idToken: string | undefined): string | null {
  const payload = idToken?.split(".")[1];
  if (!payload) return null;
  try {
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { email?: unknown; email_verified?: unknown };
    if (typeof claims.email !== "string" || claims.email_verified !== true) return null;
    return claims.email.trim().toLowerCase();
  } catch {
    return null;
  }
}

export async function assertLinkAllowed(account: AdapterAccount): Promise<void> {
  if (account.type !== "oidc" && account.type !== "oauth") return;
  const email = verifiedEmailFromIdToken(account.id_token);
  const user = await db.user.findUnique({ where: { id: account.userId }, select: { email: true } });
  if (!email || !user || user.email.trim().toLowerCase() !== email) throw new AccountLinkRefused();
}
