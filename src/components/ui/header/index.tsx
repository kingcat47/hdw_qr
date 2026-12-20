import { BookOpen, Columns3, FileStack, FlaskConical, Presentation, Trophy } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import HeaderItem from "@/components/ui/header/header-item";

import s from "./styles.module.scss";

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className={s.header}>
      <div className={s.header_content}>
        <div className={s.right}>
          <Link to="/" className={s.logoLink}>
            <span className={s.logoMark}>QR</span>
            <span className={s.logoText}>영수증 프린터 조사</span>
          </Link>
          <nav className={s.items} aria-label="주요 메뉴">
            <HeaderItem text={"요약"} icon={Trophy} href={"/"} isActive={pathname === "/"} />
            <HeaderItem text={"평가 기준"} icon={BookOpen} href={"/criteria"} isActive={pathname.startsWith("/criteria")} />
            <HeaderItem text={"PPT"} icon={Presentation} href={"/deck"} isActive={pathname.startsWith("/deck")} />
            <span className={s.divider}>부록</span>
            <HeaderItem text={"모델 전체"} icon={Columns3} href={"/compare"} isActive={pathname.startsWith("/compare")} />
            <HeaderItem text={"조사 원문"} icon={FlaskConical} href={"/research"} isActive={pathname.startsWith("/research")} />
            <HeaderItem text={"상세 분석"} icon={FileStack} href={"/result"} isActive={pathname.startsWith("/result")} />
          </nav>
        </div>
      </div>
    </header>
  );
}
