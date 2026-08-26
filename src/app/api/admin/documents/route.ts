import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { chunkText, getEmbedding } from "@/lib/rag";

export async function GET() {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ documents: data });
}

export async function POST(req: NextRequest) {
  const supabase = createServiceClient();
  const { title, content, category } = await req.json();

  if (!title?.trim() || !content?.trim()) {
    return NextResponse.json(
      { error: "Title and content are required" },
      { status: 400 }
    );
  }

  // Insert document
  const { data: doc, error: docError } = await supabase
    .from("documents")
    .insert({ title, content, category: category || "Lainnya" })
    .select()
    .single();

  if (docError) {
    return NextResponse.json({ error: docError.message }, { status: 500 });
  }

  // Chunk and store
  const chunks = chunkText(content);
  const chunkRows = await Promise.all(
    chunks.map(async (chunk, i) => {
      const embedding = await getEmbedding(chunk);
      return {
        document_id: doc.id,
        content: chunk,
        embedding: JSON.stringify(embedding),
        chunk_index: i,
      };
    })
  );

  const { error: chunkError } = await supabase.from("chunks").insert(chunkRows);
  if (chunkError) {
    console.error("Chunk insert error:", chunkError);
  }

  return NextResponse.json({ document: doc, chunks_created: chunks.length });
}
