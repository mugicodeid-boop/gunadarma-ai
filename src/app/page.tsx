"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  MessageSquare,
  BookOpen,
  BarChart3,
  Upload,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  GraduationCap,
  Shield,
  Zap,
  Menu,
  X,
  Database,
  Brain,
  Globe,
  Users,
  Clock,
  FileText,
  Layers,
  CheckCircle2,
} from "lucide-react";

const faqItems = [
  {
    q: "Apa itu Gunadarma AI?",
    a: "Gunadarma AI adalah asisten akademik berbasis kecerdasan buatan yang menggunakan teknologi Retrieval-Augmented Generation (RAG) untuk menjawab pertanyaan akademik mahasiswa Universitas Gunadarma berdasarkan dokumen resmi kampus.",
  },
  {
    q: "Bagaimana cara menggunakan sistem ini?",
    a: "Masuk menggunakan NPM dan password Anda, lalu mulai chat dengan mengetikkan pertanyaan akademik. Sistem akan mencari jawaban dari knowledge base dokumen kampus yang telah diunggah oleh admin.",
  },
  {
    q: "Apakah jawaban yang diberikan akurat?",
    a: "Sistem RAG memastikan jawaban didasarkan pada dokumen resmi yang tersedia. Setiap jawaban disertai referensi sumber sehingga Anda dapat memverifikasi informasi.",
  },
  {
    q: "Siapa yang bisa menggunakan sistem ini?",
    a: "Semua mahasiswa Universitas Gunadarma yang telah terdaftar di sistem dapat menggunakan Gunadarma AI dengan login menggunakan NPM masing-masing.",
  },
  {
    q: "Apakah sistem ini gratis?",
    a: "Ya, Gunadarma AI adalah layanan gratis yang disediakan untuk mendukung kebutuhan informasi akademik mahasiswa Universitas Gunadarma.",
  },
  {
    q: "Data apa saja yang tersedia di knowledge base?",
    a: "Knowledge base berisi informasi profil universitas, daftar program studi, peraturan akademik, panduan KRS dan KHS, syarat wisuda, kalender akademik, informasi fasilitas kampus, dan panduan pendaftaran.",
  },
];

const features = [
  {
    icon: Search,
    title: "Smart Search",
    desc: "Pencarian cerdas yang memahami konteks pertanyaan Anda dan menemukan informasi paling relevan dari knowledge base.",
  },
  {
    icon: MessageSquare,
    title: "AI Chat",
    desc: "Antarmuka chat interaktif untuk bertanya tentang informasi akademik kapan saja dan di mana saja.",
  },
  {
    icon: BookOpen,
    title: "Knowledge Base",
    desc: "Koleksi dokumen akademik resmi yang terstruktur dan terorganisir berdasarkan kategori.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    desc: "Dashboard analitik untuk memantau tren pertanyaan dan meningkatkan kualitas layanan informasi.",
  },
  {
    icon: Shield,
    title: "Sumber Terpercaya",
    desc: "Semua jawaban berasal dari dokumen resmi Universitas Gunadarma, bukan informasi dari internet.",
  },
  {
    icon: Clock,
    title: "Akses 24/7",
    desc: "Tersedia kapan saja tanpa perlu menunggu jam operasional BAAK atau fakultas.",
  },
  {
    icon: Brain,
    title: "Konteks Akademik",
    sp: true,
    desc: "AI memahami istilah-istilah akademik Gunadarma seperti KRS, KHS, SKS, IPS, IPK, UKT, dan lainnya.",
  },
  {
    icon: Layers,
    title: "Multi Kategori",
    desc: "Mencakup informasi akademik, kemahasiswaan, fasilitas, peraturan, dan panduan pendaftaran.",
  },
];

const stats = [
  { value: "15+", label: "Kampus di Jabodetabek" },
  { value: "40+", label: "Program Studi" },
  { value: "35.000+", label: "Mahasiswa Aktif" },
  { value: "35+", label: "Dokumen Knowledge Base" },
];

const categories = [
  { icon: GraduationCap, label: "Profil Kampus", desc: "Sejarah, visi misi, akreditasi, struktur organisasi" },
  { icon: FileText, label: "Program Studi", desc: "Daftar lengkap prodi D3, S1, S2, S3 di 9 fakultas" },
  { icon: BookOpen, label: "Akademik", desc: "KRS, KHS, SKS, IPS, IPK, UKT/SPP, sistem penilaian" },
  { icon: Shield, label: "Peraturan", desc: "Wisuda, cuti akademik, DO, pedoman skripsi dan TA" },
  { icon: Users, label: "Kemahasiswaan", desc: "Beasiswa, UKM, organisasi, Career Center" },
  { icon: Clock, label: "Kalender Akademik", desc: "Jadwal semester Gasal, Genap, dan ATA 2025/2026" },
  { icon: Globe, label: "Fasilitas", desc: "Perpustakaan, laboratorium, VClass, HPC, Technopark" },
  { icon: Database, label: "Sistem Informasi", desc: "StudentSite, VClass, portal mahasiswa, keamanan akun" },
];

const techStack = [
  { name: "Next.js", desc: "Framework React untuk web application" },
  { name: "Supabase", desc: "Database PostgreSQL dengan pgvector untuk vector search" },
  { name: "RAG Pipeline", desc: "Retrieval-Augmented Generation untuk jawaban berbasis dokumen" },
  { name: "Vector Embedding", desc: "Representasi vektoral dokumen untuk pencarian semantik" },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-primary">Gunadarma AI</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#fitur" className="text-sm text-text-secondary hover:text-primary transition-colors">Fitur</a>
              <a href="#kategori" className="text-sm text-text-secondary hover:text-primary transition-colors">Kategori</a>
              <a href="#cara-kerja" className="text-sm text-text-secondary hover:text-primary transition-colors">Cara Kerja</a>
              <a href="#teknologi" className="text-sm text-text-secondary hover:text-primary transition-colors">Teknologi</a>
              <a href="#faq" className="text-sm text-text-secondary hover:text-primary transition-colors">FAQ</a>
              <Link href="/login" className="bg-primary text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">Login</Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="md:hidden border-t border-border bg-white px-4 py-4 space-y-3">
            <a href="#fitur" className="block text-sm text-text-secondary" onClick={() => setMobileMenu(false)}>Fitur</a>
            <a href="#kategori" className="block text-sm text-text-secondary" onClick={() => setMobileMenu(false)}>Kategori</a>
            <a href="#cara-kerja" className="block text-sm text-text-secondary" onClick={() => setMobileMenu(false)}>Cara Kerja</a>
            <a href="#teknologi" className="block text-sm text-text-secondary" onClick={() => setMobileMenu(false)}>Teknologi</a>
            <a href="#faq" className="block text-sm text-text-secondary" onClick={() => setMobileMenu(false)}>FAQ</a>
            <Link href="/login" className="block bg-primary text-white text-center px-5 py-2 rounded-xl text-sm font-medium">Login</Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-surface px-4 py-2 rounded-full text-sm text-primary font-medium mb-8">
            <Zap className="w-4 h-4" />
            Powered by Retrieval-Augmented Generation
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-foreground mb-6">
            Asisten Akademik Berbasis AI untuk Mahasiswa{" "}
            <span className="text-primary">Universitas Gunadarma</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            Dapatkan jawaban akurat dari dokumen resmi kampus menggunakan teknologi
            RAG. Ajukan pertanyaan seputar akademik, KRS, skripsi, dan lainnya secara
            instan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login" className="bg-primary text-white px-8 py-3.5 rounded-xl text-base font-medium hover:bg-primary-dark transition-colors inline-flex items-center justify-center gap-2">
              Mulai Chat
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#fitur" className="bg-surface text-primary px-8 py-3.5 rounded-xl text-base font-medium hover:bg-surface-hover transition-colors inline-flex items-center justify-center">
              Pelajari Lebih
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-primary mb-1">{s.value}</p>
                <p className="text-sm text-text-secondary">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="fitur" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Fitur Unggulan</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Sistem informasi akademik yang dirancang untuk memberikan pengalaman
              terbaik bagi mahasiswa Gunadarma.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-border">
                <div className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Base Categories */}
      <section id="kategori" className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Cakupan Knowledge Base</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Dokumen akademik yang tersedia mencakup berbagai aspek kehidupan kampus Universitas Gunadarma.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((c) => (
              <div key={c.label} className="bg-white rounded-xl p-5 shadow-sm border border-border hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <c.icon className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-sm">{c.label}</h3>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="cara-kerja" className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Cara Kerja</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Tiga langkah sederhana untuk mendapatkan informasi akademik yang Anda butuhkan.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", icon: Upload, title: "Upload Dokumen", desc: "Admin mengunggah dokumen akademik resmi ke dalam knowledge base sistem. Dokumen dipecah menjadi chunk dan diubah ke dalam format vector." },
              { step: "02", icon: HelpCircle, title: "Ajukan Pertanyaan", desc: "Mahasiswa mengetikkan pertanyaan akademik melalui antarmuka chat. Sistem akan memproses pertanyaan dan mencari informasi relevan." },
              { step: "03", icon: MessageSquare, title: "Dapatkan Jawaban", desc: "AI mencari chunk dokumen yang paling relevan menggunakan vector similarity, lalu menghasilkan jawaban lengkap beserta sumber referensinya." },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <s.icon className="w-8 h-8 text-primary" />
                </div>
                <span className="text-sm font-semibold text-primary mb-2 block">Langkah {s.step}</span>
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-text-secondary">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="teknologi" className="py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Teknologi yang Digunakan</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Arsitektur sistem dibangun dengan teknologi modern untuk performa dan akurasi optimal.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((t) => (
              <div key={t.name} className="bg-white rounded-xl p-5 shadow-sm border border-border text-center">
                <h3 className="font-semibold text-primary mb-2">{t.name}</h3>
                <p className="text-xs text-text-secondary">{t.desc}</p>
              </div>
            ))}
          </div>
          {/* RAG Diagram */}
          <div className="mt-12 bg-white rounded-2xl p-8 shadow-sm border border-border">
            <h3 className="text-lg font-semibold mb-6 text-center">Alur RAG (Retrieval-Augmented Generation)</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
              {[
                { icon: MessageSquare, label: "Pertanyaan Mahasiswa" },
                { icon: Search, label: "Vector Search" },
                { icon: Database, label: "Knowledge Base" },
                { icon: Brain, label: "LLM Generate" },
                { icon: CheckCircle2, label: "Jawaban + Sumber" },
              ].map((step, i, arr) => (
                <div key={step.label} className="flex items-center gap-4 md:gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xs text-text-secondary text-center max-w-[100px]">{step.label}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-text-muted hidden md:block flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Universitas Gunadarma */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Tentang Universitas Gunadarma</h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Universitas Gunadarma adalah salah satu perguruan swasta terkemuka di Indonesia yang didirikan pada tahun 1981. Dengan akreditasi A dari BAN-PT, universitas ini memiliki lebih dari 15 kampus yang tersebar di wilayah Jabodetabek.
                </p>
                <p>
                  Menawarkan lebih dari 40 program studi dari jenjang Diploma 3 hingga Doktor (S3), Universitas Gunadarma terus berinovasi dalam pelayanan akademik termasuk penggunaan teknologi AI untuk membantu mahasiswa mendapatkan informasi yang dibutuhkan.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {["Akreditasi A", "15+ Kampus", "9 Fakultas", "S1-S3"].map((tag) => (
                  <span key={tag} className="bg-surface text-primary px-4 py-1.5 rounded-full text-sm font-medium">{tag}</span>
                ))}
              </div>
            </div>
            <div className="bg-surface rounded-2xl p-8">
              <h3 className="font-semibold mb-4">Fakultas yang Tersedia</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Teknologi Informasi",
                  "Ekonomi",
                  "Teknik Sipil & Perencanaan",
                  "Teknik Industri",
                  "Kedokteran",
                  "Ilmu Komunikasi",
                  "Psikologi",
                  "Sastra Asing",
                  "Hukum",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Pertanyaan yang Sering Diajukan</h2>
          </div>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden border border-border">
                <button className="w-full flex items-center justify-between p-5 text-left" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span className="font-medium pr-4">{item.q}</span>
                  <ChevronDown className={`w-5 h-5 text-text-muted flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-text-secondary leading-relaxed">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Siap Untuk Mencoba?</h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">
            Masuk dengan NPM Anda dan mulai bertanya tentang informasi akademik Universitas Gunadarma sekarang juga.
          </p>
          <Link href="/login" className="bg-primary text-white px-10 py-4 rounded-xl text-base font-medium hover:bg-primary-dark transition-colors inline-flex items-center justify-center gap-2">
            Login Sekarang
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <span className="font-semibold text-primary">Gunadarma AI</span>
            </div>
            <p className="text-sm text-text-muted">
              &copy; {new Date().getFullYear()} Universitas Gunadarma. Hak cipta dilindungi.
            </p>
            <div className="flex gap-6">
              <a href="https://gunadarma.ac.id" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-primary transition-colors">Gunadarma.ac.id</a>
              <a href="https://studentsite.gunadarma.ac.id" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-primary transition-colors">StudentSite</a>
              <Link href="/login" className="text-sm text-text-muted hover:text-primary transition-colors">Login</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
