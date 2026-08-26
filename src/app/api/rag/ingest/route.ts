import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { chunkText, getEmbedding } from "@/lib/rag";

export async function POST(req: NextRequest) {
  try {
    const { document_id, content } = await req.json();

    if (!document_id || !content?.trim()) {
      return NextResponse.json(
        { error: "document_id and content are required" },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();
    const chunks = chunkText(content);

    const chunkRows = await Promise.all(
      chunks.map(async (chunk, i) => {
        const embedding = await getEmbedding(chunk);
        return {
          document_id,
          content: chunk,
          embedding: JSON.stringify(embedding),
          chunk_index: i,
        };
      })
    );

    const { data, error } = await supabase
      .from("chunks")
      .insert(chunkRows)
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ chunks: data, count: chunks.length });
  } catch (error) {
    console.error("RAG ingest error:", error);
    return NextResponse.json(
      { error: "Ingest failed" },
      { status: 500 }
    );
  }
}
