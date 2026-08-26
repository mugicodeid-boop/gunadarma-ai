import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { getUserFromRequest } from "@/lib/auth";
import fs from "fs";
import path from "path";

/** Sumber data nyata, dihitung dari field `source` pada data/chunks/*.json. */
function scanSources() {
  const dir = path.join(process.cwd(), "data", "chunks");
  const counts = new Map<string, number>();
  if (!fs.existsSync(dir)) return [];

  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    let rows: { source?: string }[];
    try {
      rows = JSON.parse(fs.readFileSync(path.join(dir, file), "utf-8"));
    } catch {
      continue;
    }
    for (const row of rows) {
      // Kelompokkan per host supaya path yang berbeda tidak terhitung terpisah.
      let host = "lainnya";
      try {
        host = new URL(row.source || "").hostname.replace(/^www\./, "");
      } catch {
        host = "lainnya";
      }
      counts.set(host, (counts.get(host) || 0) + 1);
    }
  }

  const labels: Record<string, { name: string; status: string; note: string }> = {
    "baak.gunadarma.ac.id": {
      name: "BAAK Online",
      status: "manual",
      note: "Prosedur akademik, jadwal, pengumuman. Dilindungi Cloudflare, diambil manual.",
    },
    "studentsite.gunadarma.ac.id": {
      name: "StudentSite",
      status: "aktif",
      note: "Panduan layanan mandiri mahasiswa. Disinkronkan berkala.",
    },
    "gunadarma.ac.id": {
      name: "Website Resmi",
      status: "manual",
      note: "Profil kampus, program studi, fasilitas, kontak.",
    },
    "id.wikipedia.org": {
      name: "Wikipedia (pelengkap)",
      status: "referensi",
      note: "Data historis dan profil umum sebagai pelengkap dokumen resmi.",
    },
    "vm.lepkom.gunadarma.ac.id": {
      name: "Lepkom Mandiri Berbasis Virtual",
      status: "manual",
      note: "Kursus komputer, tingkat dan materi, jadwal pengulangan, kelulusan, sertifikat kursus.",
    },
    "lsp.gunadarma.ac.id": {
      name: "Lembaga Sertifikasi Profesi (LSP)",
      status: "manual",
      note: "Skema sertifikasi kompetensi, asesor, tempat uji kompetensi, prosedur APL01.",
    },
    "aptitude.gunadarma.ac.id": {
      name: "Aptitude Test",
      status: "manual",
      note: "Prasyarat sidang skripsi, alur pendaftaran, daftar ulang, sertifikat hasil tes.",
    },
    "library.gunadarma.ac.id": {
      name: "Perpustakaan UG",
      status: "manual",
      note: "Koleksi pustaka, e-paper skripsi dan tesis, jam layanan, surat bebas perpustakaan.",
    },
  };

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([host, chunks]) => ({
      host,
      chunks,
      name: labels[host]?.name || host,
      status: labels[host]?.status || "referensi",
      note: labels[host]?.note || "",
    }));
}

export async function GET() {
  const user = await getUserFromRequest();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const supabase = createServiceClient();
  const head = { count: "exact" as const, head: true };

  const [logsRes, docsRes, chunksRes] = await Promise.all([
    supabase
      .from("analytics")
      .select("query, created_at")
      .or("query.like.[AUTO-SYNC]%,query.like.[AUTO-DELETE]%")
      .order("created_at", { ascending: false })
      .limit(15),
    supabase.from("documents").select("id", head),
    supabase.from("chunks").select("id", head),
  ]);

  const logs = logsRes.data || [];
  const syncLogs = logs.filter((l) => l.query?.startsWith("[AUTO-SYNC]"));

  return NextResponse.json({
    lastSync: syncLogs[0]?.created_at || null,
    recentSyncs: logs.map((log) => ({
      message: log.query.replace(/^\[(AUTO-SYNC|AUTO-DELETE)\] /, ""),
      kind: log.query.startsWith("[AUTO-DELETE]") ? "delete" : "sync",
      timestamp: log.created_at,
    })),
    totalDocuments: docsRes.count || 0,
    totalChunks: chunksRes.count || 0,
    sources: scanSources(),
  });
}
