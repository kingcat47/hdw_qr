import s from "./styles.module.scss";

// 종이에 찍힐 모습 미리보기. QR과 글자는 모두 예시값이에요.
export default function ReceiptPreview() {
  return (
    <figure className={s.receiptWrap}>
      <div className={s.receipt}>
        <span className={s.demoMark}>시연용</span>
        <strong className={s.receiptTitle}>투표 확인 영수증</strong>
        <img src="/demo-qr.svg" alt="예시 QR 코드" className={s.qr} />
        <dl>
          <div><dt>투표 이름</dt><dd>시연 투표</dd></div>
          <div><dt>투표 시각</dt><dd>2026-12-22 09:00</dd></div>
          <div><dt>거래 주소</dt><dd className={s.mono}>0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef</dd></div>
        </dl>
      </div>
      <figcaption>출력 예시예요. 후보 이름은 글자로 찍지 않아요.</figcaption>
    </figure>
  );
}
