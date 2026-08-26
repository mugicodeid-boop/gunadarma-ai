"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  BookOpen,
  LogOut,
  Menu,
  X,
  HelpCircle,
  BarChart3,
  FileText,
  Users,
  Database,
} from "lucide-react";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/chat": "Chat",
  "/kb": "Knowledge Base",
  "/kelola": "Ringkasan Pengelolaan",
  "/kelola/dokumen": "Dokumen dan Knowledge Base",
  "/kelola/pengguna": "Pengguna",
  "/kelola/analitik": "Analitik",
  "/kelola/panduan": "Panduan Sistem",
};

const mainNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/chat", label: "Chat", icon: MessageSquare },
  { href: "/kb", label: "Knowledge Base", icon: BookOpen },
];

// Urutan sengaja: ringkasan dulu, lalu isi knowledge base (dokumen sudah
// mencakup impor massal dan sumber data), lalu orang, lalu pengukuran.
const manageNav = [
  { href: "/kelola", label: "Ringkasan", icon: BarChart3 },
  { href: "/kelola/dokumen", label: "Dokumen", icon: FileText },
  { href: "/kelola/pengguna", label: "Pengguna", icon: Users },
  { href: "/kelola/analitik", label: "Analitik", icon: Database },
  { href: "/kelola/panduan", label: "Panduan", icon: HelpCircle },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user) {
          setUserName(data.user.name);
          setUserRole(data.user.role);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  const isAdmin = userRole === "admin";

  const pageTitle =
    pageTitles[pathname] ||
    (pathname.startsWith("/chat/") ? "Chat" : "Gunadarma AI");

  const navLink = (item: { href: string; label: string; icon: React.ElementType }) => {
    // Ringkasan hanya aktif pada path persis, supaya tidak ikut menyala
    // saat berada di sub-halaman /kelola/*.
    const active =
      item.href === "/kelola"
        ? pathname === "/kelola"
        : pathname === item.href || pathname.startsWith(item.href + "/");
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setSidebarOpen(false)}
        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
          active
            ? "bg-[#7B2D8E] text-white shadow-sm"
            : "text-[#5A4D6B] hover:bg-[#F8F5FB] hover:text-[#1A1025]"
        }`}
      >
        <item.icon className="w-5 h-5 flex-shrink-0" />
        {item.label}
      </Link>
    );
  };

  return (
    <div className="h-screen bg-[#F8F5FB] flex overflow-hidden">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E4D9F5] flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:z-auto lg:h-screen ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 flex items-center gap-2.5 px-5 border-b border-[#E4D9F5] flex-shrink-0">
          <div className="w-8 h-8 bg-[#7B2D8E] rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-[#7B2D8E]">Gunadarma AI</span>
          <button
            className="ml-auto lg:hidden p-1 rounded-lg hover:bg-[#F8F5FB] transition-colors"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5 text-[#5A4D6B]" />
          </button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {isAdmin && (
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#8A7E9A]">
              Utama
            </p>
          )}
          {mainNav.map(navLink)}

          {isAdmin && (
            <>
              <p className="px-3 pt-5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#8A7E9A]">
                Pengelolaan
              </p>
              {manageNav.map(navLink)}
            </>
          )}
        </nav>

        <div className="border-t border-[#E4D9F5] p-4 flex-shrink-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-[#F8F5FB] rounded-full flex items-center justify-center border border-[#E4D9F5]">
              <span className="text-sm font-semibold text-[#7B2D8E]">
                {userName.charAt(0).toUpperCase() || "?"}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#1A1025] truncate">{userName}</p>
              <p className="text-xs text-[#8A7E9A]">
                {userRole === "admin" ? "Administrator" : "Mahasiswa"}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-[#8A7E9A] hover:text-red-500 transition-colors w-full px-3 py-2 rounded-xl hover:bg-red-50"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 h-screen">
        <header className="h-16 bg-white border-b border-[#E4D9F5] flex items-center px-4 lg:px-8 flex-shrink-0">
          <button
            className="lg:hidden mr-4 p-1.5 rounded-lg hover:bg-[#F8F5FB] transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6 text-[#5A4D6B]" />
          </button>
          <h2 className="text-lg font-semibold text-[#1A1025]">{pageTitle}</h2>
        </header>
        <main
          className={`flex-1 min-h-0 ${
            // halaman chat mengatur tinggi & scroll sendiri, jangan dibungkus lagi
            pathname.startsWith("/chat/") ? "" : "p-4 lg:p-8 overflow-y-auto"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
