import { Badge, Card, Typo, VStack } from "@/components/ui";
import type { BadgeTone } from "@/components/ui/badge";
import ModelImage from "@/components/only-page/compare/model-image";
import { combos, constraints, costs, fitLabel, tracks, type Fit, type Link } from "@/data/connect";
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
          <Check text={c.check} />
          <Links items={c.links} />
        </Card>
      ))}
    </div>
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
