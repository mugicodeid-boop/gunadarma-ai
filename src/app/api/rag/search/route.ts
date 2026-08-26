import { NextRequest, NextResponse } from "next/server";
import { searchChunks } from "@/lib/rag";

export async function POST(req: NextRequest) {
  try {
    const { query, limit, category } = await req.json();

    if (!query?.trim()) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }

    const results = await searchChunks(query, limit || 5, category);

    return NextResponse.json({ results });
  } catch (error) {
    console.error("RAG search error:", error);
    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}
