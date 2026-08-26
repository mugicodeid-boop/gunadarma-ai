"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

interface Row {
  id: string;
  query: string;
  category?: string;
  response_time_ms: number;
  created_at: string;
}

export default function AnalitikPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [cats, setCats] = useState<Record<string, number>>({});
  const [avgMs, setAvgMs] = useState(0);
  const [total, setTotal] = useState(0);

  const load = () =>
    fetch("/api/admin/analytics")
      .then((r) => r.json())
      .then((d) => {
        setRows(d.recentAnalytics || []);
        setCats(d.categoryBreakdown || {});
        setAvgMs(d.stats?.avgResponseTime || 0);
        setTotal(d.stats?.totalQueries || 0);
      })
      .catch(() => {});

  useEffect(() => {
    load();
  }, []);

  const catList = Object.entries(cats).sort(([, a], [, b]) => b - a);
  const maxCat = Math.max(1, ...catList.map(([, v]) => v));

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm text-[#5A4D6B] max-w-2xl">
          Rekaman pertanyaan mahasiswa beserta kategori dan waktu respons sistem.
          Total {total} pertanyaan tercatat, rata-rata respons {avgMs} ms.
        </p>
        <button
          onClick={load}
          className="flex items-center gap-2 text-sm text-[#5A4D6B] hover:text-[#7B2D8E] transition-colors flex-shrink-0"
        >
          <RefreshCw className="w-4 h-4" />
          Segarkan
        </button>
      </div>

      <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-[#E4D9F5]">
        <h2 className="font-semibold text-[#1A1025]">Pertanyaan per Kategori</h2>
        <p className="text-xs text-[#8A7E9A] mt-0.5 mb-4">
          Diambil dari maksimal 500 pertanyaan terakhir.
        </p>
        {catList.length === 0 ? (
          <p className="text-sm text-[#8A7E9A] py-6 text-center">Belum ada data.</p>
        ) : (
          <div className="space-y-2.5">
            {catList.map(([cat, count]) => (
              <div key={cat} className="flex items-center gap-3">
                <span className="text-xs text-[#5A4D6B] w-36 flex-shrink-0 truncate">{cat}</span>
                <div className="flex-1 h-2 bg-[#F8F5FB] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#7B2D8E] rounded-full"
                    style={{ width: `${(count / maxCat) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-[#1A1025] tabular-nums w-8 text-right">
                  {count}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-[#E4D9F5] overflow-hidden">
        <div className="p-4 border-b border-[#E4D9F5]">
          <h2 className="font-semibold text-[#1A1025]">Pertanyaan Terbaru</h2>
        </div>
        <div className="divide-y divide-[#E4D9F5]">
          {rows.map((a) => (
            <div
              key={a.id}
              className="p-4 flex items-center justify-between gap-4 hover:bg-[#F8F5FB] transition-colors"
            >
              <p className="text-sm text-[#1A1025] truncate flex-1">{a.query}</p>
              <div className="flex items-center gap-3 flex-shrink-0">
                {a.category && (
                  <span className="text-xs bg-[#F8F5FB] px-2 py-0.5 rounded-full text-[#7B2D8E]">
                    {a.category}
                  </span>
                )}
                <span className="text-xs text-[#8A7E9A] tabular-nums">
                  {a.response_time_ms} ms
                </span>
                <span className="text-xs text-[#8A7E9A]">
                  {new Date(a.created_at).toLocaleDateString("id-ID")}
                </span>
              </div>
            </div>
          ))}
          {rows.length === 0 && (
            <p className="p-8 text-center text-sm text-[#8A7E9A]">
              Belum ada pertanyaan tercatat.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
