import { MainLayout } from "@/components/layout";
import { SectionTitle } from "@/components/only-page/common/section-title";
import bs from "@/components/only-page/brief/styles.module.scss";
import cs from "@/components/only-page/connect/styles.module.scss";
import CheckList from "@/components/only-page/demo/check-list";
import PrinterTable from "@/components/only-page/demo/printer-table";
import ReceiptPreview from "@/components/only-page/demo/receipt-preview";
import s from "@/components/only-page/demo/styles.module.scss";
import { Badge, Typo, VStack } from "@/components/ui";
import { buyChecks, DEMO_CHECKED, demoSteps, kcCases, kcLink, printConclusion, printReasons, qrLimit } from "@/data/demo";

export default function Demo() {
  return (
    <MainLayout>
      <section className={bs.verdict}>
        <div>
          <h1 className={bs.verdictTitle}>사내 시연은 XP-80T로 먼저 찍어 봐요</h1>
          <Typo.Body>
            지금 목표는 원하는 내용이 종이로 나오는지 보는 거예요. 외부에 보여 주거나 납품할 때는 KC가 있는 SRP-350III를 써요.
          </Typo.Body>
        </div>
        <div className={bs.stats}>
          <div className={bs.stat}>
            <strong className={s.price}>48,980원</strong>
            <span>XP-80T 랜 모델</span>
          </div>
          <div className={bs.stat}>
            <strong className={s.price}>283,200원</strong>
            <span>SRP-350III 랜 모델</span>
          </div>
        </div>
      </section>

      <VStack gap={16} fullWidth>
        <SectionTitle title="중국 프린터까지 넣은 비교" desc={`${DEMO_CHECKED}에 판매 페이지와 제조사 페이지를 열어 확인했어요. 필수 기준 M1~M8 판정과는 따로 봐 주세요.`} />
        <PrinterTable />
        <div className={s.note}>
          <b>XP-80T를 사기 전에</b>
          <ul className={cs.list}>
            {buyChecks.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle title="종이에는 QR을 찍어요" />
        <div className={s.twoCol}>
          <div>
            <ol className={s.reasons}>
              {printReasons.map((r) => (
                <li key={r.title}>
                  <div>
                    <b>{r.title}</b>
                    <span>{r.body}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p className={s.conclusion}>{printConclusion}</p>
            <p className={s.note}>
              <b>알아 둘 점</b> {qrLimit}
            </p>
          </div>
          <ReceiptPreview />
        </div>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle title="지금 있는 iPad로 연결하기" />
        <ol className={s.steps}>
          {demoSteps.map((x) => (
            <li key={x.title}>
              <b>{x.title}</b>
              <span>{x.body}</span>
            </li>
          ))}
        </ol>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle title="찍어 보고 확인할 것" desc="체크한 내용은 이 브라우저에만 저장돼요. 통과 기준은 제안값이에요." />
        <CheckList />
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle title="사내 테스트에도 KC가 필요한가요?" desc="조문을 읽고 해석한 내용이에요. 법률 자문은 아니에요." />
        <div className={cs.scroll}>
          <table className={cs.table}>
            <thead>
              <tr>
                <th scope="col">경우</th>
                <th scope="col">답</th>
                <th scope="col">이유</th>
              </tr>
            </thead>
            <tbody>
              {kcCases.map((k) => (
                <tr key={k.when}>
                  <th scope="row">{k.when}</th>
                  <td>
                    <Badge tone={k.tone} size="sm">{k.answer}</Badge>
                  </td>
                  <td>{k.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <span className={cs.links}>
          <a href={kcLink.url} target="_blank" rel="noreferrer">{kcLink.title}</a>
        </span>
      </VStack>
    </MainLayout>
  );
}
