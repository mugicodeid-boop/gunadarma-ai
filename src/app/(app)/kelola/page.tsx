"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Users,
  Layers,
  MessageSquare,
  Search,
  Timer,
  Trash2,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

interface Stats {
  documents: number;
  users: number;
  admins: number;
  sessions: number;
  messages: number;
  chunks: number;
  avgChunksPerDoc: number;
  totalQueries: number;
  todayQueries: number;
  expiringSessions: number;
  retentionDays: number;
  avgResponseTime: number;
}
interface Point {
  date: string;
  queries: number;
  avgMs: number;
}

export default function OverviewPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [series, setSeries] = useState<Point[]>([]);
  const [docsByCat, setDocsByCat] = useState<Record<string, number>>({});
  const [purging, setPurging] = useState(false);
  const [purgeMsg, setPurgeMsg] = useState("");

  const load = () =>
    fetch("/api/admin/analytics")
      .then((r) => r.json())
      .then((d) => {
        setStats(d.stats || null);
        setSeries(d.series || []);
        setDocsByCat(d.documentsByCategory || {});
      })
      .catch(() => {});

  useEffect(() => {
    load();
  }, []);

  const runCleanup = async () => {
    setPurging(true);
    setPurgeMsg("");
    try {
      const res = await fetch("/api/cron/cleanup", { method: "POST" });
      const d = await res.json();
      setPurgeMsg(
        res.ok
          ? `${d.deleted} sesi kedaluwarsa dihapus.`
          : `Gagal: ${d.error || "tidak diketahui"}`
      );
      load();
    } catch {
      setPurgeMsg("Gagal menghubungi server.");
    } finally {
      setPurging(false);
    }
  };

  if (!stats) {
    return <p className="text-sm text-[#8A7E9A]">Memuat data...</p>;
  }

  const cards = [
    { label: "Dokumen", value: stats.documents, icon: FileText, href: "/kelola/dokumen" },
    { label: "Potongan (chunk)", value: stats.chunks, icon: Layers, href: "/kelola/dokumen" },
    { label: "Pengguna", value: stats.users, icon: Users, href: "/kelola/pengguna" },
    { label: "Sesi Chat", value: stats.sessions, icon: MessageSquare, href: "/kelola/analitik" },
    { label: "Total Pertanyaan", value: stats.totalQueries, icon: Search, href: "/kelola/analitik" },
    { label: "Pertanyaan Hari Ini", value: stats.todayQueries, icon: Search, href: "/kelola/analitik" },
    { label: "Rata-rata Respons", value: `${stats.avgResponseTime} ms`, icon: Timer, href: "/kelola/analitik" },
    { label: "Chunk / Dokumen", value: stats.avgChunksPerDoc, icon: Layers, href: "/kelola/dokumen" },
  ];

  const maxQueries = Math.max(1, ...series.map((p) => p.queries));
  const docCats = Object.entries(docsByCat).sort(([, a], [, b]) => b - a);
  const maxDocs = Math.max(1, ...docCats.map(([, v]) => v));

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm text-[#5A4D6B] max-w-2xl">
          Ringkasan kondisi sistem: isi knowledge base, jumlah pengguna, dan
          aktivitas tanya jawab mahasiswa selama 14 hari terakhir.
        </p>
        <button
          onClick={load}
          className="flex items-center gap-2 text-sm text-[#5A4D6B] hover:text-[#7B2D8E] transition-colors flex-shrink-0"
        >
          <RefreshCw className="w-4 h-4" />
          Segarkan
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="bg-white rounded-2xl p-4 shadow-sm border border-[#E4D9F5] hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-2 mb-2">
              <c.icon className="w-4 h-4 text-[#7B2D8E]" />
              <span className="text-xs text-[#5A4D6B]">{c.label}</span>
            </div>
            <p className="text-2xl font-bold text-[#1A1025] tabular-nums">{c.value}</p>
          </Link>
        ))}
      </div>

      {/* Aktivitas 14 hari */}
      <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-[#E4D9F5]">
        <h2 className="font-semibold text-[#1A1025]">Aktivitas 14 Hari Terakhir</h2>
        <p className="text-xs text-[#8A7E9A] mt-0.5 mb-5">
          Jumlah pertanyaan per hari beserta rata-rata waktu respons.
        </p>
        <div className="flex items-end gap-1.5 h-40">
          {series.map((p) => (
            <div key={p.date} className="flex-1 flex flex-col items-center gap-1.5 group">
              <div className="relative w-full flex-1 flex items-end">
                <div
                  className="w-full bg-[#7B2D8E] rounded-t-md min-h-[2px] transition-all group-hover:bg-[#5C1A6E]"
                  style={{ height: `${(p.queries / maxQueries) * 100}%` }}
                />
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] bg-[#1A1025] text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none">
                  {p.queries} tanya · {p.avgMs} ms
                </span>
              </div>
              <span className="text-[10px] text-[#8A7E9A]">{p.date.slice(8)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dokumen per kategori */}
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-[#E4D9F5]">
          <h2 className="font-semibold text-[#1A1025]">Dokumen per Kategori</h2>
          <p className="text-xs text-[#8A7E9A] mt-0.5 mb-4">
            Sebaran isi knowledge base menurut kategori unit penerbit.
          </p>
          {docCats.length === 0 ? (
            <p className="text-sm text-[#8A7E9A] py-6 text-center">Belum ada dokumen.</p>
          ) : (
            <div className="space-y-2.5">
              {docCats.map(([cat, count]) => (
                <div key={cat} className="flex items-center gap-3">
                  <span className="text-xs text-[#5A4D6B] w-36 flex-shrink-0 truncate">{cat}</span>
                  <div className="flex-1 h-2 bg-[#F8F5FB] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#9333EA] rounded-full"
                      style={{ width: `${(count / maxDocs) * 100}%` }}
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

        {/* Retensi otomatis */}
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-[#E4D9F5] flex flex-col">
          <h2 className="font-semibold text-[#1A1025]">Retensi Riwayat Chat</h2>
          <p className="text-xs text-[#8A7E9A] mt-0.5 mb-4">
            Sesi chat beserta pesannya dihapus otomatis setelah{" "}
            {stats.retentionDays} hari. Penghapusan dijalankan sekali sehari oleh
            cron pada pukul 03.00 WIB.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-[#F8F5FB] rounded-xl p-3">
              <p className="text-xs text-[#5A4D6B]">Sesi tersimpan</p>
              <p className="text-xl font-bold text-[#1A1025] tabular-nums">{stats.sessions}</p>
            </div>
            <div className="bg-[#F8F5FB] rounded-xl p-3">
              <p className="text-xs text-[#5A4D6B]">Sudah kedaluwarsa</p>
              <p className="text-xl font-bold text-[#7B2D8E] tabular-nums">
                {stats.expiringSessions}
              </p>
            </div>
          </div>
          <button
            onClick={runCleanup}
            disabled={purging}
            className="flex items-center gap-2 bg-[#F8F5FB] text-[#7B2D8E] px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#F0EAF5] transition-colors disabled:opacity-50 w-fit"
          >
            <Trash2 className="w-4 h-4" />
            {purging ? "Menghapus..." : "Jalankan Penghapusan Sekarang"}
          </button>
          {purgeMsg && <p className="text-sm text-[#5A4D6B] mt-3">{purgeMsg}</p>}
          <Link
            href="/kelola/dokumen"
            className="text-sm text-[#7B2D8E] hover:text-[#5C1A6E] font-medium flex items-center gap-1 mt-auto pt-4"
          >
            Lihat sumber data dan riwayat penghapusan
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
