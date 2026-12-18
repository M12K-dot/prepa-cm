import NextAuth, { CredentialsSignin } from "next-auth";
import type { Provider } from "next-auth/providers";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import type { Adapter } from "next-auth/adapters";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { z } from "zod";
import type { Role } from "@prisma/client";
import { assertLinkAllowed } from "@/lib/account-link";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { recordSecurityEvent } from "@/server/security";

class RateLimited extends CredentialsSignin {
  code = "rate_limited";
}

class Suspended extends CredentialsSignin {
  code = "suspended";
}

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(8).max(200),
});

const providers: Provider[] = [
  Credentials({
    credentials: { email: {}, password: {} },
    async authorize(raw, request) {
      const parsed = loginSchema.safeParse(raw);
      if (!parsed.success) return null;
      const { email, password } = parsed.data;
      const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
      // 5 essais / 15 min par e-mail, 20 / 15 min par IP
      const [byEmail, byIp] = await Promise.all([rateLimit(`login:email:${email}`, 5, 900), rateLimit(`login:ip:${ip}`, 20, 900)]);
      if (!byEmail.ok || !byIp.ok) {
        await recordSecurityEvent("LOGIN_RATE_LIMITED", request.headers, { email });
        throw new RateLimited();
      }
      const user = await db.user.findUnique({ where: { email } });
      if (!user?.passwordHash || user.deletedAt || !(await bcrypt.compare(password, user.passwordHash))) {
        await recordSecurityEvent("LOGIN_FAILED", request.headers, { email, userId: user?.id });
        return null;
      }
      if (user.suspendedAt) {
        await recordSecurityEvent("SUSPENDED_LOGIN", request.headers, { email, userId: user.id });
        throw new Suspended();
      }
      return { id: user.id, email: user.email, name: user.name, role: user.role };
    },
  }),
];

// Google n'est actif que si les identifiants sont fournis.
if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) providers.push(Google({ allowDangerousEmailAccountLinking: true, authorization: { params: { prompt: "select_account" } } }));

export const googleEnabled = providers.length > 1;

// Tout rattachement d'un compte Google passe par le verrou « même e-mail vérifié » (voir lib/account-link.ts).
const baseAdapter = PrismaAdapter(db);
const adapter: Adapter = {
  ...baseAdapter,
  async linkAccount(account) {
    await assertLinkAllowed(account);
    await baseAdapter.linkAccount!(account);
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter,
  session: { strategy: "jwt" }, // requis par le fournisseur Credentials
  pages: { signIn: "/login" },
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        token.uid = user.id;
        token.role = (user as { role?: Role }).role ?? "STUDENT";
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.uid as string;
      session.user.role = token.role as Role;
      return session;
    },
  },
  // Compte Google : consentAt reste vide à la création ; requireUser renvoie vers /consent jusqu'à l'accord explicite.
});
