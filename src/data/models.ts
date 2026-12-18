import { results } from "@/data/results";
import { cellConfidence, type Confidence, verdictOf, type Verdict } from "@/utils/parseReport";

// 결과 5개에 나온 모델을 하나로 모은 목록.
// aliases: 각 결과 표의 열 이름(원문 그대로) → 같은 모델로 묶기 위한 것
// image: 제조사·판매처에서 받은 사진. 없으면 형태별 일러스트(실물 아님)

export type Form = "A" | "B" | "C";

export interface ModelInfo {
  id: string;
  name: string;
  maker: string;
  form: Form;
  image?: string;
  imageNote?: string;
  aliases: Record<number, string>;
}

export const models: ModelInfo[] = [
  // ---------- 형태 A ----------
  {
    id: "srp-352v", name: "SRP-352V", maker: "BIXOLON", form: "A", image: "/models/srp-352v.png",
    imageNote: "빅솔론 SRP-350V/352V 공용 제품 페이지 사진",
    aliases: { 1: "BIXOLON SRP-352V", 2: "SRP-352V (BIXOLON)", 4: "Bixolon SRP-352V" },
  },
  {
    id: "srp-352plusv", name: "SRP-352plusV", maker: "BIXOLON", form: "A", image: "/models/srp-352plusv.png",
    imageNote: "빅솔론 SRP-350plusV/352plusV 공용 제품 페이지 사진",
    aliases: { 1: "BIXOLON SRP-352plusV", 3: "BIXOLON SRP-352plusV" },
  },
  {
    id: "srp-382plus", name: "SRP-382plus", maker: "BIXOLON", form: "A", image: "/models/srp-382plus.png",
    imageNote: "빅솔론 SRP-380plus/382plus 공용 제품 페이지 사진",
    aliases: { 1: "BIXOLON SRP-382plus" },
  },
  {
    id: "srp-330iii", name: "SRP-330III", maker: "BIXOLON", form: "A", image: "/models/srp-330iii.png",
    imageNote: "빅솔론 공식 제품 페이지",
    aliases: { 5: "Bixolon SRP-330III" },
  },
  {
    id: "tm-m30iii", name: "TM-m30III", maker: "Epson", form: "A", image: "/models/tm-m30iii.jpg",
    imageNote: "한국엡손 공식 제품 사진",
    aliases: { 2: "TM-m30III 네트워크 (Epson)", 3: "Epson TM-m30III (Standard)", 4: "Epson TM-m30III (일반 모델)" },
  },
  {
    id: "tm-t20iv", name: "TM-T20IV", maker: "Epson", form: "A",
    aliases: { 2: "TM-T20IV (Epson)", 4: "Epson TM-T20IV" },
  },
  {
    id: "tm-t88vii", name: "TM-T88VII", maker: "Epson", form: "A", image: "/models/tm-t88vii.jpg",
    imageNote: "한국엡손 공식 제품 사진",
    aliases: { 3: "Epson TM-T88VII", 4: "Epson TM-T88VII", 5: "Epson TM-T88VII" },
  },
  {
    id: "tsp143iv", name: "TSP143IV UE", maker: "Star Micronics", form: "A", image: "/models/tsp143iv.jpg",
    imageNote: "Star Micronics 공식 제품 페이지 (TSP100IV 시리즈 사진)",
    aliases: { 2: "TSP143IV-UE (Star)", 3: "Star Micronics TSP143IV (UE)", 4: "Star TSP143IVUE", 5: "Star TSP143IV UE" },
  },
  {
    id: "ct-s310ii", name: "CT-S310II", maker: "Citizen", form: "A", image: "/models/ct-s310ii.jpg",
    imageNote: "Citizen 공식 제품 페이지",
    aliases: { 5: "Citizen CT-S310II" },
  },
  {
    id: "slk-cb125", name: "SLK-CB125", maker: "Sewoo", form: "A", image: "/models/slk-cb125.png",
    imageNote: "세우테크 공식 제품 페이지",
    aliases: { 5: "Sewoo SLK-CB125" },
  },
  // ---------- 형태 B ----------
  {
    id: "bk3-31", name: "BK3-31", maker: "BIXOLON", form: "B", image: "/models/bk3-31.png",
    imageNote: "빅솔론 BK3 시리즈 공식 페이지",
    aliases: { 1: "BIXOLON BK3-31", 2: "BK3-31 (BIXOLON)", 3: "BIXOLON BK3-31", 4: "Bixolon BK3-31", 5: "Bixolon BK3-31a~e" },
  },
  {
    id: "bk3-21", name: "BK3-21", maker: "BIXOLON", form: "B", image: "/models/bk3-21.png",
    imageNote: "빅솔론 BK3 시리즈 공식 페이지",
    aliases: { 1: "BIXOLON BK3-21" },
  },
  {
    id: "bk5-31", name: "BK5-31", maker: "BIXOLON", form: "B", image: "/models/bk5-31.png",
    imageNote: "빅솔론 BK5 시리즈 공식 페이지",
    aliases: { 1: "BIXOLON BK5-31", 2: "BK5-31 (BIXOLON)" },
  },
  {
    id: "eu-m30", name: "EU-m30", maker: "Epson", form: "B", image: "/models/eu-m30.jpg",
    imageNote: "Epson 말레이시아 공식 제품 페이지",
    aliases: { 2: "EU-m30 (Epson)", 3: "Epson EU-m30", 4: "Epson EU-m30", 5: "Epson EU-m30" },
  },
  {
    id: "vkp80iii", name: "VKP80III", maker: "Custom", form: "B",
    aliases: { 2: "VKP80III (Custom)", 3: "Custom VKP80III", 4: "Custom VKP80III" },
  },
  {
    id: "sk1-311", name: "SK1-311", maker: "Star Micronics", form: "B", image: "/models/sk1-311.jpg",
    imageNote: "Star Micronics 공식 제품 페이지",
    aliases: { 4: "Star SK1-311", 5: "Star SK1-311SF4-Q-M-SP" },
  },
  {
    id: "pmu3300", name: "PMU3300", maker: "Citizen", form: "B", image: "/models/pmu3300.jpg",
    imageNote: "Citizen 공식 제품 페이지",
    aliases: { 5: "Citizen PMU3300U3UXXX" },
  },
  {
    id: "smk3s", name: "SMK3S-H120", maker: "Sewoo", form: "B",
    aliases: { 5: "Sewoo SMK3S-H120" },
  },
  {
    id: "x-80", name: "eXtendo X-80", maker: "Hengstler", form: "B",
    aliases: { 4: "Hengstler eXtendo X-80" },
  },
  // ---------- 형태 C ----------
  {
    id: "imin-d4-pro", name: "D4 Pro", maker: "iMin", form: "C", image: "/models/imin-d4-pro.webp",
    imageNote: "iMin 공식 제품 페이지",
    aliases: { 1: "iMin D4 Pro", 3: "iMin D4 Pro", 5: "iMin D4 Pro" },
  },
  {
    id: "imin-d4", name: "D4 (D4-503)", maker: "iMin", form: "C", image: "/models/imin-d4.png",
    imageNote: "iMin 유럽 유통사(iminpos.eu) 사진",
    aliases: { 2: "D4-503 (iMin)", 4: "iMin D4" },
  },
  {
    id: "swan2", name: "Swan 2 (Printer) 80mm", maker: "iMin", form: "C", image: "/models/swan2.webp",
    imageNote: "iMin 공식 제품 페이지",
    aliases: { 1: "iMin Swan 2 (Printer) 80mm", 4: "iMin Swan 2 (80mm)" },
  },
  {
    id: "swan2-pro", name: "Swan 2 Pro (Printer)", maker: "iMin", form: "C", image: "/models/swan2-pro.webp",
    imageNote: "iMin 공식 제품 페이지",
    aliases: { 1: "iMin Swan 2 Pro (Printer)", 5: "iMin Swan 2 Pro (Printer)" },
  },
  {
    id: "t3-pro-max", name: "T3 PRO MAX", maker: "SUNMI", form: "C",
    aliases: { 2: "T3 PRO MAX (Sunmi)", 4: "Sunmi T3 PRO MAX", 5: "SUNMI T3 PRO MAX" },
  },
  {
    id: "t2s", name: "T2s", maker: "SUNMI", form: "C",
    aliases: { 2: "T2s (Sunmi)", 3: "SUNMI T2s" },
  },
  {
    id: "d3-mini", name: "D3 MINI 80mm", maker: "SUNMI", form: "C",
    aliases: { 2: "D3 MINI 80mm (Sunmi)", 5: "SUNMI D3 MINI 80mm" },
  },
  {
    id: "k2", name: "K2", maker: "SUNMI", form: "C",
    aliases: { 4: "Sunmi K2" },
  },
  {
    id: "k-215r2", name: "K-215R2", maker: "하나시스", form: "C", image: "/models/k-215r2.jpg",
    imageNote: "하나시스 공식 제품 페이지",
    aliases: { 3: "하나시스(HANASIS) K-215R2" },
  },
  {
    id: "tm-t88vi-dt2", name: "TM-T88VI-DT2", maker: "Epson", form: "C", image: "/models/tm-t88vi-dt2.jpg",
    imageNote: "Epson 공식 제품 페이지",
    aliases: { 4: "Epson TM-T88VI-DT2" },
  },
];

export const illustration = (form: Form) => `/models/illust-${form.toLowerCase()}.svg`;

export const CRITERIA_CODES = [
  "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8",
  "C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8",
] as const;
export type CriteriaCode = (typeof CRITERIA_CODES)[number];

export interface Finding {
  resultNo: number;
  mark: string;
  label: string; // 원문 행 이름
  value: string; // 원문 셀 그대로
  confidence: Confidence;
}

export interface ModelEvidence {
  model: ModelInfo;
  verdicts: { resultNo: number; mark: string; text: string; verdict: Verdict }[];
  byCode: Record<CriteriaCode, Finding[]>;
}

// 행 이름에서 기준 코드를 뽑아요. "C5~C8"처럼 묶인 행은 각 코드에 모두 붙여요.
function codesOf(label: string): CriteriaCode[] {
  const t = label.replace(/\*/g, "").trim();
  const range = t.match(/^([MC])(\d)~[MC]?(\d)/);
  if (range) {
    const out: CriteriaCode[] = [];
    for (let n = Number(range[2]); n <= Number(range[3]); n++) out.push(`${range[1]}${n}` as CriteriaCode);
    return out;
  }
  const one = t.match(/^([MC]\d)/);
  return one ? [one[1] as CriteriaCode] : [];
}

export function evidenceOf(model: ModelInfo): ModelEvidence {
  const byCode = Object.fromEntries(CRITERIA_CODES.map((c) => [c, [] as Finding[]])) as Record<
    CriteriaCode,
    Finding[]
  >;
  const verdicts: ModelEvidence["verdicts"] = [];

  for (const r of results) {
    const alias = model.aliases[r.no];
    if (!alias) continue;
    const table = r.report.forms.find((f) => f.form === model.form && f.models.includes(alias));
    if (!table) continue;
    const col = table.models.indexOf(alias) + 1;
    for (const row of table.rows.slice(1)) {
      const label = row[0];
      const value = row[col] ?? "";
      if (label.replace(/\*/g, "") === "판정") {
        verdicts.push({ resultNo: r.no, mark: r.mark, text: value.replace(/\*/g, ""), verdict: verdictOf(value) });
        continue;
      }
      for (const code of codesOf(label)) {
        byCode[code].push({ resultNo: r.no, mark: r.mark, label, value, confidence: cellConfidence(value) });
      }
    }
  }
  return { model, verdicts, byCode };
}

export const evidences: ModelEvidence[] = models.map(evidenceOf);

// ---------- 필터·상세 보기용 분석 ----------
// 원문 판정 문구에서 기준 코드(M1~M8)를 뽑아 "걸림돌"로 씁니다. 새 값을 만들지 않아요.

// 본문 언급을 찾을 때 쓰는 이름. 다른 모델과 헷갈리는 이름은 따로 지정.
const mentionKeys: Record<string, string[]> = {
  "imin-d4": ["D4-503", "iMin D4,", "iMin D4:"],
  swan2: ["Swan 2 (Printer) 80mm", "iMin Swan 2:", "Swan 2 (80mm)"],
  "swan2-pro": ["Swan 2 Pro"],
  "imin-d4-pro": ["D4 Pro"],
  tsp143iv: ["TSP143IV"],
  "sk1-311": ["SK1-311"],
  k2: ["Sunmi K2", "SUNMI K2"],
  "x-80": ["X-80"],
  smk3s: ["SMK3S"],
  pmu3300: ["PMU3300"],
  "d3-mini": ["D3 MINI"],
  "bk3-31": ["BK3-31"],
};

export const keysOf = (m: ModelInfo) => mentionKeys[m.id] ?? [m.name];

export function codesInText(text: string): string[] {
  const out = new Set<string>();
  for (const g of text.matchAll(/M\d(?:\s*[·,]\s*M?\d)*/g)) {
    for (const d of g[0].matchAll(/\d/g)) out.add(`M${d[0]}`);
  }
  return [...out].sort();
}

export type BestVerdict = "pass" | "conditional" | "hold" | "fail";

export function bestVerdict(ev: ModelEvidence): BestVerdict {
  const vs = ev.verdicts.map((v) => v.verdict);
  if (vs.includes("pass")) return "pass";
  if (vs.includes("conditional")) return "conditional";
  if (vs.includes("hold")) return "hold";
  return "fail";
}

// 탈락·보류 판정에 나온 기준 코드 (어느 결과가 말했는지 포함)
export function blockersOf(ev: ModelEvidence): { code: string; marks: string[] }[] {
  const map = new Map<string, string[]>();
  for (const v of ev.verdicts) {
    if (v.verdict !== "fail" && v.verdict !== "hold" && v.verdict !== "conditional") continue;
    for (const c of codesInText(v.text)) map.set(c, [...(map.get(c) ?? []), v.mark]);
  }
  return [...map.entries()].sort().map(([code, marks]) => ({ code, marks }));
}

export function scoreOf(ev: ModelEvidence) {
  const w = { pass: 3, conditional: 2, hold: 1, fail: 0, none: 0 } as const;
  return ev.verdicts.reduce((n, v) => n + w[v.verdict], 0) + ev.verdicts.length * 0.1;
}

export interface Mention {
  resultNo: number;
  mark: string;
  section: string;
  text: string;
}

const SECTION_WORDS = ["요약", "탈락", "확인 못", "대안", "권고"];

// 각 결과의 요약·탈락 사유·확인 못 한 것 등에서 이 모델을 언급한 문장을 원문 그대로 모아요.
export function mentionsOf(m: ModelInfo): Mention[] {
  const keys = keysOf(m);
  const out: Mention[] = [];
  for (const r of results) {
    let section = "";
    for (const b of r.report.blocks) {
      if (b.type === "heading" && b.level <= 2) {
        section = SECTION_WORDS.some((w) => b.text.includes(w)) ? b.text.replace(/^\d+(-\d+)?\.\s*/, "") : "";
        continue;
      }
      if (!section) continue;
      const texts: string[] =
        b.type === "list"
          ? b.items
          : b.type === "para" || b.type === "quote"
            ? [b.text]
            : b.type === "table"
              ? b.rows.slice(1).filter((row) => keys.some((k) => row[0].includes(k))).map((row) => row.join(" / "))
              : [];
      for (const t of texts) {
        if (keys.some((k) => t.includes(k))) out.push({ resultNo: r.no, mark: r.mark, section, text: t });
      }
    }
  }
  return out;
}

// ---------- 크기 (C2 칸의 원문 값에서 W×D×H 숫자만 읽어요) ----------
export interface SizeInfo {
  w: number;
  d: number;
  h: number;
  raw: string; // 원문 셀 그대로
  mark: string;
  confidence: Confidence;
}

const num = (s: string) => Math.max(...s.split("~").map(Number));

export function sizesOf(ev: ModelEvidence): SizeInfo[] {
  const out: SizeInfo[] = [];
  for (const f of ev.byCode.C2) {
    const m = f.value.match(/(\d+(?:\.\d+)?(?:~\d+(?:\.\d+)?)?)\s*[×xX]\s*(\d+(?:\.\d+)?(?:~\d+(?:\.\d+)?)?)\s*[×xX]\s*(\d+(?:\.\d+)?(?:~\d+(?:\.\d+)?)?)\s*mm/);
    if (m) out.push({ w: num(m[1]), d: num(m[2]), h: num(m[3]), raw: f.value, mark: f.mark, confidence: f.confidence });
  }
  // 공식 확인(✅) 값을 먼저
  return out.sort((a, b) => Number(b.confidence === "ok") - Number(a.confidence === "ok"));
}
