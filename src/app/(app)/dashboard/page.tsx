"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MessageSquare,
  BookOpen,
  HelpCircle,
  Search,
  ArrowRight,
  Plus,
  Sparkles,
  Clock,
} from "lucide-react";

interface Stats {
  totalChats: number;
  totalDocs: number;
  questionsToday: number;
}

interface Session {
  id: string;
  title: string;
  created_at: string;
}

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay > 0) return `${diffDay} hari lalu`;
  if (diffHour > 0) return `${diffHour} jam lalu`;
  if (diffMin > 0) return `${diffMin} menit lalu`;
  return "Baru saja";
}

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats>({
    totalChats: 0,
    totalDocs: 0,
    questionsToday: 0,
  });
  const [sessions, setSessions] = useState<Session[]>([]);
  const [userName, setUserName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user) setUserName(data.user.name);
      })
      .catch(() => {});

    fetch("/api/chat")
      .then((r) => r.json())
      .then((data) => {
        if (data.sessions) setSessions(data.sessions.slice(0, 5));
      })
      .catch(() => {});

    Promise.all([
      fetch("/api/chat").then((r) => r.json()),
      fetch("/api/kb").then((r) => r.json()),
    ])
      .then(([chatData, kbData]) => {
        const today = new Date().toDateString();
        setStats({
          totalChats: chatData.sessions?.length || 0,
          totalDocs: kbData.documents?.length || 0,
          questionsToday: (chatData.sessions || []).filter(
            (s: Session) => new Date(s.created_at).toDateString() === today
          ).length,
        });
      })
      .catch(() => {});
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/chat?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const createNewChat = async () => {
    const res = await fetch("/api/chat", { method: "POST" });
    const data = await res.json();
    if (data.session) {
      router.push(`/chat/${data.session.id}`);
    }
  };

  const statCards = [
    {
      label: "Total Chat",
      value: stats.totalChats,
      icon: MessageSquare,
      iconBg: "bg-[#F3E8FF]",
      iconColor: "text-[#7B2D8E]",
    },
    {
      label: "Dokumen di KB",
      value: stats.totalDocs,
      icon: BookOpen,
      iconBg: "bg-[#EDE9FE]",
      iconColor: "text-[#6D28D9]",
    },
    {
      label: "Chat Hari Ini",
      value: stats.questionsToday,
      icon: HelpCircle,
      iconBg: "bg-[#F0FDFA]",
      iconColor: "text-[#0D9488]",
    },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Welcome Banner */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#E4D9F5]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#1A1025]">
              Selamat datang, {userName || "..."} 👋
            </h1>
            <p className="text-sm md:text-base text-[#5A4D6B] mt-1">
              Kelola aktivitas akademik Anda melalui dashboard ini.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={createNewChat}
              className="inline-flex items-center gap-2 bg-[#7B2D8E] text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#5C1A6E] transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Chat Baru
            </button>
            <Link
              href="/kb"
              className="inline-flex items-center gap-2 bg-[#F8F5FB] text-[#7B2D8E] px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#F0EAF5] transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              Jelajahi KB
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Search */}
      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8A7E9A]" />
        <input
          type="text"
          placeholder="Cari pertanyaan atau topik..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#E4D9F5] bg-white text-sm text-[#1A1025] placeholder:text-[#8A7E9A] focus:outline-none focus:ring-2 focus:ring-[#7B2D8E] focus:ring-offset-1 transition-shadow"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-[#E4D9F5] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.iconBg}`}
              >
                <card.icon className={`w-6 h-6 ${card.iconColor}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#1A1025]">
                  {card.value}
                </p>
                <p className="text-sm text-[#5A4D6B]">{card.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Sessions */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#E4D9F5]">
        <div className="flex items-center justify-between p-5 md:p-6 border-b border-[#E4D9F5]">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#7B2D8E]" />
            <h2 className="text-lg font-semibold text-[#1A1025]">
              Chat Terbaru
            </h2>
          </div>
          <Link
            href="/chat"
            className="text-sm text-[#7B2D8E] hover:text-[#5C1A6E] font-medium flex items-center gap-1 transition-colors"
          >
            Lihat Semua <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="divide-y divide-[#E4D9F5]">
          {sessions.length === 0 ? (
            <div className="p-8 md:p-12 text-center">
              <Sparkles className="w-10 h-10 mx-auto mb-3 text-[#8A7E9A] opacity-40" />
              <p className="text-[#5A4D6B] font-medium">
                Belum ada chat. Mulai percakapan baru!
              </p>
              <button
                onClick={createNewChat}
                className="inline-block mt-3 text-sm text-[#7B2D8E] hover:text-[#5C1A6E] font-medium transition-colors"
              >
                Mulai Chat →
              </button>
            </div>
          ) : (
            sessions.map((s) => (
              <Link
                key={s.id}
                href={`/chat/${s.id}`}
                className="flex items-center justify-between p-4 md:px-6 hover:bg-[#F8F5FB] transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm text-[#1A1025] truncate">
                    {s.title || "Chat Baru"}
                  </p>
                  <p className="text-xs text-[#8A7E9A] mt-0.5">
                    {timeAgo(s.created_at)}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8A7E9A] flex-shrink-0 ml-3" />
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
