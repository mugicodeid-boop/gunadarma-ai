"use client";

import { useState } from "react";
import {
  BookOpen,
  Database,
  FileUp,
  MessageSquare,
  Users,
  BarChart3,
  ChevronDown,
  Search,
  Upload,
  Layers,
  Lightbulb,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ElementType;
  content: React.ReactNode;
}

const sections: Section[] = [
  {
    id: "overview",
    title: "Apa itu Gunadarma AI?",
    icon: Lightbulb,
    content: (
      <div className="space-y-3">
        <p>
          Gunadarma AI adalah sistem informasi akademik berbasis <strong>Retrieval-Augmented Generation (RAG)</strong> yang
          dirancang khusus untuk civitas akademika Universitas Gunadarma. Sistem ini menjawab pertanyaan akademik mahasiswa
          secara otomatis menggunakan data dari Knowledge Base yang dikelola oleh admin.
        </p>
        <div className="bg-surface rounded-xl p-4">
          <p className="font-medium text-sm mb-2">Alur Kerja Sederhana:</p>
          <ol className="text-sm text-text-secondary space-y-1 list-decimal list-inside">
            <li>Admin mengunggah dokumen/data akademik ke Knowledge Base</li>
            <li>Sistem memecah dokumen menjadi chunk dan menyimpannya sebagai vector embedding</li>
            <li>Mahasiswa bertanya melalui halaman Chat</li>
            <li>Sistem mencari chunk yang paling relevan dari Knowledge Base</li>
            <li>LLM (AI) menghasilkan jawaban berdasarkan chunk yang ditemukan</li>
            <li>Jawaban dikirim ke mahasiswa beserta sumber referensinya</li>
          </ol>
        </div>
      </div>
    ),
  },
  {
    id: "knowledge-base",
    title: "Mengelola Knowledge Base",
    icon: Database,
    content: (
      <div className="space-y-4">
        <p>
          Knowledge Base adalah jantung dari sistem RAG. Semua data yang bisa dijawab oleh AI berasal dari sini.
          Ada <strong>3 cara</strong> untuk menambahkan data:
        </p>

        <div className="bg-surface rounded-xl p-4">
          <p className="font-medium text-sm mb-2 flex items-center gap-2">
            <Upload className="w-4 h-4 text-primary" />
            Cara 1: Upload Manual (per dokumen)
          </p>
          <ol className="text-sm text-text-secondary space-y-1.5 list-decimal list-inside">
            <li>Buka halaman <strong>Pengelolaan → Dokumen</strong></li>
            <li>Isi form: <strong>Judul</strong> (nama dokumen), <strong>Kategori</strong> (pilih dari dropdown), <strong>Konten</strong> (isi lengkap)</li>
            <li>Klik <strong>Unggah Dokumen</strong></li>
            <li>Sistem otomatis akan memecah konten menjadi chunk dan membuat vector embedding</li>
          </ol>
        </div>

        <div className="bg-surface rounded-xl p-4">
          <p className="font-medium text-sm mb-2 flex items-center gap-2">
            <FileUp className="w-4 h-4 text-primary" />
            Cara 2: Bulk Import dari File JSON
          </p>
          <ol className="text-sm text-text-secondary space-y-1.5 list-decimal list-inside">
            <li>Buka halaman <strong>Pengelolaan → Impor Massal</strong></li>
            <li>Siapkan file JSON dengan format array chunk (lihat contoh di bawah)</li>
            <li>Klik <strong>Choose File</strong> dan pilih file JSON</li>
            <li>Klik <strong>Import Data</strong></li>
            <li>Sistem akan memproses semua chunk sekaligus</li>
          </ol>
          <div className="mt-3 bg-white rounded-lg p-3 text-xs font-mono">
            <pre className="text-text-secondary whitespace-pre-wrap">{`[
  {
    "title": "Judul Dokumen",
    "content": "Isi konten lengkap...",
    "category": "Akademik",
    "source": "https://sumber.data"
  }
]`}</pre>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-4">
          <p className="font-medium text-sm mb-2 flex items-center gap-2">
            <Database className="w-4 h-4 text-primary" />
            Cara 3: Import Data Bawaan (satu klik)
          </p>
          <ol className="text-sm text-text-secondary space-y-1.5 list-decimal list-inside">
            <li>Buka halaman <strong>Pengelolaan → Impor Massal</strong></li>
            <li>Scroll ke bagian <strong>Data Chunks Siap Import</strong></li>
            <li>Klik tombol <strong>Import Semua Data Gunadarma</strong></li>
            <li>Sistem akan mengimpor 66+ chunk data akademik yang sudah disiapkan</li>
          </ol>
        </div>
      </div>
    ),
  },
  {
    id: "categories",
    title: "Kategori Dokumen",
    icon: Layers,
    content: (
      <div className="space-y-3">
        <p>Gunakan kategori yang sesuai agar sistem bisa mengelompokkan dan mencari data dengan tepat:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {[
            { name: "Profil Kampus", desc: "Sejarah, visi misi, struktur organisasi" },
            { name: "Program Studi", desc: "Daftar prodi, kurikulum, akreditasi" },
            { name: "Akademik", desc: "KRS, KHS, SKS, ujian, wisuda" },
            { name: "Peraturan", desc: "SK rektor, tata tertib, kode etik" },
            { name: "Kemahasiswaan", desc: "UKM, beasiswa, PKKMB" },
            { name: "Kalender Akademik", desc: "Jadwal semester, libur, UTS/UAS" },
            { name: "Fasilitas", desc: "Perpustakaan, lab, klinik, WiFi" },
            { name: "Kontak", desc: "Alamat kampus, telepon, email" },
            { name: "Pendaftaran", desc: "PMB, jalur masuk, biaya" },
            { name: "Sistem Informasi", desc: "UG-SS, VClass, SIKS" },
            { name: "BAAK", desc: "Prosedur administrasi, layanan loket" },
            { name: "FAQ", desc: "Pertanyaan yang sering diajukan" },
          ].map((c) => (
            <div key={c.name} className="bg-white rounded-lg p-3 border border-border">
              <p className="text-sm font-medium text-primary">{c.name}</p>
              <p className="text-xs text-text-muted mt-0.5">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "chunking",
    title: "Tips Membuat Chunk yang Baik",
    icon: CheckCircle,
    content: (
      <div className="space-y-3">
        <p>Kualitas chunk menentukan kualitas jawaban AI. Ikuti panduan ini:</p>

        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <p className="font-medium text-sm text-green-800 mb-2">Yang Harus Dilakukan:</p>
          <ul className="text-sm text-green-700 space-y-1.5">
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Satu chunk = satu topik spesifik (jangan campur banyak topik)</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Panjang ideal: 200-1000 kata per chunk</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Gunakan judul yang jelas dan deskriptif</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Sertakan konteks lengkap (misal: "untuk semester genap 2025/2026")</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Cantumkan sumber data (URL, nama dokumen)</li>
          </ul>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="font-medium text-sm text-red-800 mb-2">Yang Harus Dihindari:</p>
          <ul className="text-sm text-red-700 space-y-1.5">
            <li className="flex items-start gap-2"><AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Terlalu pendek (&lt;50 kata) — kurang konteks untuk AI</li>
            <li className="flex items-start gap-2"><AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Terlalu panjang (&gt;2000 kata) — sulit di-retrieve secara akurat</li>
            <li className="flex items-start gap-2"><AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Duplikat konten yang sama persis</li>
            <li className="flex items-start gap-2"><AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Data yang sudah usang atau tidak relevan</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "admin-features",
    title: "Fitur Menu Pengelolaan",
    icon: BarChart3,
    content: (
      <div className="space-y-3">
        <p>Menu Pengelolaan pada sidebar terdiri atas tujuh halaman.</p>
        <div className="space-y-2">
          {[
            {
              name: "Ringkasan",
              desc: "Ringkasan statistik: jumlah dokumen, user, chat sessions, pesan, knowledge chunks, query hari ini, rata-rata waktu respons. Juga ada breakdown query per kategori.",
            },
            {
              name: "Dokumen",
              desc: "Upload dokumen baru (judul + kategori + konten), lihat daftar semua dokumen, hapus dokumen. Setiap upload otomatis di-chunk dan di-embed.",
            },
            {
              name: "Pengguna",
              desc: "Kelola user: lihat daftar, ubah role (student ↔ admin), hapus user. Semua perubahan langsung tersimpan ke database.",
            },
            {
              name: "Analitik",
              desc: "Lihat query terbaru yang diajukan mahasiswa beserta kategori, waktu respons, dan tanggal. Data diperbarui secara real-time.",
            },
            {
              name: "Impor Massal",
              desc: "Impor data massal dari berkas JSON atau dari kumpulan dokumen resmi bawaan proyek. Dokumen berjudul sama tidak diduplikasi.",
            },
            {
              name: "Sinkronisasi",
              desc: "Status isi knowledge base per sumber data (BAAK, StudentSite, situs resmi) beserta riwayat pemuatan dan penghapusan otomatis riwayat chat.",
            },
            {
              name: "Panduan",
              desc: "Halaman ini. Penjelasan cara kerja sistem, pengelolaan knowledge base, dan pertanyaan yang sering muncul.",
            },
          ].map((f) => (
            <div key={f.name} className="bg-surface rounded-xl p-4">
              <p className="font-medium text-sm text-primary mb-1">{f.name}</p>
              <p className="text-sm text-text-secondary">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "user-management",
    title: "Mengelola User",
    icon: Users,
    content: (
      <div className="space-y-3">
        <p>Sistem memiliki 2 role:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-surface rounded-xl p-4">
            <p className="font-medium text-sm mb-1">Student (Mahasiswa)</p>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>- Bisa chat dengan AI</li>
              <li>- Bisa lihat dashboard pribadi</li>
              <li>- Bisa menjelajahi Knowledge Base</li>
              <li>- Tidak bisa akses menu Pengelolaan</li>
              <li>- Riwayat chat auto-hapus setelah 7 hari</li>
            </ul>
          </div>
          <div className="bg-surface rounded-xl p-4">
            <p className="font-medium text-sm mb-1">Admin</p>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>- Semua fitur student +</li>
              <li>- Kelola isi Knowledge Base</li>
              <li>- Akses menu Pengelolaan</li>
              <li>- Upload/kelola dokumen</li>
              <li>- Kelola user lain</li>
              <li>- Lihat analytics</li>
              <li>- Bulk import data</li>
            </ul>
          </div>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <p className="text-sm text-yellow-800">
            <strong>Catatan:</strong> User pertama yang terdaftar otomatis menjadi admin. Admin bisa mengubah role user lain melalui halaman Pengelolaan → Pengguna.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "chat-system",
    title: "Sistem Chat",
    icon: MessageSquare,
    content: (
      <div className="space-y-3">
        <p>Fitur chat memungkinkan mahasiswa bertanya dan mendapat jawaban dari AI berdasarkan Knowledge Base.</p>
        <div className="bg-surface rounded-xl p-4 space-y-2">
          <p className="font-medium text-sm">Fitur Chat:</p>
          <ul className="text-sm text-text-secondary space-y-1">
            <li>- Multi-session: mahasiswa bisa punya beberapa chat sekaligus</li>
            <li>- Setiap chat punya judul yang bisa dikustomisasi</li>
            <li>- Riwayat chat disimpan per user (session isolation)</li>
            <li>- Chat otomatis dihapus setelah 7 hari</li>
            <li>- Mahasiswa bisa hapus chat manual (menu titik tiga)</li>
            <li>- Jawaban disertai sumber referensi dari Knowledge Base</li>
          </ul>
        </div>
        <div className="bg-surface rounded-xl p-4 space-y-2">
          <p className="font-medium text-sm">Cara Kerja RAG:</p>
          <ol className="text-sm text-text-secondary space-y-1 list-decimal list-inside">
            <li>Mahasiswa mengetik pertanyaan</li>
            <li>Pertanyaan di-convert menjadi vector embedding</li>
            <li>Sistem mencari chunk paling mirip (cosine similarity) dari database</li>
            <li>Top-N chunk dikirim ke LLM sebagai konteks</li>
            <li>LLM menjawab berdasarkan konteks yang ditemukan</li>
            <li>Jawaban + sumber ditampilkan ke mahasiswa</li>
          </ol>
        </div>
      </div>
    ),
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    icon: AlertCircle,
    content: (
      <div className="space-y-3">
        {[
          {
            q: "AI menjawab 'Saya tidak memiliki informasi'",
            a: "Knowledge Base belum memiliki data yang relevan. Tambahkan dokumen yang sesuai melalui Pengelolaan → Dokumen.",
          },
          {
            q: "Bulk import gagal",
            a: "Pastikan format JSON valid (array of objects). Setiap object harus punya 'title' dan 'content'. Lihat halaman Impor Massal untuk format yang benar.",
          },
          {
            q: "User tidak bisa login",
            a: "Pastikan NPM dan password benar. Password di-hash dengan bcrypt, jadi tidak bisa di-reset dari database langsung. Hubungi admin.",
          },
          {
            q: "Chat lambat merespons",
            a: "Bisa jadi karena embedding generation atau LLM API sedang lambat. Lihat halaman Analitik untuk rata-rata waktu respons.",
          },
          {
            q: "Dokumen ter-upload tapi AI tidak bisa menjawab",
            a: "Cek apakah chunk berhasil di-generate di Knowledge Base page. Jika chunk kosong, konten mungkin terlalu pendek atau format tidak didukung.",
          },
        ].map((item, i) => (
          <div key={i} className="bg-surface rounded-xl p-4">
            <p className="font-medium text-sm mb-1 text-primary">Q: {item.q}</p>
            <p className="text-sm text-text-secondary">A: {item.a}</p>
          </div>
        ))}
      </div>
    ),
  },
];

export default function AdminDocsPage() {
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(["overview"]));
  const [searchQuery, setSearchQuery] = useState("");

  const toggleSection = (id: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredSections = sections.filter(
    (s) =>
      !searchQuery ||
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-1">Panduan Admin</h1>
        <p className="text-text-secondary text-sm">
          Dokumentasi lengkap cara mengelola sistem Gunadarma AI
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari panduan..."
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-border text-sm bg-white"
        />
      </div>

      {/* Quick Nav */}
      <div className="flex flex-wrap gap-2">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              setOpenSections((prev) => new Set(prev).add(s.id));
              document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface text-xs font-medium text-text-secondary hover:text-primary hover:bg-white transition-colors border border-transparent hover:border-border"
          >
            <s.icon className="w-3.5 h-3.5" />
            {s.title}
          </button>
        ))}
      </div>

      {/* Sections */}
      <div className="space-y-3">
        {filteredSections.map((section) => {
          const isOpen = openSections.has(section.id);
          return (
            <div
              key={section.id}
              id={section.id}
              className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-surface/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-surface rounded-xl flex items-center justify-center">
                    <section.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-semibold text-sm">{section.title}</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-text-muted transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-sm text-text-secondary leading-relaxed">
                  {section.content}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
