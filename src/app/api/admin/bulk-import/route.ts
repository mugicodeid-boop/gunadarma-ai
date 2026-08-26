import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { getUserFromRequest } from "@/lib/auth";
import { chunkText, getEmbedding } from "@/lib/rag";

// POST /api/admin/bulk-import — import chunks from JSON data
export async function POST(req: NextRequest) {
  const user = await getUserFromRequest();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const { chunks } = await req.json();
  if (!Array.isArray(chunks) || chunks.length === 0) {
    return NextResponse.json({ error: "chunks array required" }, { status: 400 });
  }

  const supabase = createServiceClient();
  let imported = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (const chunk of chunks) {
    const { title, content, category, source } = chunk;
    if (!title?.trim() || !content?.trim()) {
      skipped++;
      continue;
    }

    // Check if document with same title already exists
    const { data: existing } = await supabase
      .from("documents")
      .select("id")
      .eq("title", title)
      .single();

    let docId: string;
    if (existing) {
      docId = existing.id;
    } else {
      const { data: doc, error: docErr } = await supabase
        .from("documents")
        .insert({ title, content, category: category || "Lainnya" })
        .select("id")
        .single();

      if (docErr) {
        errors.push(`Doc "${title}": ${docErr.message}`);
        skipped++;
        continue;
      }
      docId = doc.id;
    }

    // Chunk the content and create embeddings
    const textChunks = chunkText(content);
    const chunkRows = await Promise.all(
      textChunks.map(async (text, i) => {
        const embedding = await getEmbedding(text);
        return {
          document_id: docId,
          content: text,
          embedding: JSON.stringify(embedding),
          chunk_index: i,
        };
      })
    );

    const { error: chunkErr } = await supabase.from("chunks").insert(chunkRows);
    if (chunkErr) {
      errors.push(`Chunks for "${title}": ${chunkErr.message}`);
    } else {
      imported++;
    }
  }

  return NextResponse.json({ imported, skipped, errors, total: chunks.length });
}
