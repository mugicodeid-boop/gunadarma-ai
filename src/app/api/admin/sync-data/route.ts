import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { chunkText, getEmbedding } from "@/lib/rag";

// POST /api/admin/sync-data — receive chunks from VPS auto-sync scraper
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { chunks, source, timestamp } = body;

    if (!chunks || !Array.isArray(chunks) || chunks.length === 0) {
      return NextResponse.json({ error: "No chunks provided" }, { status: 400 });
    }

    const supabase = createServiceClient();
    let imported = 0;
    let updated = 0;
    let skipped = 0;
    const errors: string[] = [];

    for (const chunk of chunks) {
      const { title, content, category } = chunk;
      if (!title?.trim() || !content?.trim()) {
        skipped++;
        continue;
      }

      try {
        // Check if document with same title exists
        const { data: existing } = await supabase
          .from("documents")
          .select("id")
          .eq("title", title)
          .single();

        let docId: string;

        if (existing) {
          // Update existing document content
          docId = existing.id;
          await supabase
            .from("documents")
            .update({
              content,
              category: category || "Kemahasiswaan",
              updated_at: new Date().toISOString(),
            })
            .eq("id", docId);

          // Delete old chunks for this document
          await supabase.from("chunks").delete().eq("document_id", docId);
          updated++;
        } else {
          // Create new document
          const { data: doc, error: docErr } = await supabase
            .from("documents")
            .insert({
              title,
              content,
              category: category || "Kemahasiswaan",
            })
            .select("id")
            .single();

          if (docErr) {
            errors.push(`Doc "${title}": ${docErr.message}`);
            skipped++;
            continue;
          }
          docId = doc.id;
          imported++;
        }

        // Chunk and embed
        const textChunks = chunkText(content);
        const chunkRows = await Promise.all(
          textChunks.map(async (text: string, i: number) => {
            const embedding = await getEmbedding(text);
            return {
              document_id: docId,
              content: text,
              embedding: JSON.stringify(embedding),
              chunk_index: i,
            };
          })
        );

        if (chunkRows.length > 0) {
          const { error: chunkErr } = await supabase.from("chunks").insert(chunkRows);
          if (chunkErr) {
            errors.push(`Chunks for "${title}": ${chunkErr.message}`);
          }
        }
      } catch (err: unknown) {
        errors.push(
          `Chunk "${title}": ${err instanceof Error ? err.message : "Unknown error"}`
        );
      }
    }

    // Log sync to analytics
    try {
      await supabase.from("analytics").insert({
        user_id: "00000000-0000-0000-0000-000000000000",
        query: `[AUTO-SYNC] ${source || "unknown"}: ${imported} new, ${updated} updated, ${skipped} skipped`,
        category: "Sistem Informasi",
        response_time_ms: 0,
      });
    } catch {
      // Non-critical, ignore
    }

    return NextResponse.json({
      success: true,
      imported,
      updated,
      skipped,
      errors,
      timestamp: timestamp || new Date().toISOString(),
    });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Internal error" },
      { status: 500 }
    );
  }
}
