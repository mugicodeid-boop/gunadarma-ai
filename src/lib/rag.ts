import { createServiceClient } from "./supabase";

export function chunkText(
  text: string,
  chunkSize = 500,
  overlap = 50
): string[] {
  const words = text.split(/\s+/);
  const chunks: string[] = [];
  let i = 0;
  while (i < words.length) {
    const chunk = words.slice(i, i + chunkSize).join(" ");
    if (chunk.trim()) chunks.push(chunk);
    i += chunkSize - overlap;
  }
  return chunks;
}

export async function getEmbedding(text: string): Promise<number[]> {
  // Placeholder: generate a deterministic pseudo-embedding from text hash
  const dim = 1536;
  const vector = new Array(dim);
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text.charCodeAt(i);
    hash = ((hash << 5) - hash + char) | 0;
  }
  for (let i = 0; i < dim; i++) {
    hash = ((hash << 5) - hash + i) | 0;
    vector[i] = Math.sin(hash) * 0.1;
  }
  // Normalize
  const norm = Math.sqrt(vector.reduce((s, v) => s + v * v, 0));
  return vector.map((v) => v / (norm || 1));
}

export async function searchChunks(
  query: string,
  limit = 5,
  category?: string
) {
  const supabase = createServiceClient();

  // Try text-based search (ILIKE) as primary since we don't have real embeddings yet
  const keywords = query
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  if (keywords.length > 0) {
    const orFilters = keywords
      .map((kw) => `content.ilike.%${kw}%`)
      .join(",");
    const { data: textResults } = await supabase
      .from("chunks")
      .select("id, content, document_id, documents(title)")
      .or(orFilters)
      .limit(limit);

    if (textResults && textResults.length > 0) {
      return textResults.map((r: Record<string, unknown>) => ({
        content: r.content as string,
        title: (r.documents as Record<string, unknown>)?.title as string || "Dokumen",
        similarity: 0.9,
      }));
    }
  }

  // Fallback: return most recent chunks if no keyword match
  const { data: recentChunks } = await supabase
    .from("chunks")
    .select("id, content, document_id, documents(title)")
    .order("created_at", { ascending: false })
    .limit(limit);

  return (recentChunks || []).map((r: Record<string, unknown>) => ({
    content: r.content as string,
    title: (r.documents as Record<string, unknown>)?.title as string || "Dokumen",
    similarity: 0.5,
  }));
}

export async function generateAnswer(
  question: string,
  contextChunks: { content: string; title?: string }[]
): Promise<{ answer: string; sources: { title: string; content: string }[] }> {
  const context = contextChunks
    .map((c, i) => `[${i + 1}] ${c.title ? `(${c.title}) ` : ""}${c.content}`)
    .join("\n\n");

  const systemPrompt = `Kamu adalah asisten akademik AI untuk mahasiswa Universitas Gunadarma. Jawab pertanyaan berdasarkan konteks yang diberikan. Jika informasi tidak ada dalam konteks, katakan bahwa kamu tidak memiliki informasi tersebut. Selalu jawab dalam Bahasa Indonesia yang baik dan benar. Sertakan referensi sumber jika tersedia.`;

  const userPrompt = `Konteks:\n${context}\n\nPertanyaan: ${question}`;

  const sources = contextChunks.map((c) => ({
    title: c.title || "Dokumen",
    content: c.content.substring(0, 200),
  }));

  // ponytail: model list statis, dicoba berurutan sampai ada yang jawab.
  // Upgrade path: baca /v1/models tiap request kalau daftarnya sering berubah.
  const models = (
    process.env.LLM_MODELS ||
    "gorot/claude-opus-4-8,jdw/claude-opus-4-8,tabi/claude-opus-4-8,agnt/claude-opus-4-8"
  )
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);

  const baseUrl = process.env.LLM_BASE_URL || "https://9router.0xmugi.my.id/v1";
  const apiKey = process.env.LLM_API_KEY || "sk-ae23ff2e426cc20e-k59dwo-0fb0135d";

  for (const model of models) {
    try {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.3,
          max_tokens: 1024,
          stream: false,
        }),
      });

      const rawText = await response.text();
      if (!response.ok) {
        console.error(`LLM ${model} gagal (${response.status}):`, rawText.slice(0, 200));
        continue;
      }

      let answer = "";
      try {
        answer = JSON.parse(rawText).choices?.[0]?.message?.content || "";
      } catch {
        // Fallback: SSE (data: {...}\n\ndata: [DONE])
        for (const line of rawText.split("\n")) {
          if (!line.startsWith("data: ") || line.includes("[DONE]")) continue;
          try {
            const chunk = JSON.parse(line.slice(6));
            const content =
              chunk.choices?.[0]?.message?.content ||
              chunk.choices?.[0]?.delta?.content;
            if (content) answer += content;
          } catch {
            // skip malformed SSE lines
          }
        }
      }

      if (answer.trim()) return { answer: answer.trim(), sources };
      console.error(`LLM ${model} balas kosong`);
    } catch (error) {
      console.error(`LLM ${model} error:`, error);
    }
  }

  return {
    answer:
      "Maaf, layanan AI sedang tidak tersedia. Silakan coba beberapa saat lagi.",
    sources: [],
  };
}
