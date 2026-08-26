import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createServiceClient } from "@/lib/supabase";
import { getUserFromRequest } from "@/lib/auth";

const COLS = "id, npm, name, role, created_at";

async function requireAdmin() {
  const user = await getUserFromRequest();
  if (!user || user.role !== "admin") return null;
  return user;
}

// GET /api/admin/users — list all users
export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("users")
    .select(COLS)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ users: data });
}

// POST /api/admin/users — create a user
export async function POST(req: NextRequest) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const { npm, name, password, role } = await req.json();
  if (!/^\d{8}$/.test(String(npm ?? ""))) {
    return NextResponse.json({ error: "NPM harus 8 digit angka" }, { status: 400 });
  }
  if (!name?.trim()) {
    return NextResponse.json({ error: "Nama wajib diisi" }, { status: 400 });
  }
  if (!password || password.length < 6) {
    return NextResponse.json({ error: "Password minimal 6 karakter" }, { status: 400 });
  }
  if (!["student", "admin"].includes(role)) {
    return NextResponse.json({ error: "Peran tidak valid" }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("users")
    .insert({
      npm,
      name: name.trim(),
      role,
      password_hash: await bcrypt.hash(password, 10),
    })
    .select(COLS)
    .single();

  if (error) {
    const dup = error.code === "23505";
    return NextResponse.json(
      { error: dup ? "NPM sudah terdaftar" : error.message },
      { status: dup ? 409 : 500 }
    );
  }
  return NextResponse.json({ user: data });
}

// PATCH /api/admin/users — update name / npm / role / password
export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const { user_id, npm, name, role, password } = await req.json();
  if (!user_id) {
    return NextResponse.json({ error: "user_id required" }, { status: 400 });
  }

  const patch: Record<string, string> = {};
  if (npm !== undefined) {
    if (!/^\d{8}$/.test(String(npm))) {
      return NextResponse.json({ error: "NPM harus 8 digit angka" }, { status: 400 });
    }
    patch.npm = npm;
  }
  if (name !== undefined) {
    if (!name.trim()) {
      return NextResponse.json({ error: "Nama wajib diisi" }, { status: 400 });
    }
    patch.name = name.trim();
  }
  if (role !== undefined) {
    if (!["student", "admin"].includes(role)) {
      return NextResponse.json({ error: "Peran tidak valid" }, { status: 400 });
    }
    // jangan biarkan admin menurunkan perannya sendiri lalu terkunci di luar
    if (user_id === admin.id && role !== "admin") {
      return NextResponse.json(
        { error: "Tidak bisa menurunkan peran akun sendiri" },
        { status: 400 }
      );
    }
    patch.role = role;
  }
  if (password) {
    if (password.length < 6) {
      return NextResponse.json({ error: "Password minimal 6 karakter" }, { status: 400 });
    }
    patch.password_hash = await bcrypt.hash(password, 10);
  }
  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "Tidak ada perubahan" }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("users")
    .update(patch)
    .eq("id", user_id)
    .select(COLS)
    .single();

  if (error) {
    const dup = error.code === "23505";
    return NextResponse.json(
      { error: dup ? "NPM sudah dipakai akun lain" : error.message },
      { status: dup ? 409 : 500 }
    );
  }
  return NextResponse.json({ user: data });
}

// DELETE /api/admin/users — delete a user
export async function DELETE(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const { user_id } = await req.json();
  if (!user_id) {
    return NextResponse.json({ error: "user_id required" }, { status: 400 });
  }
  if (user_id === admin.id) {
    return NextResponse.json({ error: "Tidak bisa menghapus akun sendiri" }, { status: 400 });
  }

  const supabase = createServiceClient();

  // hapus jejak chat lebih dulu (tidak ada ON DELETE CASCADE)
  const { data: sessions } = await supabase
    .from("chat_sessions")
    .select("id")
    .eq("user_id", user_id);

  if (sessions && sessions.length > 0) {
    const sessionIds = sessions.map((s) => s.id);
    await supabase.from("chat_messages").delete().in("session_id", sessionIds);
    await supabase.from("chat_sessions").delete().eq("user_id", user_id);
  }
  await supabase.from("analytics").delete().eq("user_id", user_id);

  const { error } = await supabase.from("users").delete().eq("id", user_id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
