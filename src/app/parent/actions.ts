"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";
import { rateLimit, RateLimitError } from "@/lib/rate-limit";
import { InvalidParentCode, linkChild } from "@/server/parent";
import { requireRole } from "@/server/session";

export type LinkState = { error?: "invalid" | "rateLimited" } | undefined;

export async function linkChildAction(_prev: LinkState, form: FormData): Promise<LinkState> {
  const { userId } = await requireRole("PARENT");
  const code = z.string().trim().min(4).max(20).safeParse(form.get("code"));
  if (!code.success) return { error: "invalid" };
  // En plus de la limite par compte : plusieurs comptes parents depuis une même IP ne multiplient pas les essais.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!(await rateLimit(`parent:link:ip:${ip}`, 30, 3600)).ok) return { error: "rateLimited" };
  let childId: string;
  try {
    childId = (await linkChild(userId, code.data)).childId;
  } catch (e) {
    if (e instanceof RateLimitError) return { error: "rateLimited" };
    if (e instanceof InvalidParentCode) return { error: "invalid" };
    throw e;
  }
  redirect(`/parent/${childId}`);
}
