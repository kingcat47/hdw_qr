import { ArrowDown, Search, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { MainLayout } from "@/components/layout";
import { SectionTitle } from "@/components/only-page/common/section-title";
import CompareTable from "@/components/only-page/compare/compare-table";
import FilterPanel, { type FilterGroup } from "@/components/only-page/compare/filter-panel";
import ModelCard from "@/components/only-page/compare/model-card";
import ModelDetail from "@/components/only-page/compare/model-detail";
import { Input, VStack } from "@/components/ui";
import { funnelOrder } from "@/data/brief";
import { forms } from "@/data/criteria";
import { fxLine } from "@/data/fx";
import { finalOf, priceNum, prices, SHOP_CHECKED } from "@/data/final";
import { evidences, type ModelEvidence } from "@/data/models";
import s from "@/components/only-page/compare/styles.module.scss";

const norm = (v: string) => v.toLowerCase().replace(/[\s-]/g, "");

const FINAL = ["srp-350iii", "bk3-31", "tm-t88vii"];

const presets: { label: string; ids: () => string[] }[] = [
  { label: "최종 후보 3개", ids: () => FINAL },
  { label: "지금 보이는 모델 전부", ids: () => [] },
  { label: "비우기", ids: () => [] },
];

const SORTS = [
  { key: "score", label: "추천순" },
  { key: "price", label: "가격 낮은 순" },
  { key: "name", label: "이름순" },
] as const;
type SortKey = (typeof SORTS)[number]["key"];

const verdicts = Object.fromEntries(evidences.map((e) => [e.model.id, finalOf(e.model.id)]));
const priceOf = (e: ModelEvidence) => priceNum(prices[e.model.id]);
const byRank = (a: ModelEvidence, b: ModelEvidence) =>
  verdicts[b.model.id].step - verdicts[a.model.id].step ||
  FINAL.indexOf(a.model.id) - FINAL.indexOf(b.model.id) ||
  b.verdicts.length - a.verdicts.length;
// 국내가가 없는 모델은 맨 뒤로 보내요.
const byPrice = (a: ModelEvidence, b: ModelEvidence) =>
  priceOf(a) === priceOf(b) ? byRank(a, b) : priceOf(a) - priceOf(b);
const makers = [...new Set(evidences.map((e) => e.model.maker))];
// 처음에는 통과한 모델만 보여주고, 기준을 누르면 거기서 탈락한 모델도 같이 보여줘요.
const passed = (e: ModelEvidence) => verdicts[e.model.id].status !== "out";
const inScope = (e: ModelEvidence, codes: string[]) => passed(e) || codes.includes(verdicts[e.model.id].code ?? "");

// 개수는 지금 보이는 범위(통과 모델 + 누른 기준의 탈락 모델)에서 세요.
const buildGroups = (codes: string[]): FilterGroup[] => {
  const scope = evidences.filter((e) => inScope(e, codes));
  const countOf = (pred: (e: ModelEvidence) => boolean) => scope.filter(pred).length;
  return [
    {
      key: "code",
      title: "탈락 모델도 보기",
      hint: "기준을 누르면 거기서 탈락한 모델도 같이 보여요.",
      options: funnelOrder
        .map((c) => ({
          value: c.code,
          label: `${c.code} ${c.label}`,
          count: evidences.filter((e) => verdicts[e.model.id].code === c.code).length,
        }))
        .filter((o) => o.count > 0),
    },
    {
      key: "form",
      title: "형태",
      options: forms.map((f) => ({ value: f.code, label: `${f.code} · ${f.name}`, count: countOf((e) => e.model.form === f.code) })),
    },
    {
      key: "price",
      title: "가격",
      options: [{ value: "kr", label: "국내가 있는 모델만", count: countOf((e) => !!prices[e.model.id]?.kr) }],
    },
    {
      key: "maker",
      title: "제조사",
      options: makers.map((m) => ({ value: m, label: m, count: countOf((e) => e.model.maker === m) })).filter((o) => o.count > 0),
    },
  ];
};

const labelOf = (groups: FilterGroup[], key: string, value: string) =>
  groups.find((g) => g.key === key)?.options.find((o) => o.value === value)?.label ?? value;

export default function Compare() {
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [sort, setSort] = useState<SortKey>("score");
  const [selected, setSelected] = useState<string[]>(FINAL);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const tableRef = useRef<HTMLDivElement>(null);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const shown = useMemo(() => {
    const f = (k: string) => filters[k] ?? [];
    const q = norm(query);
    const list = evidences.filter((e) => {
      // 이름으로 찾을 때는 필터와 상관없이 다 보여줘요.
      if (q) return norm(e.model.maker + e.model.name).includes(q);
      const id = e.model.id;
      if (f("form").length && !f("form").includes(e.model.form)) return false;
      if (!inScope(e, f("code"))) return false;
      if (f("price").length && !prices[id]?.kr) return false;
      if (f("maker").length && !f("maker").includes(e.model.maker)) return false;
      return true;
    });
    return [...list].sort((a, b) =>
      sort === "name"
        ? a.model.name.localeCompare(b.model.name)
        : sort === "price"
          ? byPrice(a, b)
          : byRank(a, b),
    );
  }, [filters, sort, query]);

  const groups = buildGroups(filters.code ?? []);
  const chips = Object.entries(filters).flatMap(([k, vs]) => vs.map((v) => ({ k, v })));
  const compareList = selected.map((id) => evidences.find((e) => e.model.id === id)!).filter(Boolean);
  const detail = evidences.find((e) => e.model.id === detailId) ?? null;

  return (
    <MainLayout>
      <div className={s.shop}>
        <FilterPanel
          groups={groups}
          value={filters}
          onChange={(k, v) => setFilters((p) => ({ ...p, [k]: v }))}
          onReset={() => setFilters({})}
        />

        <div>
          <div className={s.search}>
            <Input
              fullWidth
              leftIcon={<Search />}
              placeholder="모델 이름이나 제조사로 찾기 (예: CB125)"
              aria-label="모델 찾기"
              value={query}
              onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
            />
          </div>
          <div className={s.listHead}>
            <span className={s.count}>
              {evidences.length}개 중 {shown.length}개
            </span>
            {SORTS.map((o) => (
              <button key={o.key} className={`${s.sortBtn} ${sort === o.key ? s.sortOn : ""}`} onClick={() => setSort(o.key)}>
                {o.label}
              </button>
            ))}
            {selected.length > 0 && (
              <button className={s.jump} onClick={() => tableRef.current?.scrollIntoView({ behavior: "smooth" })}>
                {selected.length}개 비교표 보기 <ArrowDown />
              </button>
            )}
          </div>

          <p className={s.fxNote}>
            해외가는 {fxLine}로 환산했고 배송비·관세는 빠져 있어요. 판매 페이지는 {SHOP_CHECKED}에 확인했어요.
          </p>

          {!query && chips.length > 0 && (
            <div className={s.activeChips}>
              {chips.map(({ k, v }) => (
                <button
                  key={k + v}
                  className={s.activeChip}
                  onClick={() => setFilters((p) => ({ ...p, [k]: p[k].filter((x) => x !== v) }))}
                >
                  {labelOf(groups, k, v)} <X />
                </button>
              ))}
            </div>
          )}

          {shown.length ? (
            <div className={s.cardGrid}>
              {shown.map((e) => (
                <ModelCard
                  key={e.model.id}
                  ev={e}
                  selected={selected.includes(e.model.id)}
                  onToggle={() => toggle(e.model.id)}
                  onDetail={() => setDetailId(e.model.id)}
                />
              ))}
            </div>
          ) : (
            <div className={s.empty}>{query ? `"${query}"로 찾은 모델이 없어요.` : "조건에 맞는 모델이 없어요. 필터를 조금 풀어보세요."}</div>
          )}
        </div>
      </div>

      <div ref={tableRef} className={s.anchor} />
      <VStack gap={12} fullWidth>
        <SectionTitle
          title="나란히 비교"
          desc="카드에서 “나란히 비교”를 체크한 모델이에요. 셀 색: 초록 ✅ 공식 확인 · 노랑 🟡 간접 근거 · 회색 ❓ 확인 못 함 · 빨강 미충족. 테두리 있는 “재조사” 칸은 2026-12-18~21에 다시 찾은 값이에요."
        />
        <div className={s.tray}>
          <span className={s.trayLabel}>빠르게 고르기</span>
          {presets.map((p) => (
            <button
              key={p.label}
              className={s.preset}
              onClick={() => setSelected(p.label === "지금 보이는 모델 전부" ? shown.map((e) => e.model.id) : p.ids())}
            >
              {p.label}
            </button>
          ))}
          <span className={s.trayCount}>{compareList.length}개 비교 중</span>
        </div>
        {compareList.length ? (
          <CompareTable list={compareList} onRemove={toggle} />
        ) : (
          <div className={s.empty}>위 카드에서 “나란히 비교”를 체크해 주세요.</div>
        )}
      </VStack>

      <ModelDetail
        ev={detail}
        selected={!!detailId && selected.includes(detailId)}
        onToggle={() => detailId && toggle(detailId)}
        onClose={() => setDetailId(null)}
      />
    </MainLayout>
  );
}
