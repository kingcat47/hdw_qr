import { Badge, Card, Typo, VStack } from "@/components/ui";
import type { BadgeTone } from "@/components/ui/badge";
import ModelImage from "@/components/only-page/compare/model-image";
import { combos, constraints, costs, fitLabel, nfc, tracks, type Fit, type Link } from "@/data/connect";
import { hookupOrder, hookups, markText, type Mark } from "@/data/hookup";
import { models } from "@/data/models";
import s from "./styles.module.scss";

const fitTone: Record<Fit, BadgeTone> = { ok: "success", cond: "warning", no: "danger" };

function Links({ items }: { items: Link[] }) {
  if (!items.length) return null;
  return (
    <span className={s.links}>
      {items.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
          {l.title}
        </a>
      ))}
    </span>
  );
}

function Check({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className={s.check}>
      <b>확인 필요</b> {text}
    </p>
  );
}

// 단말 × 배포 방식마다 USB와 유선 랜이 되는지
export function ComboTable() {
  return (
    <VStack gap={12} fullWidth>
      <div className={s.scroll}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">단말 · 배포 방식</th>
              <th scope="col">USB 직결</th>
              <th scope="col">유선 랜(이더넷)</th>
            </tr>
          </thead>
          <tbody>
            {combos.map((c) => (
              <tr key={c.device + c.deploy}>
                <th scope="row">
                  {c.device}
                  <span className={s.sub}>{c.deploy}</span>
                  <Links items={c.links} />
                </th>
                {[c.usb, c.lan].map((x, i) => (
                  <td key={i}>
                    <Badge tone={fitTone[x.fit]} size="sm">
                      {fitLabel[x.fit]}
                    </Badge>
                    <p>{x.text}</p>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={s.grid3}>
        {constraints.map((c) => (
          <Card key={c.title} tone="subtle" padding={20}>
            <VStack gap={8}>
              <Typo.Body className={s.bold}>{c.title}</Typo.Body>
              <Typo.Subtext className={s.subtle}>{c.body}</Typo.Subtext>
              <Check text={c.check} />
              <Links items={c.links} />
            </VStack>
          </Card>
        ))}
      </div>
    </VStack>
  );
}

// 모델별로 iPad를 쓸 때와 Android를 쓸 때 드는 돈
export function CostCards() {
  return (
    <div className={s.grid3}>
      {costs.map((c) => (
        <Card key={c.id} padding={20} className={s.cost}>
          <ModelImage model={models.find((m) => m.id === c.id)!} size="sm" />
          <div className={s.head}>
            <Typo.BodyLarge className={s.bold}>{c.name}</Typo.BodyLarge>
            <Typo.Subtext className={s.subtle}>{c.kind}</Typo.Subtext>
          </div>
          <dl className={s.pay}>
            {([["iPad", c.ipad], ["Android · 미니PC", c.android]] as const).map(([label, x]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <b>{x.cost}</b>
                  <span>{x.how}</span>
                </dd>
              </div>
            ))}
          </dl>
          <ul className={s.list}>
            {c.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {c.warn && <p className={s.warn}>{c.warn}</p>}
          <Check text={c.check} />
          <Links items={c.links} />
        </Card>
      ))}
    </div>
  );
}

// 통과 모델 8개: SDK, MFi, USB·유선 랜 가격
export function HookupTable() {
  return (
    <div className={s.scroll}>
      <table className={s.table}>
        <thead>
          <tr>
            <th scope="col">모델</th>
            <th scope="col">iOS SDK</th>
            <th scope="col">Android SDK</th>
            <th scope="col">iPad USB (MFi)</th>
            <th scope="col">USB로 쓸 때</th>
            <th scope="col">유선 랜으로 쓸 때</th>
          </tr>
        </thead>
        <tbody>
          {hookupOrder.map((id) => {
            const h = hookups[id];
            const m = models.find((x) => x.id === id)!;
            const mark = (x: Mark) => <span className={x === "yes" ? s.good : s.up}>{markText[x]}</span>;
            return (
              <tr key={id}>
                <th scope="row">
                  {m.maker === "Epson" ? "엡손" : "빅솔론"} {m.name}
                  <Links items={h.links} />
                </th>
                <td>{mark(h.ios)}</td>
                <td>{mark(h.android)}</td>
                <td>{mark(h.mfi)}</td>
                <td>{h.usb}</td>
                <td>{h.lan}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function NfcCard() {
  return (
    <Card padding={24} className={s.nfc}>
      <div>
        <Typo.Body className={s.bold}>확인한 것</Typo.Body>
        <ul className={s.list}>{nfc.facts.map((x) => <li key={x}>{x}</li>)}</ul>
        <Links items={nfc.links} />
      </div>
      <div>
        <Typo.Body className={s.bold}>정하거나 물어볼 것</Typo.Body>
        <ul className={s.list}>{nfc.todo.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </Card>
  );
}

export function TrackCards() {
  return (
    <div className={s.grid2}>
      {tracks.map((t) => (
        <Card key={t.no} padding={24} className={s.track}>
          <div className={s.head}>
            <Badge tone="brand">{t.no}</Badge>
            <Typo.BodyLarge className={s.bold}>{t.title}</Typo.BodyLarge>
            <Typo.Subtext className={s.subtle}>{t.when}</Typo.Subtext>
          </div>
          {t.options.map((o) => (
            <div key={o.name} className={s.option}>
              <b>{o.name}</b>
              <span>{o.body}</span>
            </div>
          ))}
          <div className={s.pros}>
            <div>
              <b className={s.good}>좋은 점</b>
              <ul className={s.list}>{t.good.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <b className={s.bad}>감수할 점</b>
              <ul className={s.list}>{t.cost.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
