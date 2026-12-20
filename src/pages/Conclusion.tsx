import { AlertTriangle, CheckCircle2, GitFork, HandCoins, HelpCircle, Lightbulb, Radio, SearchCheck, Sparkles, Tablet, Wallet } from "lucide-react";
import type { ReactNode } from "react";

import { MainLayout } from "@/components/layout";
import { FX_DATE, fxLine } from "@/data/fx";
import { SectionTitle } from "@/components/only-page/common/section-title";
import { Badge, Card, HStack, Typo, VStack } from "@/components/ui";
import { ComboTable, CostCards, HookupTable, NfcCard, TrackCards } from "@/components/only-page/connect";
import SupportTable from "@/components/only-page/conclusion/support-table";
import ModelImage from "@/components/only-page/compare/model-image";
import { models } from "@/data/models";
import { results } from "@/data/results";
import { newFindings, SUPPORT_CHECKED } from "@/data/support";
import s from "@/components/only-page/conclusion/styles.module.scss";

// 종합 비교 메시지(5개 결과 비교 분석)를 그대로 옮겨 읽기 좋게 나눴어요.

const imageIdOf: Record<string, string> = {
  "빅솔론 BK3-31": "bk3-31",
  "빅솔론 SRP-350III": "srp-350iii",
  "엡손 TM-T88VII": "tm-t88vii",
};

const finalPicks: {
  form: string;
  name: string;
  status: "거의 확정" | "2개로 좁힘" | "전부 탈락";
  tone: "success" | "brand" | "danger";
  picks: { model: string; why: string }[];
}[] = [
  {
    form: "형태 B",
    name: "키오스크 내장형",
    status: "거의 확정",
    tone: "success",
    picks: [{ model: "빅솔론 BK3-31", why: "5개 결과 전부 후보에 넣었고 4개가 1순위로 꼽았어요. KC 번호도 두 결과가 같은 번호를 찾았어요." }],
  },
  {
    form: "형태 A",
    name: "단독 영수증 프린터",
    status: "2개로 좁힘",
    tone: "brand",
    picks: [
      { model: "빅솔론 SRP-350III", why: "통과한 단독형 중 가장 싸요. USB 170,180원, 유선 랜 포함 283,200원이에요. 무선이 없고 KC도 있어요. 180dpi라서 QR 실물 시험은 꼭 해야 해요." },
      {
        model: "엡손 TM-T88VII",
        why: "유선 랜까지 들어간 구성이 295,500원이고 500mm/s로 가장 빨라요. 대신 NFC(근거리 무선)가 들어 있어서 유선만 쓰는 원칙에 맞는지 정해야 해요.",
      },
    ],
  },
  {
    form: "형태 C",
    name: "프린터 일체형 단말",
    status: "전부 탈락",
    tone: "danger",
    picks: [
      {
        model: "추천 없음",
        why: "꼭 필요하면 무선 없는 미니PC와 BK3-31을 함체 하나에 넣는 방식이 대안이에요.",
      },
    ],
  },
];

const agreed = [
  { t: "일체형(Sunmi, iMin)은 전부 Wi-Fi·블루투스가 기본으로 들어 있어서 탈락이에요.", why: "5개 다 같은 판정이에요." },
  { t: "엡손 TM-T88VII는 180dpi예요.", why: "처음 기준(203dpi)에서는 탈락이었는데, 기준을 180dpi로 낮추면서 최종 후보가 됐어요." },
  {
    t: "모델명 함정: 빅솔론은 끝자리 350이면 180dpi, 352면 203dpi예요. 330과 332, 380과 382도 같은 식이에요.",
    why: "지금은 180dpi도 통과라서 350을 사도 돼요. 국내 판매처에서 찾은 것도 350 쪽이에요.",
  },
  {
    t: "다들 감열식보다 나은 방식은 못 찾았어요.",
    why: "오래 보관해야 하면 프린터를 바꾸는 대신 장기보존 감열지(쾰러 Blue4est 등)를 쓰면 된다는 의견도 같아요.",
  },
];

const bk331Reasons = [
  "5개 결과 전부 후보에 넣었고, 4개가 1순위로 꼽았어요.",
  "203dpi, 250mm/s, 센서 3종, USB+시리얼이고 무선은 옵션조차 없어요.",
  "센서 값을 소프트웨어로 읽는 명령(DLE EOT)이 빅솔론 공식 명령어 매뉴얼에 있다고 ①번과 ⑤번이 확인했어요.",
  "②번이 국립전파연구원(RRA)에서 KC 번호 R-R-WHSS-BK3-31을 찾았고, ⑤번도 다른 경로로 같은 번호를 찾았어요.",
  "국내 최저가는 22.8만 원으로 ②, ④, ⑤번 값이 같아요.",
];

const conflicts: { title: string; body: string; verdict: string }[] = [
  {
    title: "EU-m30 KC",
    body: "④번은 내장형 1순위로 추천했는데, ②번은 RRA에서 검색해도 0건이 나와서 국내 정식 유통이 없다고 판단했어요.",
    verdict: "실제로 RRA를 조회한 ②번이 더 근거가 있어서, EU-m30은 빼는 게 맞아 보여요.",
  },
  {
    title: "SRP-352V KC",
    body: "②번이 RRA에서 R-R-BIK-SRP-350V를 찾았는데, 여기에 SRP-352V가 파생모델로 같이 등록돼 있어요. 나머지는 KC를 못 찾았다고 했어요.",
    verdict: "352plusV(①번과 ③번 추천)의 KC도 재조사에서 찾았어요(SRP-350plusV의 파생모델).",
  },
  {
    title: "BK3-31 최대 롤 지름",
    body: "③번만 120mm라고 했고 나머지 4개는 150mm예요.",
    verdict: "150이 맞을 가능성이 커요.",
  },
  {
    title: "Star TSP143IV",
    body: "②, ③, ⑤번 모두 용지 부족 센서가 없다고 했고, ⑤번은 Star 공식 SDK 상태표로 확인했어요.",
    verdict: "탈락이에요.",
  },
  {
    title: "빅솔론 SRP-Q300",
    body: "②번은 이 모델에 용지 부족 센서가 없다고 했어요.",
    verdict: "공식 스펙시트에도 용지 없음과 커버 열림 센서만 있어요. 그래서 탈락이에요.",
  },
];

const discoveries: { title: string; src: string; body: string }[] = [
  {
    title: "QR 출력 속도 함정",
    src: "②, ④번",
    body: "엡손 공식 문서에 따르면 QR 같은 2D 코드는 최대 100mm/s로만 찍혀요. \"250mm/s 이상\"은 글자 기준이라, QR 영수증 한 장에 1.4~2초까지 걸릴 수 있어요. 그래서 실물 테스트가 꼭 필요해요.",
  },
  {
    title: "엡손 네트워크 취약점 CVE-2026-23767",
    src: "②, ④, ⑤번",
    body: "랜 포트(9100)로 들어오는 명령에 인증이 없다는 취약점이에요. USB로만 연결하면 이 경로는 막혀요.",
  },
  {
    title: "TM-m30III의 함정",
    src: "②, ③번",
    body: "예비 후보예요. 국내 모델 중 741/742는 블루투스가 들어간 모델이라, 701/702만 사야 해요(②번). 701/702에도 NFC 태그가 있어요(③번, 한국엡손 공식 페이지에서 확인).",
  },
];

const prices: { model: string; kind: string; price: string; note: string; label: string; url: string }[] = [
  {
    model: "빅솔론 BK3-31",
    kind: "내장형",
    price: "228,000원",
    note: "국내 판매가",
    label: "에누리 가격비교",
    url: "https://price.enuri.com/catalog/98481655",
  },
  {
    model: "빅솔론 SRP-350III",
    kind: "단독형",
    price: "170,180원",
    note: "USB형, 국내 최저가",
    label: "다나와",
    url: "https://prod.danawa.com/info/?pcode=2891359",
  },
  {
    model: "빅솔론 SRP-350III 랜 포함",
    kind: "단독형",
    price: "283,200원",
    note: "USB+유선랜, 국내 최저가",
    label: "다나와",
    url: "https://prod.danawa.com/info/?pcode=10450899",
  },
  {
    model: "엡손 TM-T88VII",
    kind: "단독형 대안",
    price: "295,500원",
    note: "USB+패러럴+유선랜, 국내 최저가",
    label: "다나와",
    url: "https://prod.danawa.com/info/?pcode=18445052",
  },
  {
    model: "빅솔론 SRP-350V (예비)",
    kind: "단독형",
    price: "187,000원",
    note: "USB+시리얼, 국내 판매가",
    label: "아이포스몰",
    url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001575",
  },
  {
    model: "빅솔론 SRP-352V (예비)",
    kind: "단독형",
    price: "약 236,000원",
    note: "€164.02, 독일, VAT 포함, 배송비 별도",
    label: "industry-electronics.de",
    url: "https://industry-electronics.de/bixolon/srp-352vk-beg-352v-usb-vi-sensor-lieske_1310040.htm",
  },
  {
    model: "빅솔론 SRP-352V (영국)",
    kind: "단독형",
    price: "약 260,000원",
    note: "£151.19, 영국, VAT 포함, 품절",
    label: "thebarcodewarehouse.co.uk",
    url: "https://www.thebarcodewarehouse.co.uk/shop/bixolon/pos-printers/%E2%80%8Bbixolon-srp-352vk-beg/",
  },
  {
    model: "엡손 TM-m30III-701/702",
    kind: "예비",
    price: "352,000원",
    note: "정상가 450,000원",
    label: "코스모스몰",
    url: "https://www.cosmosmall.co.kr/shop.php?g_code=20200408141312337&goPage=GoodDetail",
  },
];

function Block({ icon, title, desc, children }: { icon: ReactNode; title: string; desc?: string; children: ReactNode }) {
  return (
    <VStack gap={16} fullWidth>
      <SectionTitle
        title={
          <HStack gap={8} align="center">
            <span className={s.titleIcon}>{icon}</span>
            {title}
          </HStack>
        }
        desc={desc}
      />
      {children}
    </VStack>
  );
}

export default function Conclusion() {
  return (
    <MainLayout>
      <div className={s.picks}>
        {finalPicks.map((p) => (
          <Card key={p.form} padding={24} className={s.pick}>
            <VStack gap={16} fullWidth>
              <HStack justify="between" align="center" fullWidth>
                <VStack gap={2}>
                  <Typo.Caption className={s.subtle}>{p.form}</Typo.Caption>
                  <Typo.BodyLarge className={s.bold}>{p.name}</Typo.BodyLarge>
                </VStack>
                <Badge tone={p.tone}>{p.status}</Badge>
              </HStack>
              {p.picks.map((m) => (
                <div key={m.model} className={s.pickModel}>
                  {imageIdOf[m.model] && (
                    <ModelImage model={models.find((x) => x.id === imageIdOf[m.model])!} size="sm" />
                  )}
                  <Typo.Body className={s.bold}>{m.model}</Typo.Body>
                  <Typo.Subtext className={s.subtle}>{m.why}</Typo.Subtext>
                </div>
              ))}
            </VStack>
          </Card>
        ))}
      </div>

      <Block
        icon={<GitFork />}
        title="먼저 정할 것: iPad를 계속 쓸지"
        desc="보안 때문에 USB 유선 직결을 쓰려는데 지금 가진 단말이 iPad예요. 어떤 단말을 쓰느냐에 따라 살 프린터, 비용, 기간이 달라져요."
      >
        <TrackCards />
      </Block>

      <Block
        icon={<Tablet />}
        title="단말 × 연결 방식 비교"
        desc="기존 조사(M1~M8)는 프린터 사양만 봤어요. 여기서는 단말, 연결 방식, 배포 방식을 같이 봐요."
      >
        <ComboTable />
      </Block>

      <Block icon={<Wallet />} title="모델별 연결 방식과 총비용" desc="필수 기준을 통과한 8개 모델이에요. iPad에서 USB로 바로 쓰려면 MFi가 있어야 하고, 없으면 유선 랜으로 연결해요. 가격은 2026-12-19~21에 확인했어요.">
        <HookupTable />
        <Typo.Subtext className={s.subtle}>
          단독형은 SRP-350III가 iPad든 Android든 가장 싸요. iPad에서는 랜이 들어간 모델(283,200원)을, Android에서는 USB형(170,180원)을 사면 돼요.
          BK3-31은 국내 가격과 해외 가격을 비교한 거라, 정확한 차이는 국내 견적을 받아야 알 수 있어요.
        </Typo.Subtext>
        <CostCards />
      </Block>

      <Block
        icon={<Radio />}
        title="엡손 프린터의 NFC, 괜찮을까"
        desc="TM-T88VII와 TM-m30III 둘 다 NFC가 들어 있어요. 유선만 쓰기로 했다면 허용할지 따로 정해야 해요."
      >
        <NfcCard />
      </Block>

      <Block icon={<Wallet />} title="가격 정리 (원화 환산)" desc={`환율 ${FX_DATE}, 판매 페이지 2026-12-19~21 기준이에요.`}>
        <Card padding={24} className={s.full}>
          <VStack gap={12} fullWidth>
            <div>
              {prices.map((p) => (
                <div key={p.model + p.note} className={s.priceRow}>
                  <VStack gap={2}>
                    <Typo.Body className={s.bold}>
                      {p.model} <Badge tone="neutral" size="sm">{p.kind}</Badge>
                    </Typo.Body>
                    <Typo.Subtext className={s.subtle}>{p.note}</Typo.Subtext>
                    <Typo.Caption>
                      <a className={s.priceLink} href={p.url} target="_blank" rel="noreferrer">
                        {p.label}
                      </a>
                    </Typo.Caption>
                  </VStack>
                  <Typo.BodyLarge className={s.priceValue}>{p.price}</Typo.BodyLarge>
                </div>
              ))}
            </div>
            <Typo.Subtext className={s.subtle}>
              환율: {fxLine}.
              은행·카드 수수료, 해외 배송비, 관세는 빠져 있어요. SRP-352V(203dpi)는 국내 판매처를 못 찾아서 해외 가격만 있어요.
            </Typo.Subtext>
          </VStack>
        </Card>
      </Block>

      <Block icon={<HandCoins />} title="살 때 받을 수 있는 지원" desc={`이 프린터를 사면 바로 깎아주는 제도는 못 찾았어요. ${SUPPORT_CHECKED}에 확인했어요.`}>
        <SupportTable />
      </Block>

      <Block icon={<SearchCheck />} title="다시 찾아서 새로 나온 것" desc="못 찾음으로 남겼던 항목을 2026-12-20에 다시 조사한 결과예요.">
        <div className={s.grid3}>
          {newFindings.map((f) => (
            <Card key={f.title} tone="subtle" padding={20}>
              <VStack gap={8}>
                <Typo.Body className={s.bold}>{f.title}</Typo.Body>
                <Typo.Subtext className={s.subtle}>{f.body}</Typo.Subtext>
                {f.links.map((l) => (
                  <Typo.Caption key={l.url}>
                    <a className={s.priceLink} href={l.url} target="_blank" rel="noreferrer">
                      {l.title} ↗
                    </a>
                  </Typo.Caption>
                ))}
              </VStack>
            </Card>
          ))}
        </div>
      </Block>

      <Block icon={<Sparkles />} title="결과별 추천 다시 보기" desc="어떤 파일이 어떤 AI인지 몰라서 추천한 모델로 구분했어요.">
        <div className={s.recTable}>
          {results.map((r) => (
            <div key={r.no} className={s.recRow}>
              <span className={s.recNo}>{r.mark}</span>
              <Typo.Subtext className={s.recOrigin}>{r.origin}</Typo.Subtext>
              <Typo.Subtext className={s.bold}>
                {r.recommend.A.split(" (")[0]} / {r.recommend.B.split(" (")[0]}
              </Typo.Subtext>
            </div>
          ))}
        </div>
      </Block>

      <Block icon={<CheckCircle2 />} title="5개가 모두 같은 말을 한 것" desc="여러 결과가 따로 조사해서 같은 답이 나왔으니 믿어도 되는 부분이에요.">
        <div className={s.grid2}>
          {agreed.map((a) => (
            <Card key={a.t} tone="subtle" padding={20}>
              <VStack gap={8}>
                <Typo.Body className={s.bold}>{a.t}</Typo.Body>
                <Typo.Subtext className={s.subtle}>{a.why}</Typo.Subtext>
              </VStack>
            </Card>
          ))}
        </div>
      </Block>

      <Block icon={<CheckCircle2 />} title="BK3-31이 거의 확정인 이유">
        <Card padding={24} className={s.full}>
          <ol className={s.reasons}>
            {bk331Reasons.map((t) => (
              <li key={t}>
                <Typo.Body>{t}</Typo.Body>
              </li>
            ))}
          </ol>
        </Card>
      </Block>

      <Block icon={<AlertTriangle />} title="결과끼리 엇갈린 것" desc="결과마다 말이 다른 부분이에요. 어느 쪽 근거가 더 센지 같이 적었어요.">
        <VStack gap={12} fullWidth>
          {conflicts.map((c, i) => (
            <Card key={c.title} padding={20} className={s.full}>
              <div className={s.conflict}>
                <span className={s.conflictNo}>{i + 1}</span>
                <VStack gap={8} fullWidth>
                  <Typo.BodyLarge className={s.bold}>{c.title}</Typo.BodyLarge>
                  <Typo.Body>{c.body}</Typo.Body>
                  <div className={s.verdict}>
                    <Typo.Subtext className={s.verdictText}>판단: {c.verdict}</Typo.Subtext>
                  </div>
                </VStack>
              </div>
            </Card>
          ))}
        </VStack>
      </Block>

      <Block icon={<Lightbulb />} title="새로 알게 된 중요한 것">
        <div className={s.grid3}>
          {discoveries.map((d) => (
            <Card key={d.title} tone="brand" padding={20}>
              <VStack gap={8}>
                <Badge tone="neutral" size="sm">
                  {d.src}
                </Badge>
                <Typo.BodyLarge className={s.bold}>{d.title}</Typo.BodyLarge>
                <Typo.Subtext>{d.body}</Typo.Subtext>
              </VStack>
            </Card>
          ))}
        </div>
      </Block>

      <Block icon={<HelpCircle />} title="아직 아무도 못 찾은 것">
        <Card tone="subtle" padding={24} className={s.full}>
          <VStack gap={12}>
            <Typo.Body>
              펌웨어 서명 검증, SRP-350III 판매 종료 시점, 대량 주문 납기는 다시 찾아도 안 나왔어요. 이건
              제조사에 직접 물어봐야 해요. ①번 결과 끝에 빅솔론에 보낼 문의서 초안이 있어서 그대로 쓸 수 있어요.
            </Typo.Body>
            <Typo.Subtext className={s.subtle}>
              참고: 이 정리는 결과에 적힌 내용끼리 비교한 거고, 링크를 하나하나 열어보진 않았어요. 위 KC 번호 세 개
              (R-R-WHSS-BK3-31, R-R-BIK-SRP-350V, R-R-EKL-BE-M374B)는 RRA에서 진짜인지 한 번 더 확인하는 게 좋아요.
            </Typo.Subtext>
          </VStack>
        </Card>
      </Block>
    </MainLayout>
  );
}
