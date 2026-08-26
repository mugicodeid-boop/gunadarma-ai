import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createServiceClient } from "@/lib/supabase";
import { signToken, COOKIE_NAME } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { npm, password } = await req.json();

    if (!npm || !password) {
      return NextResponse.json(
        { error: "NPM dan password wajib diisi" },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("npm", npm)
      .single();

    if (error || !user) {
      return NextResponse.json(
        { error: "NPM atau password salah" },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return NextResponse.json(
        { error: "NPM atau password salah" },
        { status: 401 }
      );
    }

    const token = await signToken({
      id: user.id,
      npm: user.npm,
      name: user.name,
      role: user.role,
    });

    const response = NextResponse.json({
      user: { id: user.id, npm: user.npm, name: user.name, role: user.role },
    });

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
