import { X } from "lucide-react";
import { useMemo, useState } from "react";

import { MainLayout } from "@/components/layout";
import PageHero, { SectionTitle } from "@/components/only-page/common/page-hero";
import CompareTable from "@/components/only-page/compare/compare-table";
import FilterPanel, { type FilterGroup } from "@/components/only-page/compare/filter-panel";
import { bestLabel } from "@/components/only-page/compare/labels";
import ModelCard from "@/components/only-page/compare/model-card";
import ModelDetail from "@/components/only-page/compare/model-detail";
import { VStack } from "@/components/ui";
import { forms, mustCriteria } from "@/data/criteria";
import { type BestVerdict, bestVerdict, blockersOf, evidences, type ModelEvidence, scoreOf } from "@/data/models";
import s from "@/components/only-page/compare/styles.module.scss";

const FINAL = ["bk3-31", "srp-352v", "tm-m30iii"];

const presets: { label: string; ids: () => string[] }[] = [
  { label: "최종 후보 3개", ids: () => FINAL },
  { label: "지금 보이는 모델 전부", ids: () => [] },
  { label: "비우기", ids: () => [] },
];

const SORTS = [
  { key: "score", label: "추천순" },
  { key: "count", label: "조사 많은 순" },
  { key: "name", label: "이름순" },
] as const;
type SortKey = (typeof SORTS)[number]["key"];

const best = Object.fromEntries(evidences.map((e) => [e.model.id, bestVerdict(e)])) as Record<string, BestVerdict>;
const blocks = Object.fromEntries(evidences.map((e) => [e.model.id, blockersOf(e).map((b) => b.code)]));
const makers = [...new Set(evidences.map((e) => e.model.maker))];
const countOf = (pred: (e: ModelEvidence) => boolean) => evidences.filter(pred).length;

const groups: FilterGroup[] = [
  {
    key: "form",
    title: "형태",
    options: forms.map((f) => ({ value: f.code, label: `${f.code} · ${f.name}`, count: countOf((e) => e.model.form === f.code) })),
  },
  {
    key: "best",
    title: "판정",
    hint: "결과 5개 중 가장 좋은 판정 기준이에요.",
    options: (["pass", "conditional", "hold", "fail"] as BestVerdict[]).map((v) => ({
      value: v,
      label: bestLabel[v].text,
      count: countOf((e) => best[e.model.id] === v),
    })),
  },
  {
    key: "exclude",
    title: "이 기준에 걸린 모델 빼기",
    hint: "체크한 기준 때문에 탈락·보류된 적 있는 모델을 숨겨요.",
    options: mustCriteria
      .map((c) => ({ value: c.code, label: `${c.code} ${c.name}`, count: countOf((e) => blocks[e.model.id].includes(c.code)) }))
      .filter((o) => o.count > 0),
  },
  {
    key: "coverage",
    title: "조사 범위",
    options: [
      { value: "multi", label: "2개 이상 결과가 조사한 모델만", count: countOf((e) => e.verdicts.length >= 2) },
      { value: "photo", label: "실물 사진 있는 모델만", count: countOf((e) => !!e.model.image) },
    ],
  },
  {
    key: "maker",
    title: "제조사",
    options: makers.map((m) => ({ value: m, label: m, count: countOf((e) => e.model.maker === m) })),
  },
];

const labelOf = (key: string, value: string) =>
  groups.find((g) => g.key === key)?.options.find((o) => o.value === value)?.label ?? value;

export default function Compare() {
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [sort, setSort] = useState<SortKey>("score");
  const [selected, setSelected] = useState<string[]>(FINAL);
  const [detailId, setDetailId] = useState<string | null>(null);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const shown = useMemo(() => {
    const f = (k: string) => filters[k] ?? [];
    const list = evidences.filter((e) => {
      const id = e.model.id;
      if (f("form").length && !f("form").includes(e.model.form)) return false;
      if (f("best").length && !f("best").includes(best[id])) return false;
      if (f("exclude").some((c) => blocks[id].includes(c))) return false;
      if (f("coverage").includes("multi") && e.verdicts.length < 2) return false;
      if (f("coverage").includes("photo") && !e.model.image) return false;
      if (f("maker").length && !f("maker").includes(e.model.maker)) return false;
      return true;
    });
    return [...list].sort((a, b) =>
      sort === "name"
        ? a.model.name.localeCompare(b.model.name)
        : sort === "count"
          ? b.verdicts.length - a.verdicts.length || scoreOf(b) - scoreOf(a)
          : scoreOf(b) - scoreOf(a),
    );
  }, [filters, sort]);

  const chips = Object.entries(filters).flatMap(([k, vs]) => vs.map((v) => ({ k, v })));
  const compareList = selected.map((id) => evidences.find((e) => e.model.id === id)!).filter(Boolean);
  const detail = evidences.find((e) => e.model.id === detailId) ?? null;

  return (
    <MainLayout>
      <PageHero eyebrow="부록 A · 모델 전체" title="쇼핑하듯 골라 보고, 왜 떨어졌는지 바로 확인해요">
        왼쪽에서 옵션을 고르면 모델이 걸러져요. 카드마다 ①~⑤ 결과가 내린 판정과 걸린 기준이 바로 보이고, “자세히 보기”를
        누르면 그 모델에 대해 각 결과가 쓴 문장과 기준별 값을 원문 그대로 볼 수 있어요.
      </PageHero>

      <div className={s.shop}>
        <FilterPanel
          groups={groups}
          value={filters}
          onChange={(k, v) => setFilters((p) => ({ ...p, [k]: v }))}
          onReset={() => setFilters({})}
        />

        <div>
          <div className={s.listHead}>
            <span className={s.count}>
              {evidences.length}개 중 {shown.length}개
            </span>
            {SORTS.map((o) => (
              <button key={o.key} className={`${s.sortBtn} ${sort === o.key ? s.sortOn : ""}`} onClick={() => setSort(o.key)}>
                {o.label}
              </button>
            ))}
          </div>

          {chips.length > 0 && (
            <div className={s.activeChips}>
              {chips.map(({ k, v }) => (
                <button
                  key={k + v}
                  className={s.activeChip}
                  onClick={() => setFilters((p) => ({ ...p, [k]: p[k].filter((x) => x !== v) }))}
                >
                  {k === "exclude" ? `${v} 걸린 모델 빼기` : labelOf(k, v)} <X />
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
            <div className={s.empty}>조건에 맞는 모델이 없어요. 필터를 조금 풀어보세요.</div>
          )}
        </div>
      </div>

      <VStack gap={12} fullWidth>
        <SectionTitle
          title="나란히 비교"
          desc="카드에서 “비교 담기”를 누르면 여기에 열로 추가돼요. 셀 색: 초록 ✅ 공식 확인 · 노랑 🟡 간접 근거 · 회색 ❓ 확인 못 함 · 빨강 미충족. 테두리 있는 “재조사” 칸은 2026-12-18에 다시 찾은 값이에요."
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
          <div className={s.empty}>위 카드에서 “비교 담기”를 눌러 모델을 골라주세요.</div>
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
