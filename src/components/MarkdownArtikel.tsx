import Link from "next/link";
import type { ReactNode } from "react";
import { aset } from "@/lib/situs";
import {
  petakanGambarPanduan,
  petakanTautanPanduan,
} from "@/lib/panduan";
import styles from "./markdown.module.css";

interface Props {
  markdown: string;
  /** Hapus heading # pertama karena sudah ditampilkan di kepala halaman. */
  lewatiH1Pertama?: boolean;
  /** Hapus baris navigasi paling bawah ("**Sebelumnya:** ...") karena sudah ada kartu navigasi web. */
  lewatiNavBawah?: boolean;
}

type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "hr" }
  | { type: "img"; alt: string; src: string }
  | { type: "quote"; lines: string[] }
  | { type: "code"; content: string }
  | { type: "ul"; items: ListItem[] }
  | { type: "ol"; items: ListItem[] }
  | { type: "table"; headers: string[]; rows: string[][] };

interface ListItem {
  text: string;
  subItems: string[];
}

function parseBlocks(
  raw: string,
  lewatiH1Pertama: boolean,
  lewatiNavBawah: boolean,
): Block[] {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  let skippedH1 = false;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Lewati H1 pertama (judul sudah ada di header halaman).
    if (lewatiH1Pertama && !skippedH1 && /^#\s+/.test(trimmed)) {
      skippedH1 = true;
      i++;
      continue;
    }

    // Lewati baris navigasi footer markdown ("**Sebelumnya:** ..." atau "**Berikutnya:** ..." atau "**Kembali ke:** ...").
    if (
      lewatiNavBawah &&
      /^\*\*(Sebelumnya|Berikutnya|Kembali ke):\*\*/.test(trimmed)
    ) {
      if (blocks.length > 0 && blocks[blocks.length - 1].type === "hr") {
        blocks.pop();
      }
      i++;
      continue;
    }

    // Garis pemisah
    if (/^---+$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Blok kode ```
    if (trimmed.startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: "code", content: codeLines.join("\n") });
      continue;
    }

    // Heading ## / ###
    if (/^###\s+/.test(trimmed)) {
      blocks.push({ type: "h3", text: trimmed.replace(/^###\s+/, "") });
      i++;
      continue;
    }
    if (/^##\s+/.test(trimmed)) {
      blocks.push({ type: "h2", text: trimmed.replace(/^##\s+/, "") });
      i++;
      continue;
    }

    // Gambar tunggal ![alt](src)
    const imgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
    if (imgMatch) {
      blocks.push({ type: "img", alt: imgMatch[1], src: imgMatch[2] });
      i++;
      continue;
    }

    // Blockquote >
    if (trimmed.startsWith("> ")) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        qLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push({ type: "quote", lines: qLines });
      continue;
    }

    // Tabel Markdown (baris header | ... | diikuti separator |---|)
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|?$/.test(lines[i + 1].trim())
    ) {
      const splitRow = (r: string) =>
        r
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
      const headers = splitRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    // Daftar bernomor (termasuk sub-daftar berindentasi "- ")
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: ListItem[] = [];
      while (i < lines.length) {
        const cur = lines[i];
        const curTrim = cur.trim();
        if (/^\d+\.\s+/.test(curTrim) && !cur.startsWith("  ")) {
          items.push({
            text: curTrim.replace(/^\d+\.\s+/, ""),
            subItems: [],
          });
          i++;
        } else if (/^\s{2,}[-*]\s+/.test(cur) && items.length > 0) {
          items[items.length - 1].subItems.push(
            curTrim.replace(/^[-*]\s+/, ""),
          );
          i++;
        } else if (/^\s{2,}\S/.test(cur) && items.length > 0) {
          items[items.length - 1].text += ` ${curTrim}`;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Daftar tak berurut (- atau *)
    if (/^[-*]\s+/.test(trimmed) && !line.startsWith("  ")) {
      const items: ListItem[] = [];
      while (i < lines.length) {
        const cur = lines[i];
        const curTrim = cur.trim();
        if (/^[-*]\s+/.test(curTrim) && !cur.startsWith("  ")) {
          items.push({
            text: curTrim.replace(/^[-*]\s+/, ""),
            subItems: [],
          });
          i++;
        } else if (/^\s{2,}[-*]\s+/.test(cur) && items.length > 0) {
          items[items.length - 1].subItems.push(
            curTrim.replace(/^[-*]\s+/, ""),
          );
          i++;
        } else if (/^\s{2,}\S/.test(cur) && items.length > 0) {
          items[items.length - 1].text += ` ${curTrim}`;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Paragraf biasa (gabungkan baris berdekatan hingga baris kosong atau blok baru)
    const pLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        /^#{1,3}\s+/.test(cur) ||
        /^---+$/.test(cur) ||
        cur.startsWith("```") ||
        cur.startsWith("> ") ||
        /^!\[/.test(cur) ||
        /^\d+\.\s+/.test(cur) ||
        /^[-*]\s+/.test(cur) ||
        cur.startsWith("|")
      ) {
        break;
      }
      pLines.push(cur);
      i++;
    }
    if (pLines.length > 0) {
      blocks.push({ type: "p", text: pLines.join(" ") });
    } else {
      i++;
    }
  }

  return blocks;
}

/** Merender gaya inline: tautan, `code`, **bold**, dan *italic*. */
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenRe =
    /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }
    const tok = match[0];
    if (tok.startsWith("[")) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
      if (m) {
        const label = m[1];
        const mapped = petakanTautanPanduan(m[2]);
        if (mapped.startsWith("/")) {
          nodes.push(
            <Link key={key++} href={mapped}>
              {renderInline(label)}
            </Link>,
          );
        } else {
          nodes.push(
            <a key={key++} href={mapped} rel="noopener">
              {renderInline(label)}
            </a>,
          );
        }
      }
    } else if (tok.startsWith("`")) {
      nodes.push(<code key={key++}>{tok.slice(1, -1)}</code>);
    } else if (tok.startsWith("**")) {
      nodes.push(
        <strong key={key++}>{renderInline(tok.slice(2, -2))}</strong>,
      );
    } else if (tok.startsWith("*")) {
      nodes.push(<em key={key++}>{renderInline(tok.slice(1, -1))}</em>);
    }
    last = match.index + tok.length;
  }

  if (last < text.length) {
    nodes.push(text.slice(last));
  }
  return nodes;
}

export function MarkdownArtikel({
  markdown,
  lewatiH1Pertama = true,
  lewatiNavBawah = true,
}: Props) {
  const blocks = parseBlocks(markdown, lewatiH1Pertama, lewatiNavBawah);

  return (
    <div className={styles.body}>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "h2":
            return <h2 key={idx}>{renderInline(block.text)}</h2>;
          case "h3":
            return <h3 key={idx}>{renderInline(block.text)}</h3>;
          case "p":
            return <p key={idx}>{renderInline(block.text)}</p>;
          case "hr":
            return <hr key={idx} />;
          case "code":
            return (
              <pre key={idx}>
                <code>{block.content}</code>
              </pre>
            );
          case "quote":
            return (
              <blockquote key={idx}>
                {block.lines.map((l, j) => (
                  <p key={j}>{renderInline(l)}</p>
                ))}
              </blockquote>
            );
          case "img": {
            const imgPath = aset(petakanGambarPanduan(block.src));
            return (
              <figure key={idx} className={styles.figure}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgPath}
                  alt={block.alt}
                  loading="lazy"
                  decoding="async"
                />
                {block.alt && <figcaption>{block.alt}</figcaption>}
              </figure>
            );
          }
          case "ol":
            return (
              <ol key={idx}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    {renderInline(item.text)}
                    {item.subItems.length > 0 && (
                      <ul>
                        {item.subItems.map((sub, k) => (
                          <li key={k}>{renderInline(sub)}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            );
          case "ul":
            return (
              <ul key={idx}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    {renderInline(item.text)}
                    {item.subItems.length > 0 && (
                      <ul>
                        {item.subItems.map((sub, k) => (
                          <li key={k}>{renderInline(sub)}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={idx} className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {block.headers.map((h, j) => (
                        <th key={j}>{renderInline(h)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c}>{renderInline(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
