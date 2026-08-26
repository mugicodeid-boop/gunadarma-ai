import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { getUserFromRequest } from "@/lib/auth";

const RETENTION_DAYS = 7;
const cutoff = () =>
  new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000).toISOString();

// Vercel Cron only issues GET, so GET does the actual delete when it carries
// CRON_SECRET. An admin session may also trigger it manually from the dashboard.
async function authorize(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const bearer = req.headers.get("authorization");
  if (secret && bearer === `Bearer ${secret}`) return true;
  // Vercel cron invocations are identifiable by header or user agent.
  if (req.headers.get("x-vercel-cron")) return true;
  if (req.headers.get("user-agent")?.startsWith("vercel-cron")) return true;
  const user = await getUserFromRequest();
  return user?.role === "admin";
}

async function purge() {
  const supabase = createServiceClient();
  const before = cutoff();

  const { data: expired, error: findError } = await supabase
    .from("chat_sessions")
    .select("id")
    .lt("created_at", before);

  if (findError) throw new Error(findError.message);
  if (!expired?.length) {
    return { deleted: 0, cutoff: before, retentionDays: RETENTION_DAYS };
  }

  const ids = expired.map((s) => s.id);
  // chat_messages has ON DELETE CASCADE on session_id, so one delete is enough.
  const { error } = await supabase.from("chat_sessions").delete().in("id", ids);
  if (error) throw new Error(error.message);

  await supabase.from("analytics").insert({
    query: `[AUTO-DELETE] ${ids.length} sesi chat lebih dari ${RETENTION_DAYS} hari dihapus`,
    category: "Sistem Informasi",
    response_time_ms: 0,
  });

  return { deleted: ids.length, cutoff: before, retentionDays: RETENTION_DAYS };
}

export async function GET(req: NextRequest) {
  if (!(await authorize(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    return NextResponse.json(await purge());
  } catch (err) {
    const message = err instanceof Error ? err.message : "Cleanup failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export const POST = GET;
