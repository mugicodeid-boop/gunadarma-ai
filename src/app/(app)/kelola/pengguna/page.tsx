"use client";

import { useState, useEffect, useRef } from "react";
import { Search, MoreVertical, Pencil, Trash2, KeyRound, UserPlus, X } from "lucide-react";

interface UserRow {
  id: string;
  npm: string;
  name: string;
  role: string;
  created_at: string;
}

const ROLE_LABEL: Record<string, string> = {
  student: "Mahasiswa",
  admin: "Administrator",
};

export default function PenggunaPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [dialog, setDialog] = useState<
    | null
    | { mode: "create" }
    | { mode: "edit"; user: UserRow }
    | { mode: "password"; user: UserRow }
    | { mode: "delete"; user: UserRow }
  >(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal memuat pengguna");
      setUsers(data.users || []);
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal memuat pengguna");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // tutup menu titik tiga saat klik di luar
  useEffect(() => {
    if (!menuFor) return;
    const close = () => setMenuFor(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [menuFor]);

  const filtered = users.filter(
    (u) => u.name.toLowerCase().includes(q.toLowerCase()) || u.npm.includes(q)
  );
  const admins = users.filter((u) => u.role === "admin").length;
  const students = users.length - admins;

  return (
    <div className="space-y-6">
      <p className="text-sm text-[#5A4D6B] max-w-2xl">
        Daftar akun terdaftar. Peran mahasiswa hanya dapat mengakses chat dan
        knowledge base, peran administrator dapat mengelola seluruh sistem. Saat
        ini ada {students} mahasiswa dan {admins} administrator.
      </p>

      {/* tanpa overflow-hidden: dropdown titik tiga tidak boleh terklip kartu */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#E4D9F5]">
        <div className="p-4 border-b border-[#E4D9F5] flex items-center justify-between gap-3 flex-wrap">
          <h2 className="font-semibold text-[#1A1025]">Akun ({filtered.length})</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8A7E9A]" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari nama atau NPM..."
                className="pl-9 pr-4 py-2 rounded-lg border border-[#E4D9F5] text-sm w-40 sm:w-56"
              />
            </div>
            <button
              onClick={() => setDialog({ mode: "create" })}
              className="flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg bg-[#7B2D8E] text-white hover:bg-[#6A2679] transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              <span className="hidden sm:inline">Tambah</span>
            </button>
          </div>
        </div>

        {error && (
          <p className="px-4 py-3 text-sm text-red-600 bg-red-50 border-b border-red-100">
            {error}
          </p>
        )}

        <div className="divide-y divide-[#E4D9F5] [&>*:last-child]:rounded-b-2xl">
          {filtered.map((u) => (
            <div
              key={u.id}
              // baris yang menunya terbuka harus menumpuk di atas baris berikutnya
              className={`flex items-center justify-between p-4 hover:bg-[#F8F5FB] transition-colors ${
                menuFor === u.id ? "relative z-30" : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm text-[#1A1025]">
                  {u.name}
                  <span
                    className={`ml-2 text-[11px] font-normal px-2 py-0.5 rounded-full ${
                      u.role === "admin"
                        ? "bg-[#F3E8FF] text-[#7B2D8E]"
                        : "bg-[#F8F5FB] text-[#5A4D6B]"
                    }`}
                  >
                    {ROLE_LABEL[u.role] ?? u.role}
                  </span>
                </p>
                <p className="text-xs text-[#8A7E9A]">
                  NPM {u.npm} · terdaftar{" "}
                  {new Date(u.created_at).toLocaleDateString("id-ID")}
                </p>
              </div>

              <div className="relative ml-4 flex-shrink-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuFor(menuFor === u.id ? null : u.id);
                  }}
                  className="p-2 rounded-lg hover:bg-[#F3E8FF] text-[#5A4D6B] transition-colors"
                  aria-label={`Aksi untuk ${u.name}`}
                  aria-haspopup="menu"
                  aria-expanded={menuFor === u.id}
                >
                  <MoreVertical className="w-4 h-4" />
                </button>

                {menuFor === u.id && (
                  <div
                    role="menu"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 top-full mt-1 w-52 bg-white rounded-xl shadow-lg border border-[#E4D9F5] py-1 z-20"
                  >
                    <MenuItem
                      icon={<Pencil className="w-4 h-4" />}
                      label="Edit data akun"
                      onClick={() => {
                        setMenuFor(null);
                        setDialog({ mode: "edit", user: u });
                      }}
                    />
                    <MenuItem
                      icon={<KeyRound className="w-4 h-4" />}
                      label="Ubah kata sandi"
                      onClick={() => {
                        setMenuFor(null);
                        setDialog({ mode: "password", user: u });
                      }}
                    />
                    <MenuItem
                      icon={<Trash2 className="w-4 h-4" />}
                      label="Hapus akun"
                      danger
                      onClick={() => {
                        setMenuFor(null);
                        setDialog({ mode: "delete", user: u });
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}

          {!loading && filtered.length === 0 && (
            <p className="p-8 text-center text-sm text-[#8A7E9A]">
              {q ? "Tidak ditemukan." : "Belum ada pengguna."}
            </p>
          )}
          {loading && (
            <p className="p-8 text-center text-sm text-[#8A7E9A]">Memuat...</p>
          )}
        </div>
      </div>

      {dialog?.mode === "create" && (
        <UserFormModal onClose={() => setDialog(null)} onDone={load} />
      )}
      {dialog?.mode === "edit" && (
        <UserFormModal user={dialog.user} onClose={() => setDialog(null)} onDone={load} />
      )}
      {dialog?.mode === "password" && (
        <PasswordModal user={dialog.user} onClose={() => setDialog(null)} />
      )}
      {dialog?.mode === "delete" && (
        <DeleteModal user={dialog.user} onClose={() => setDialog(null)} onDone={load} />
      )}
    </div>
  );
}

function MenuItem({
  icon,
  label,
  onClick,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      role="menuitem"
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm text-left transition-colors ${
        danger
          ? "text-red-600 hover:bg-red-50"
          : "text-[#1A1025] hover:bg-[#F8F5FB]"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function Modal({
  title,
  desc,
  onClose,
  children,
}: {
  title: string;
  desc?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="backdrop:bg-black/40 bg-transparent p-0 max-w-none max-h-none w-full h-full open:flex items-center justify-center"
    >
      <div className="bg-white rounded-2xl shadow-xl border border-[#E4D9F5] w-full max-w-md m-4 overflow-hidden">
        <div className="flex items-start justify-between gap-4 p-5 border-b border-[#E4D9F5]">
          <div>
            <h3 className="font-semibold text-[#1A1025]">{title}</h3>
            {desc && <p className="text-xs text-[#8A7E9A] mt-1">{desc}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-[#F8F5FB] text-[#8A7E9A]"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </dialog>
  );
}

const inputCls =
  "w-full px-3 py-2 rounded-lg border border-[#E4D9F5] text-sm focus:outline-none focus:border-[#9333EA]";
const labelCls = "block text-xs font-medium text-[#5A4D6B] mb-1.5";

function Buttons({
  busy,
  onClose,
  label,
  danger,
}: {
  busy: boolean;
  onClose: () => void;
  label: string;
  danger?: boolean;
}) {
  return (
    <div className="flex justify-end gap-2 pt-2">
      <button
        type="button"
        onClick={onClose}
        className="px-4 py-2 rounded-lg text-sm text-[#5A4D6B] hover:bg-[#F8F5FB] transition-colors"
      >
        Batal
      </button>
      <button
        type="submit"
        disabled={busy}
        className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors disabled:opacity-60 ${
          danger ? "bg-red-600 hover:bg-red-700" : "bg-[#7B2D8E] hover:bg-[#6A2679]"
        }`}
      >
        {busy ? "Menyimpan..." : label}
      </button>
    </div>
  );
}

function UserFormModal({
  user,
  onClose,
  onDone,
}: {
  user?: UserRow;
  onClose: () => void;
  onDone: () => void;
}) {
  const editing = !!user;
  const [npm, setNpm] = useState(user?.npm ?? "");
  const [name, setName] = useState(user?.name ?? "");
  const [role, setRole] = useState(user?.role ?? "student");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const res = await fetch("/api/admin/users", {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        editing ? { user_id: user!.id, npm, name, role } : { npm, name, role, password }
      ),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setErr(data.error || "Gagal menyimpan");
    onDone();
    onClose();
  };

  return (
    <Modal
      title={editing ? "Edit data akun" : "Tambah pengguna"}
      desc={editing ? `NPM ${user!.npm}` : "Akun baru dapat langsung digunakan untuk masuk."}
      onClose={onClose}
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className={labelCls} htmlFor="npm">
            NPM
          </label>
          <input
            id="npm"
            className={inputCls}
            value={npm}
            onChange={(e) => setNpm(e.target.value.replace(/\D/g, "").slice(0, 8))}
            placeholder="10122547"
            inputMode="numeric"
            required
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="nama">
            Nama lengkap
          </label>
          <input
            id="nama"
            className={inputCls}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Mugi"
            required
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="peran">
            Peran
          </label>
          <select
            id="peran"
            className={inputCls}
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Mahasiswa</option>
            <option value="admin">Administrator</option>
          </select>
        </div>
        {!editing && (
          <div>
            <label className={labelCls} htmlFor="pw">
              Kata sandi
            </label>
            <input
              id="pw"
              type="password"
              className={inputCls}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              minLength={6}
              required
            />
          </div>
        )}
        {err && <p className="text-sm text-red-600">{err}</p>}
        <Buttons busy={busy} onClose={onClose} label={editing ? "Simpan" : "Tambah"} />
      </form>
    </Modal>
  );
}

function PasswordModal({ user, onClose }: { user: UserRow; onClose: () => void }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: user.id, password }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setErr(data.error || "Gagal menyimpan");
    setOk(true);
  };

  return (
    <Modal title="Ubah kata sandi" desc={`${user.name} · NPM ${user.npm}`} onClose={onClose}>
      {ok ? (
        <div className="space-y-4">
          <p className="text-sm text-[#5A4D6B]">
            Kata sandi berhasil diubah. Berikan kata sandi berikut ke pengguna.
          </p>
          <p className="font-mono text-sm bg-[#F8F5FB] border border-[#E4D9F5] rounded-lg px-3 py-2 select-all">
            {password}
          </p>
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-[#7B2D8E] hover:bg-[#6A2679]"
            >
              Selesai
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className={labelCls} htmlFor="pwbaru">
              Kata sandi baru
            </label>
            <input
              id="pwbaru"
              type="text"
              className={inputCls}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              minLength={6}
              required
            />
          </div>
          {err && <p className="text-sm text-red-600">{err}</p>}
          <Buttons busy={busy} onClose={onClose} label="Ubah" />
        </form>
      )}
    </Modal>
  );
}

function DeleteModal({
  user,
  onClose,
  onDone,
}: {
  user: UserRow;
  onClose: () => void;
  onDone: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const res = await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: user.id }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setErr(data.error || "Gagal menghapus");
    onDone();
    onClose();
  };

  return (
    <Modal title="Hapus akun" desc={`${user.name} · NPM ${user.npm}`} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <p className="text-sm text-[#5A4D6B]">
          Akun ini akan dihapus permanen beserta seluruh riwayat chat dan catatan
          aktivitasnya. Tindakan ini tidak dapat dibatalkan.
        </p>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <Buttons busy={busy} onClose={onClose} label="Hapus" danger />
      </form>
    </Modal>
  );
}
