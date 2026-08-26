"use client";

import { useEffect, useRef, useState } from "react";
import {
  Plus,
  Trash2,
  Upload,
  Search,
  FileUp,
  Database,
  RefreshCw,
  Layers,
  Clock,
} from "lucide-react";

interface Doc {
  id: string;
  title: string;
  category: string;
  created_at: string;
}
interface Source {
  host: string;
  name: string;
  status: string;
  note: string;
  chunks: number;
}
interface Status {
  lastSync: string | null;
  recentSyncs: { message: string; kind: string; timestamp: string }[];
  totalDocuments: number;
  totalChunks: number;
  sources: Source[];
}

// Kategori mengikuti cakupan pertanyaan mahasiswa pada latar belakang penelitian.
const docCategories = [
  "Akademik",
  "Peraturan",
  "Kalender Akademik",
  "BAAK",
  "Sistem Informasi",
  "Layanan Unit",
  "Kemahasiswaan",
  "Program Studi",
  "Fasilitas",
  "Pendaftaran",
  "Kontak",
  "FAQ",
  "Profil Kampus",
  "Lainnya",
];

const tabs = [
  { id: "daftar", label: "Daftar Dokumen" },
  { id: "impor", label: "Impor Massal" },
  { id: "sumber", label: "Sumber Data" },
] as const;

const statusStyle: Record<string, string> = {
  aktif: "bg-green-100 text-green-700",
  manual: "bg-yellow-100 text-yellow-700",
  referensi: "bg-blue-100 text-blue-700",
};
const statusLabel: Record<string, string> = {
  aktif: "Sinkron berkala",
  manual: "Pengumpulan manual",
  referensi: "Referensi pelengkap",
};

const card = "bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-[#E4D9F5]";
const btn =
  "bg-[#7B2D8E] text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-[#5C1A6E] transition-colors disabled:opacity-50 flex items-center gap-2";

export default function DokumenPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("daftar");

  const [docs, setDocs] = useState<Doc[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(docCategories[0]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [q, setQ] = useState("");

  const fileRef = useRef<HTMLInputElement>(null);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState("");

  const [status, setStatus] = useState<Status | null>(null);

  const loadDocs = () =>
    fetch("/api/admin/documents")
      .then((r) => r.json())
      .then((d) => setDocs(d.documents || []))
      .catch(() => {});
  const loadStatus = () =>
    fetch("/api/admin/sync-status")
      .then((r) => r.json())
      .then(setStatus)
      .catch(() => {});

  useEffect(() => {
    loadDocs();
    loadStatus();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setUploading(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, category }),
      });
      const d = await res.json();
      if (res.ok) {
        setTitle("");
        setContent("");
        setMessage(`Dokumen tersimpan, ${d.chunks_created} potongan dibuat.`);
        loadDocs();
        loadStatus();
      } else {
        setMessage(`Gagal: ${d.error || "tidak diketahui"}`);
      }
    } catch {
      setMessage("Terjadi kesalahan jaringan.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus dokumen ini? Semua potongan terkait juga dihapus.")) return;
    await fetch(`/api/admin/documents/${id}`, { method: "DELETE" });
    loadDocs();
    loadStatus();
  };

  const importFile = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setResult("Gagal: pilih berkas JSON terlebih dahulu.");
      return;
    }
    setImporting(true);
    setResult("");
    try {
      const parsed = JSON.parse(await file.text());
      const chunks = Array.isArray(parsed) ? parsed : parsed.chunks || [parsed];
      const res = await fetch("/api/admin/bulk-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chunks }),
      });
      const d = await res.json();
      setResult(
        res.ok
          ? `Selesai: ${d.imported} dokumen masuk, ${d.skipped} dilewati${
              d.errors?.length ? `, ${d.errors.length} gagal` : ""
            }.`
          : `Gagal: ${d.error || "tidak diketahui"}`
      );
      loadDocs();
      loadStatus();
    } catch (err) {
      setResult(`Gagal: ${err instanceof Error ? err.message : "berkas tidak valid"}`);
    } finally {
      setImporting(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const importBundled = async () => {
    setImporting(true);
    setResult("");
    try {
      const res = await fetch("/api/admin/bulk-import-data", { method: "POST" });
      const d = await res.json();
      setResult(
        res.ok
          ? `Selesai: ${d.imported} dokumen masuk, ${d.skipped} dilewati dari ${d.files} berkas.`
          : `Gagal: ${d.error || "tidak diketahui"}`
      );
      loadDocs();
      loadStatus();
    } catch {
      setResult("Gagal menghubungi server.");
    } finally {
      setImporting(false);
    }
  };

  const filtered = docs.filter(
    (d) =>
      d.title.toLowerCase().includes(q.toLowerCase()) ||
      d.category.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <p className="text-sm text-[#5A4D6B] max-w-2xl">
        Satu halaman untuk seluruh pengelolaan knowledge base: menambah dan
        menghapus dokumen satu per satu, mengimpor banyak dokumen sekaligus, serta
        memantau asal dokumen dan riwayat pemuatannya.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E4D9F5]">
          <p className="text-xs text-[#5A4D6B]">Dokumen tersimpan</p>
          <p className="text-2xl font-bold text-[#1A1025] tabular-nums">
            {status?.totalDocuments ?? 0}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E4D9F5]">
          <p className="text-xs text-[#5A4D6B]">Total potongan</p>
          <p className="text-2xl font-bold text-[#1A1025] tabular-nums">
            {status?.totalChunks ?? 0}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E4D9F5]">
          <p className="text-xs text-[#5A4D6B]">Sumber data</p>
          <p className="text-2xl font-bold text-[#1A1025] tabular-nums">
            {status?.sources?.length ?? 0}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E4D9F5]">
          <p className="text-xs text-[#5A4D6B]">Pemuatan terakhir</p>
          <p className="text-sm font-medium text-[#1A1025] mt-1">
            {status?.lastSync
              ? new Date(status.lastSync).toLocaleString("id-ID")
              : "Belum pernah"}
          </p>
        </div>
      </div>

      <div className="flex gap-1 bg-white p-1 rounded-xl border border-[#E4D9F5] w-fit">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t.id
                ? "bg-[#7B2D8E] text-white"
                : "text-[#5A4D6B] hover:bg-[#F8F5FB]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "daftar" && (
        <>
          <div className={card}>
            <h2 className="text-base font-semibold mb-4 flex items-center gap-2 text-[#1A1025]">
              <Plus className="w-5 h-5 text-[#7B2D8E]" />
              Tambah Dokumen
            </h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-[#1A1025]">
                    Judul
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Judul dokumen"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E4D9F5] text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-[#1A1025]">
                    Kategori
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E4D9F5] text-sm bg-white"
                  >
                    {docCategories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-[#1A1025]">
                  Konten
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Isi dokumen..."
                  rows={6}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E4D9F5] text-sm resize-y"
                  required
                />
              </div>
              {message && (
                <p
                  className={`text-sm ${
                    message.startsWith("Gagal") ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {message}
                </p>
              )}
              <button type="submit" disabled={uploading} className={btn}>
                <Upload className="w-4 h-4" />
                {uploading ? "Menyimpan..." : "Simpan Dokumen"}
              </button>
            </form>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-[#E4D9F5] overflow-hidden">
            <div className="p-4 border-b border-[#E4D9F5] flex items-center justify-between gap-3">
              <h2 className="font-semibold text-[#1A1025]">
                Daftar Dokumen ({filtered.length})
              </h2>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8A7E9A]" />
                <input
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Cari dokumen..."
                  className="pl-9 pr-4 py-2 rounded-lg border border-[#E4D9F5] text-sm w-40 sm:w-56"
                />
              </div>
            </div>
            <div className="divide-y divide-[#E4D9F5]">
              {filtered.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 hover:bg-[#F8F5FB] transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm text-[#1A1025] truncate">
                      {doc.title}
                    </p>
                    <p className="text-xs text-[#8A7E9A]">
                      {doc.category} ·{" "}
                      {new Date(doc.created_at).toLocaleDateString("id-ID")}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="text-red-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors ml-2"
                    aria-label={`Hapus ${doc.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="p-8 text-center text-sm text-[#8A7E9A]">
                  {q ? "Tidak ditemukan." : "Belum ada dokumen."}
                </p>
              )}
            </div>
          </div>
        </>
      )}

      {tab === "impor" && (
        <>
          <div className={card}>
            <h2 className="text-base font-semibold mb-1 flex items-center gap-2 text-[#1A1025]">
              <Database className="w-5 h-5 text-[#7B2D8E]" />
              Impor Kumpulan Data Resmi
            </h2>
            <p className="text-sm text-[#5A4D6B] mb-5">
              Memuat seluruh berkas pada folder data/chunks/ yang berisi dokumen
              dari BAAK, StudentSite, situs resmi universitas, Lepkom, LSP,
              Aptitude Test, dan perpustakaan. Dokumen dengan judul yang sama tidak
              diduplikasi.
            </p>
            <button onClick={importBundled} disabled={importing} className={btn}>
              <RefreshCw className={`w-4 h-4 ${importing ? "animate-spin" : ""}`} />
              {importing ? "Memproses..." : "Impor Semua Data Resmi"}
            </button>
          </div>

          <div className={card}>
            <h2 className="text-base font-semibold mb-1 flex items-center gap-2 text-[#1A1025]">
              <FileUp className="w-5 h-5 text-[#7B2D8E]" />
              Impor dari Berkas JSON
            </h2>
            <p className="text-sm text-[#5A4D6B] mb-5">
              Berkas berisi array objek. Setiap objek dipecah menjadi potongan teks
              dan diberi vektor secara otomatis.
            </p>
            <div className="bg-[#F8F5FB] rounded-xl p-4 text-xs font-mono text-[#5A4D6B] overflow-x-auto mb-4">
              <pre>{`[
  {
    "title": "Prosedur Pengajuan Cuti Akademik",
    "content": "Isi dokumen lengkap...",
    "category": "BAAK",
    "source": "https://baak.gunadarma.ac.id/"
  }
]`}</pre>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".json"
              aria-label="Berkas JSON"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E4D9F5] text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:bg-[#7B2D8E] file:text-white file:cursor-pointer"
            />
            <button onClick={importFile} disabled={importing} className={`mt-4 ${btn}`}>
              <Upload className="w-4 h-4" />
              {importing ? "Memproses..." : "Impor Berkas"}
            </button>
          </div>

          {result && (
            <div
              className={`p-4 rounded-xl text-sm ${
                result.startsWith("Gagal")
                  ? "bg-red-50 text-red-700"
                  : "bg-green-50 text-green-700"
              }`}
            >
              {result}
            </div>
          )}
        </>
      )}

      {tab === "sumber" && (
        <>
          <div className={card}>
            <h2 className="font-semibold flex items-center gap-2 text-[#1A1025]">
              <Layers className="w-5 h-5 text-[#7B2D8E]" />
              Unit dan Sistem Informasi Asal Dokumen
            </h2>
            <p className="text-xs text-[#8A7E9A] mt-0.5 mb-4">
              Jumlah potongan per sumber dihitung langsung dari berkas data proyek.
            </p>
            <div className="space-y-3">
              {(status?.sources || []).map((s) => (
                <div
                  key={s.host}
                  className="flex items-start justify-between gap-4 p-3 bg-[#F8F5FB] rounded-xl"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1A1025]">
                      {s.name}
                      <span className="text-xs font-normal text-[#8A7E9A]">
                        {" "}
                        · {s.chunks} potongan
                      </span>
                    </p>
                    <p className="text-xs text-[#8A7E9A]">{s.host}</p>
                    {s.note && (
                      <p className="text-xs text-[#5A4D6B] mt-1">{s.note}</p>
                    )}
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${
                      statusStyle[s.status] || statusStyle.referensi
                    }`}
                  >
                    {statusLabel[s.status] || s.status}
                  </span>
                </div>
              ))}
              {!status?.sources?.length && (
                <p className="text-sm text-[#8A7E9A] py-4 text-center">
                  Berkas data tidak terbaca.
                </p>
              )}
            </div>
          </div>

          <div className={card}>
            <h2 className="font-semibold flex items-center gap-2 text-[#1A1025]">
              <Clock className="w-5 h-5 text-[#7B2D8E]" />
              Riwayat Pemuatan dan Penghapusan
            </h2>
            <p className="text-xs text-[#8A7E9A] mt-0.5 mb-4">
              Termasuk catatan penghapusan otomatis riwayat chat berumur lebih dari
              tujuh hari.
            </p>
            {status?.recentSyncs?.length ? (
              <div className="space-y-2">
                {status.recentSyncs.map((log, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 p-3 bg-[#F8F5FB] rounded-xl"
                  >
                    <span className="text-sm text-[#1A1025] flex items-center gap-2 min-w-0">
                      {log.kind === "delete" && (
                        <Trash2 className="w-3.5 h-3.5 text-[#8A7E9A] flex-shrink-0" />
                      )}
                      <span className="truncate">{log.message}</span>
                    </span>
                    <span className="text-xs text-[#8A7E9A] flex-shrink-0">
                      {new Date(log.timestamp).toLocaleString("id-ID")}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#8A7E9A] text-center py-6">
                Belum ada riwayat.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
