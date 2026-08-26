"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Send, BookOpen, ArrowLeft, ShieldAlert } from "lucide-react";
import Link from "next/link";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: { title: string; content: string }[];
  created_at: string;
}

const SARAN_PERTANYAAN = [
  "Bagaimana cara mengisi KRS?",
  "Apa syarat mengajukan cuti akademik?",
  "Bagaimana cara menghitung IPK?",
  "Kapan jadwal ujian utama semester ini?",
  "Apa saja ketentuan penulisan skripsi?",
  "Bagaimana cara mengikuti tes aptitude?",
];

export default function ChatSessionPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [showSources, setShowSources] = useState<Message | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/chat/${id}`)
      .then((r) => {
        if (r.status === 404 || r.status === 401) {
          setError("Sesi chat tidak ditemukan atau Anda tidak memiliki akses.");
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data?.messages) setMessages(data.messages);
      })
      .catch(() => {
        setError("Gagal memuat chat.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || sending) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch(`/api/chat/${id}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg.content }),
      });

      const data = await res.json();

      if (data.message) {
        setMessages((prev) => {
          return [...prev, data.message];
        });
      } else if (data.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: "error-" + Date.now(),
            role: "assistant",
            content: data.error,
            created_at: new Date().toISOString(),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: "error-" + Date.now(),
          role: "assistant",
          content: "Maaf, terjadi kesalahan. Silakan coba lagi.",
          created_at: new Date().toISOString(),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-4">
        <ShieldAlert className="w-12 h-12 text-[#8A7E9A] opacity-40 mb-4" />
        <h3 className="font-semibold text-[#1A1025] mb-2">{error}</h3>
        <Link
          href="/chat"
          className="mt-3 text-sm text-[#7B2D8E] hover:text-[#5C1A6E] font-medium transition-colors"
        >
          ← Kembali ke daftar chat
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* header hanya di mobile; judul "Chat" sudah ada di header layout */}
      <div className="lg:hidden flex items-center gap-2 px-4 py-2 border-b border-[#E4D9F5] bg-white flex-shrink-0">
        <Link
          href="/chat"
          className="flex items-center gap-1.5 text-sm text-[#5A4D6B] py-1 pr-2 rounded-lg hover:text-[#7B2D8E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Daftar chat
        </Link>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading && (
            <div className="flex items-center justify-center h-full">
              <p className="text-sm text-[#8A7E9A]">Memuat percakapan...</p>
            </div>
          )}

          {!loading && messages.length === 0 && (
            <div className="flex flex-col items-center justify-center min-h-full py-8 text-center px-4">
              <BookOpen className="w-12 h-12 text-[#8A7E9A] opacity-30 mb-4" />
              <h3 className="font-semibold text-[#1A1025] mb-2">
                Mulai Percakapan
              </h3>
              <p className="text-sm text-[#5A4D6B] max-w-sm">
                Ajukan pertanyaan seputar informasi akademik Gunadarma. Sistem
                akan mencari jawaban dari knowledge base.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2 max-w-2xl">
                {SARAN_PERTANYAAN.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    disabled={sending}
                    className="text-left text-sm text-[#5A4D6B] bg-white border border-[#E4D9F5] rounded-xl px-3.5 py-2.5 hover:border-[#7B2D8E] hover:text-[#7B2D8E] hover:shadow-sm transition-all disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-3 ${
                  msg.role === "user"
                    ? "bg-[#7B2D8E] text-white"
                    : "bg-[#F8F5FB] text-[#1A1025] border border-[#E4D9F5]"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {msg.content}
                </p>
                {msg.sources && msg.sources.length > 0 && (
                  <button
                    onClick={() => setShowSources(msg)}
                    className="mt-2 text-xs underline opacity-70 hover:opacity-100 transition-opacity"
                  >
                    Lihat {msg.sources.length} sumber
                  </button>
                )}
              </div>
            </div>
          ))}

          {sending && (
            <div className="flex justify-start">
              <div className="bg-[#F8F5FB] border border-[#E4D9F5] rounded-2xl px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-[#8A7E9A] rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-[#8A7E9A] rounded-full animate-bounce [animation-delay:0.1s]" />
                  <span className="w-2 h-2 bg-[#8A7E9A] rounded-full animate-bounce [animation-delay:0.2s]" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Sources sidebar — desktop only */}
        {showSources && (
          <div className="hidden lg:block w-72 border-l border-[#E4D9F5] bg-white overflow-y-auto p-4 flex-shrink-0">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm text-[#1A1025]">Sumber</h3>
              <button
                onClick={() => setShowSources(null)}
                className="text-xs text-[#8A7E9A] hover:text-[#5A4D6B] transition-colors"
              >
                Tutup
              </button>
            </div>
            <div className="space-y-3">
              {showSources.sources?.map((s, i) => (
                <div
                  key={i}
                  className="bg-[#F8F5FB] border border-[#E4D9F5] rounded-xl p-3"
                >
                  <p className="text-xs font-medium text-[#7B2D8E] mb-1">
                    {s.title}
                  </p>
                  <p className="text-xs text-[#5A4D6B] leading-relaxed">
                    {s.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-[#E4D9F5] bg-white p-3 md:p-4 flex-shrink-0">
        <div className="max-w-3xl mx-auto flex gap-2 md:gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
            placeholder="Tanyakan sesuatu tentang akademik..."
            className="flex-1 px-4 py-3 rounded-xl border border-[#E4D9F5] bg-white text-sm text-[#1A1025] placeholder:text-[#8A7E9A] focus:outline-none focus:ring-2 focus:ring-[#7B2D8E] focus:ring-offset-1 transition-shadow"
            disabled={sending}
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || sending}
            className="bg-[#7B2D8E] text-white px-4 py-3 rounded-xl hover:bg-[#5C1A6E] transition-colors disabled:opacity-50 shadow-sm flex-shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sources modal — mobile only */}
      {showSources && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-end">
          <div className="bg-white w-full max-h-[60vh] rounded-t-2xl overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm text-[#1A1025]">Sumber</h3>
              <button
                onClick={() => setShowSources(null)}
                className="text-sm text-[#7B2D8E] font-medium"
              >
                Tutup
              </button>
            </div>
            <div className="space-y-3">
              {showSources.sources?.map((s, i) => (
                <div
                  key={i}
                  className="bg-[#F8F5FB] border border-[#E4D9F5] rounded-xl p-3"
                >
                  <p className="text-xs font-medium text-[#7B2D8E] mb-1">
                    {s.title}
                  </p>
                  <p className="text-xs text-[#5A4D6B] leading-relaxed">
                    {s.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
