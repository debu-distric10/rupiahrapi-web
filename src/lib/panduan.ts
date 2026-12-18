import fs from "node:fs";
import path from "node:path";

export interface BabPanduan {
  slug: string;
  judul: string;
  ringkasan: string;
  urutan: number;
  isi: string;
}

export interface BabDetail extends BabPanduan {
  sebelumnya: BabPanduan | null;
  berikutnya: BabPanduan | null;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "panduan");

function parseFrontMatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { meta: {}, body: normalized };
  }
  const end = normalized.indexOf("\n---\n", 4);
  if (end === -1) {
    return { meta: {}, body: normalized };
  }
  const header = normalized.slice(4, end);
  const body = normalized.slice(end + 5).trimStart();
  const meta: Record<string, string> = {};
  for (const line of header.split("\n")) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const val = line.slice(colon + 1).trim();
    if (key) meta[key] = val;
  }
  return { meta, body };
}

function loadFile(filename: string): BabPanduan {
  const full = path.join(CONTENT_DIR, filename);
  const raw = fs.readFileSync(full, "utf8");
  const { meta, body } = parseFrontMatter(raw);
  const slug = filename.replace(/\.md$/i, "");
  return {
    slug,
    judul: meta.judul || slug,
    ringkasan: meta.ringkasan || "",
    urutan: Number.parseInt(meta.urutan ?? "999", 10),
    isi: body,
  };
}

/** Seluruh bab panduan utama (urutan 1..20), urut sesuai perjalanan pengguna. */
export function semuaBab(): BabPanduan[] {
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => /^\d{2}-.*\.md$/i.test(f) && !f.startsWith("00-"));
  return files.map(loadFile).sort((a, b) => a.urutan - b.urutan);
}

/** Membaca satu bab panduan beserta tautan bab sebelum & sesudahnya. */
export function bacaBab(slug: string): BabDetail | null {
  const daftar = semuaBab();
  const idx = daftar.findIndex((b) => b.slug === slug);
  if (idx === -1) return null;
  return {
    ...daftar[idx],
    sebelumnya: idx > 0 ? daftar[idx - 1] : null,
    berikutnya: idx < daftar.length - 1 ? daftar[idx + 1] : null,
  };
}

/** Membaca Bab 00: "Masalah yang Diselesaikan RupiahRapi". */
export function bacaMasalah(): BabPanduan {
  return loadFile("00-masalah-yang-diselesaikan.md");
}

/** Mengubah tautan relatif berkas .md di dokumen menjadi rute website. */
export function petakanTautanPanduan(href: string): string {
  const trimmed = href.trim();
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  if (trimmed === "README.md") return "/panduan";
  if (trimmed === "00-masalah-yang-diselesaikan.md") return "/masalah";
  if (/^\d{2}-[a-z0-9-]+\.md$/i.test(trimmed)) {
    return `/panduan/${trimmed.replace(/\.md$/i, "")}`;
  }
  return trimmed;
}

/** Mengubah jalur gambar relatif `gambar/xxx.png` menjadi `/panduan/xxx.png`. */
export function petakanGambarPanduan(src: string): string {
  const trimmed = src.trim();
  if (trimmed.startsWith("gambar/")) {
    return `/panduan/${trimmed.slice("gambar/".length)}`;
  }
  return trimmed;
}
