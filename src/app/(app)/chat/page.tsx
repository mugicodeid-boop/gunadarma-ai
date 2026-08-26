"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  MessageSquare,
  ArrowRight,
  Info,
  Clock,
  Trash2,
  MoreVertical,
  AlertTriangle,
} from "lucide-react";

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

function daysUntilExpiry(dateStr: string): number {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDay = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return Math.max(0, 7 - diffDay);
}

export default function ChatListPage() {
  const router = useRouter();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/chat")
      .then((r) => r.json())
      .then((data) => {
        setSessions(data.sessions || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Close menu on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setConfirmDelete(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const createNewChat = async () => {
    const res = await fetch("/api/chat", { method: "POST" });
    const data = await res.json();
    if (data.session) {
      router.push(`/chat/${data.session.id}`);
    }
  };

  const handleDelete = async (sessionId: string) => {
    setDeleting(sessionId);
    try {
      const res = await fetch(`/api/chat/${sessionId}`, { method: "DELETE" });
      if (res.ok) {
        setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      }
    } catch {
      // ignore
    } finally {
      setDeleting(null);
      setConfirmDelete(null);
      setOpenMenu(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-xl md:text-2xl font-bold text-[#1A1025]">Chat</h1>
        <button
          onClick={createNewChat}
          className="inline-flex items-center justify-center gap-2 bg-[#7B2D8E] text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#5C1A6E] transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Chat Baru
        </button>
      </div>

      {/* Auto-delete notice */}
      <div className="flex items-start gap-3 bg-[#F8F5FB] border border-[#E4D9F5] rounded-xl px-4 py-3">
        <Info className="w-5 h-5 text-[#7B2D8E] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-[#5A4D6B]">
          Riwayat chat otomatis dihapus setelah 7 hari.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-16 text-[#8A7E9A]">Memuat...</div>
      ) : sessions.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 md:p-16 text-center shadow-sm border border-[#E4D9F5]">
          <MessageSquare className="w-12 h-12 mx-auto mb-4 text-[#8A7E9A] opacity-30" />
          <h3 className="font-semibold text-[#1A1025] mb-2">
            Belum ada percakapan
          </h3>
          <p className="text-sm text-[#5A4D6B] mb-4 max-w-sm mx-auto">
            Mulai chat baru untuk bertanya tentang informasi akademik.
          </p>
          <button
            onClick={createNewChat}
            className="bg-[#7B2D8E] text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-[#5C1A6E] transition-colors shadow-sm"
          >
            Mulai Chat
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => {
            const daysLeft = daysUntilExpiry(s.created_at);
            return (
              <div
                key={s.id}
                className="bg-white rounded-xl flex items-center hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 border border-[#E4D9F5] group relative"
              >
                <Link
                  href={`/chat/${s.id}`}
                  className="flex-1 min-w-0 p-4 flex items-center justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-sm text-[#1A1025] truncate group-hover:text-[#7B2D8E] transition-colors">
                      {s.title || "Chat Baru"}
                    </h3>
                    <div className="flex items-center gap-3 mt-1.5">
                      <p className="text-xs text-[#8A7E9A] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {timeAgo(s.created_at)}
                      </p>
                      {daysLeft <= 2 && (
                        <p className="text-xs text-amber-600 flex items-center gap-1">
                          <Trash2 className="w-3 h-3" />
                          {daysLeft === 0
                            ? "Hari ini"
                            : `${daysLeft} hari lagi`}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#8A7E9A] group-hover:text-[#7B2D8E] transition-colors flex-shrink-0 ml-3" />
                </Link>

                {/* Three-dot menu */}
                <div
                  ref={openMenu === s.id ? menuRef : undefined}
                  className="relative flex-shrink-0 pr-3"
                >
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpenMenu(openMenu === s.id ? null : s.id);
                      setConfirmDelete(null);
                    }}
                    className="p-1.5 rounded-lg text-[#8A7E9A] hover:text-[#1A1025] hover:bg-[#F8F5FB] transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {openMenu === s.id && (
                    <div className="absolute right-0 top-full mt-1 z-50 w-44 bg-white rounded-xl shadow-lg border border-[#E4D9F5] py-1.5">
                      {confirmDelete === s.id ? (
                        <div className="px-3 py-2.5">
                          <p className="text-xs text-red-600 font-medium flex items-center gap-1.5 mb-2.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Hapus chat ini?
                          </p>
                          <div className="flex gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setConfirmDelete(null);
                              }}
                              className="flex-1 text-xs px-2.5 py-1.5 rounded-lg border border-[#E4D9F5] text-[#5A4D6B] hover:bg-[#F8F5FB] transition-colors"
                            >
                              Batal
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(s.id);
                              }}
                              disabled={deleting === s.id}
                              className="flex-1 text-xs px-2.5 py-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors disabled:opacity-50"
                            >
                              {deleting === s.id ? "..." : "Hapus"}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setConfirmDelete(s.id);
                          }}
                          className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
