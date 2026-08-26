"use client";

import { useState, useEffect } from "react";
import { Search, BookOpen, FileText, Calendar } from "lucide-react";

interface Document {
  id: string;
  title: string;
  content: string;
  category: string;
  created_at: string;
}

const categories = [
  "Semua",
  "Pedoman Akademik",
  "KRS & KHS",
  "Skripsi",
  "FAQ",
  "Peraturan",
  "Lainnya",
];

export default function KBPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "Semua") params.set("category", category);
    if (search) params.set("search", search);

    fetch(`/api/kb?${params}`)
      .then((r) => r.json())
      .then((data) => setDocuments(data.documents || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, search]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Knowledge Base</h1>

      {/* Search and filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="Cari dokumen..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-white text-sm"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-3 rounded-xl border border-border bg-white text-sm"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Documents list */}
      {loading ? (
        <div className="text-center py-12 text-text-muted">Memuat...</div>
      ) : documents.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
          <BookOpen className="w-12 h-12 mx-auto mb-4 text-text-muted opacity-30" />
          <h3 className="font-semibold mb-2">Tidak ada dokumen</h3>
          <p className="text-sm text-text-secondary">
            {search || category !== "Semua"
              ? "Coba ubah filter pencarian."
              : "Knowledge base belum memiliki dokumen."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {documents.map((doc) => (
            <div key={doc.id} className="bg-white rounded-xl shadow-sm">
              <button
                className="w-full p-4 flex items-start gap-4 text-left"
                onClick={() =>
                  setExpanded(expanded === doc.id ? null : doc.id)
                }
              >
                <div className="w-10 h-10 bg-surface rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm">{doc.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs bg-surface text-primary px-2 py-0.5 rounded-full">
                      {doc.category}
                    </span>
                    <span className="text-xs text-text-muted flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(doc.created_at).toLocaleDateString("id-ID")}
                    </span>
                  </div>
                </div>
              </button>
              {expanded === doc.id && (
                <div className="px-4 pb-4 pt-0">
                  <div className="bg-surface rounded-xl p-4 text-sm text-text-secondary whitespace-pre-wrap max-h-64 overflow-y-auto">
                    {doc.content}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
