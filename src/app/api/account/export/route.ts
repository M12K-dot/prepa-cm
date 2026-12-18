import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { rateLimit } from "@/lib/rate-limit";
import { exportUserData } from "@/server/account";

// Droit à la portabilité : export JSON des données du compte connecté.
export async function GET() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await rateLimit(`account:export:${userId}`, 5, 3600)).ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  try {
    const data = await exportUserData(userId);
    return new NextResponse(JSON.stringify(data, null, 2), {
      headers: { "Content-Type": "application/json; charset=utf-8", "Content-Disposition": 'attachment; filename="prepa-cm-mes-donnees.json"', "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
}
