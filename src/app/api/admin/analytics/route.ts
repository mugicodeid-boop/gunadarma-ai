import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { getUserFromRequest } from "@/lib/auth";

const DAY_MS = 24 * 60 * 60 * 1000;
const RETENTION_DAYS = 7;

function isoDaysAgo(n: number) {
  return new Date(Date.now() - n * DAY_MS).toISOString();
}

export async function GET() {
  const user = await getUserFromRequest();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const supabase = createServiceClient();
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const count = { count: "exact" as const, head: true };

  const [
    docsRes,
    usersRes,
    adminsRes,
    sessionsRes,
    messagesRes,
    chunksRes,
    queriesRes,
    todayRes,
    expiringRes,
    recentRes,
    seriesRes,
    catRes,
    docCatRes,
  ] = await Promise.all([
    supabase.from("documents").select("id", count),
    supabase.from("users").select("id", count),
    supabase.from("users").select("id", count).eq("role", "admin"),
    supabase.from("chat_sessions").select("id", count),
    supabase.from("chat_messages").select("id", count),
    supabase.from("chunks").select("id", count),
    supabase.from("analytics").select("id", count),
    supabase
      .from("analytics")
      .select("id", count)
      .gte("created_at", startOfToday.toISOString()),
    supabase
      .from("chat_sessions")
      .select("id", count)
      .lt("created_at", isoDaysAgo(RETENTION_DAYS)),
    // Recent queries feed (auto-sync log entries excluded, they are not questions)
    supabase
      .from("analytics")
      .select("id, query, category, response_time_ms, created_at")
      .not("query", "like", "[AUTO-SYNC]%")
      .order("created_at", { ascending: false })
      .limit(20),
    // 14-day activity + response time series
    supabase
      .from("analytics")
      .select("created_at, response_time_ms")
      .gte("created_at", isoDaysAgo(13))
      .order("created_at", { ascending: true }),
    // Category distribution over the last 500 queries
    supabase
      .from("analytics")
      .select("category")
      .order("created_at", { ascending: false })
      .limit(500),
    supabase.from("documents").select("category"),
  ]);

  // Build 14 buckets keyed by YYYY-MM-DD so empty days still render.
  const buckets: { date: string; queries: number; totalMs: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    buckets.push({
      date: new Date(Date.now() - i * DAY_MS).toISOString().slice(0, 10),
      queries: 0,
      totalMs: 0,
    });
  }
  const byDate = new Map(buckets.map((b) => [b.date, b]));
  let recentMsTotal = 0;
  let recentMsCount = 0;
  for (const row of seriesRes.data || []) {
    const b = byDate.get(String(row.created_at).slice(0, 10));
    if (!b) continue;
    b.queries++;
    b.totalMs += row.response_time_ms || 0;
    recentMsTotal += row.response_time_ms || 0;
    recentMsCount++;
  }

  const categoryBreakdown: Record<string, number> = {};
  for (const row of catRes.data || []) {
    const key = row.category || "Lainnya";
    categoryBreakdown[key] = (categoryBreakdown[key] || 0) + 1;
  }

  const documentsByCategory: Record<string, number> = {};
  for (const row of docCatRes.data || []) {
    const key = row.category || "Lainnya";
    documentsByCategory[key] = (documentsByCategory[key] || 0) + 1;
  }

  const documents = docsRes.count || 0;
  const chunks = chunksRes.count || 0;

  return NextResponse.json({
    stats: {
      documents,
      users: usersRes.count || 0,
      admins: adminsRes.count || 0,
      sessions: sessionsRes.count || 0,
      messages: messagesRes.count || 0,
      chunks,
      avgChunksPerDoc: documents ? Math.round((chunks / documents) * 10) / 10 : 0,
      totalQueries: queriesRes.count || 0,
      todayQueries: todayRes.count || 0,
      expiringSessions: expiringRes.count || 0,
      retentionDays: RETENTION_DAYS,
      avgResponseTime: recentMsCount
        ? Math.round(recentMsTotal / recentMsCount)
        : 0,
    },
    series: buckets.map((b) => ({
      date: b.date,
      queries: b.queries,
      avgMs: b.queries ? Math.round(b.totalMs / b.queries) : 0,
    })),
    categoryBreakdown,
    documentsByCategory,
    recentAnalytics: recentRes.data || [],
  });
}
