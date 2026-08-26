import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { getUserFromRequest } from "@/lib/auth";
import { chunkText, getEmbedding } from "@/lib/rag";
import fs from "fs";
import path from "path";

// POST /api/admin/bulk-import-data — import all chunks from data/chunks/ directory
export async function POST() {
  const user = await getUserFromRequest();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const chunksDir = path.join(process.cwd(), "data", "chunks");
  if (!fs.existsSync(chunksDir)) {
    return NextResponse.json({ error: "data/chunks/ directory not found" }, { status: 404 });
  }

  const files = fs.readdirSync(chunksDir).filter((f) => f.endsWith(".json"));
  if (files.length === 0) {
    return NextResponse.json({ error: "No JSON files found" }, { status: 404 });
  }

  const supabase = createServiceClient();
  let imported = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(chunksDir, file), "utf-8");
      const chunks = JSON.parse(raw);

      for (const chunk of chunks) {
        const { title, content, category } = chunk;
        if (!title?.trim() || !content?.trim()) {
          skipped++;
          continue;
        }

        // Check if document already exists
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

        const { error: chunkErr } = await supabase.from("chunks").insert(chunkRows);
        if (chunkErr) {
          errors.push(`Chunks for "${title}": ${chunkErr.message}`);
        } else {
          imported++;
        }
      }
    } catch (err: unknown) {
      errors.push(`File ${file}: ${err instanceof Error ? err.message : "Parse error"}`);
    }
  }

  return NextResponse.json({ imported, skipped, errors, files: files.length });
}
