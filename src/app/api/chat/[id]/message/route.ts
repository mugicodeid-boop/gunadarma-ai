import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { getUserFromRequest } from "@/lib/auth";
import { searchChunks, generateAnswer } from "@/lib/rag";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getUserFromRequest();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: sessionId } = await params;
  const { message } = await req.json();

  if (!message?.trim()) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const supabase = createServiceClient();

  // Verify session belongs to user
  const { data: session } = await supabase
    .from("chat_sessions")
    .select("id")
    .eq("id", sessionId)
    .eq("user_id", user.id)
    .single();

  if (!session) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const startTime = Date.now();

  // Save user message
  await supabase.from("chat_messages").insert({
    session_id: sessionId,
    role: "user",
    content: message,
  });

  // RAG pipeline
  const chunks = await searchChunks(message, 5);

  const contextChunks = chunks.map((c: { content: string; title?: string }) => ({
    content: c.content,
    title: c.title,
  }));

  const { answer, sources } = await generateAnswer(message, contextChunks);

  const responseTime = Date.now() - startTime;

  // Save assistant message
  const { data: assistantMsg } = await supabase
    .from("chat_messages")
    .insert({
      session_id: sessionId,
      role: "assistant",
      content: answer,
      sources: sources,
    })
    .select()
    .single();

  // Update session title if first message
  const { count } = await supabase
    .from("chat_messages")
    .select("*", { count: "exact", head: true })
    .eq("session_id", sessionId);

  if (count && count <= 2) {
    const title =
      message.length > 50 ? message.substring(0, 50) + "..." : message;
    await supabase
      .from("chat_sessions")
      .update({ title })
      .eq("id", sessionId);
  }

  // Log analytics
  await supabase.from("analytics").insert({
    user_id: user.id,
    query: message,
    response_time_ms: responseTime,
  });

  return NextResponse.json({
    message: assistantMsg
      ? { ...assistantMsg, sources }
      : { id: Date.now().toString(), role: "assistant", content: answer, sources },
  });
}
