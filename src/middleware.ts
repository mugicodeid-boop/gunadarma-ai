import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "gunadarma-ai-secret-key-2026"
);

const protectedPaths = ["/dashboard", "/chat", "/kb", "/kelola"];
const adminOnlyPaths = ["/kelola"];
const protectedApiPaths = ["/api/chat", "/api/admin", "/api/rag"];
const adminOnlyApiPaths = ["/api/admin"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const needsAuth =
    protectedPaths.some((p) => pathname.startsWith(p)) ||
    protectedApiPaths.some((p) => pathname.startsWith(p));

  if (!needsAuth) return NextResponse.next();

  const token = req.cookies.get("gunadarma_session")?.value;

  if (!token) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const role = (payload as Record<string, unknown>).role as string;

    // Admin-only check
    const isAdminPath =
      adminOnlyPaths.some((p) => pathname.startsWith(p)) ||
      adminOnlyApiPaths.some((p) => pathname.startsWith(p));

    if (isAdminPath && role !== "admin") {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json(
          { error: "Forbidden: admin only" },
          { status: 403 }
        );
      }
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  } catch {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/chat/:path*",
    "/kb/:path*",
    "/kelola/:path*",
    "/api/chat/:path*",
    "/api/admin/:path*",
    "/api/rag/:path*",
  ],
};
