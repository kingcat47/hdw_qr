// 조사 결과 원문(마크다운/탭 표 혼합)을 화면에 그릴 수 있는 블록으로 바꿉니다.
// 값은 바꾸지 않고, 줄 단위로 형태(제목/표/목록/문단/출처)만 구분합니다.

export type Block =
  | { type: "heading"; level: number; text: string; id: string }
  | { type: "table"; rows: string[][] }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "para"; text: string }
  | { type: "sources"; items: Source[] };

export interface Source {
  id: string;
  url: string;
  note: string;
}

export interface FormTable {
  form: "A" | "B" | "C";
  title: string;
  models: string[];
  verdicts: string[];
  rows: string[][];
}

export interface ParsedReport {
  blocks: Block[];
  sources: Record<string, Source>;
  sourceCount: number;
  forms: FormTable[];
}

const SOURCE_RE = /^\[([A-Za-z0-9_-]+)\]\s+(https?:\/\/\S+)\s*(.*)$/;

const splitPipe = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

export function parseReport(raw: string): ParsedReport {
  const lines = raw.replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  const sources: Record<string, Source> = {};
  let headingCount = 0;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed || trimmed === "---") {
      i++;
      continue;
    }

    // 제목
    const h = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      blocks.push({
        type: "heading",
        level: h[1].length,
        text: h[2],
        id: `sec-${headingCount++}`,
      });
      i++;
      continue;
    }

    // 출처 목록 (연속된 [id] url 줄)
    if (SOURCE_RE.test(trimmed)) {
      const items: Source[] = [];
      while (i < lines.length) {
        const t = lines[i].trim();
        const m = t.match(SOURCE_RE);
        if (m) {
          let note = m[3].replace(/^—\s*/, "");
          // 설명이 다음 줄 "— ..." 로 이어지는 형식
          const next = lines[i + 1]?.trim() ?? "";
          if (!note && next.startsWith("—")) {
            note = next.replace(/^—\s*/, "");
            i++;
          }
          const src = { id: m[1], url: m[2].replace(/,$/, ""), note };
          items.push(src);
          sources[src.id] = src;
          i++;
        } else if (!t) {
          // 출처 사이 빈 줄은 건너뛰고, 다음 줄이 출처면 계속
          const nextNonEmpty = lines.slice(i).find((l) => l.trim());
          if (nextNonEmpty && SOURCE_RE.test(nextNonEmpty.trim())) i++;
          else break;
        } else break;
      }
      blocks.push({ type: "sources", items });
      continue;
    }

    // 파이프 표
    if (trimmed.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const t = lines[i].trim();
        if (!/^\|\s*:?-{3,}/.test(t)) rows.push(splitPipe(t));
        i++;
      }
      blocks.push({ type: "table", rows });
      continue;
    }

    // 탭 표
    if (line.includes("\t")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("\t")) {
        rows.push(lines[i].split("\t").map((c) => c.trim()));
        i++;
      }
      blocks.push({ type: "table", rows });
      continue;
    }

    // 목록
    if (/^[-•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-•]\s+/, ""));
        i++;
      }
      blocks.push({ type: "list", items });
      continue;
    }

    if (trimmed.startsWith(">")) {
      blocks.push({ type: "quote", text: trimmed.replace(/^>\s*/, "") });
      i++;
      continue;
    }

    blocks.push({ type: "para", text: trimmed });
    i++;
  }

  // 형태별 후보 표 찾기: "기준"으로 시작하는 표 + 가장 가까운 형태 A/B/C 제목
  const forms: FormTable[] = [];
  let currentForm: { form: "A" | "B" | "C"; title: string } | null = null;
  for (const b of blocks) {
    if (b.type === "heading") {
      const m = b.text.match(/형태\s*([ABC])/);
      if (m && b.level <= 3) currentForm = { form: m[1] as "A" | "B" | "C", title: b.text };
      else if (b.level <= 2) currentForm = null;
    }
    if (b.type === "table" && currentForm && b.rows[0]?.[0] === "기준") {
      const models = b.rows[0].slice(1);
      const verdictRow = b.rows.find((r) => r[0].replace(/\*/g, "") === "판정");
      forms.push({
        ...currentForm,
        models,
        verdicts: verdictRow ? verdictRow.slice(1) : models.map(() => ""),
        rows: b.rows,
      });
      currentForm = null;
    }
  }

  return { blocks, sources, sourceCount: Object.keys(sources).length, forms };
}

export type Confidence = "ok" | "indirect" | "unknown" | "fail" | "mixed" | "none";

// 셀 안의 표시(✅ 🟡 ❓ ❌)로 색만 정합니다. 값은 그대로 보여줍니다.
export function cellConfidence(text: string): Confidence {
  const ok = text.includes("✅");
  const ind = text.includes("🟡");
  const unk = text.includes("❓");
  const fail = text.includes("❌") || /미충족/.test(text);
  if (fail) return "fail";
  if (ok && !ind && !unk) return "ok";
  if (ind && !unk && !ok) return "indirect";
  if (unk && !ok && !ind) return "unknown";
  if (ok || ind || unk) return "mixed";
  return "none";
}

export type Verdict = "pass" | "conditional" | "hold" | "fail" | "none";

export function verdictOf(text: string): Verdict {
  const t = text.replace(/\*/g, "").trim();
  if (!t) return "none";
  if (t.startsWith("탈락")) return "fail";
  if (t.startsWith("보류")) return "hold";
  if (t.includes("조건부")) return "conditional";
  if (t.startsWith("통과")) return "pass";
  return "none";
}
