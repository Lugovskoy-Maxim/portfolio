import Link from "next/link";
import CvLink from "@/shared/ui/CvLink";
import { CV } from "@/shared/lib/cv";
import Icon from "@/shared/ui/Icon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} {CV.name}</span>
        <nav aria-label="Ссылки в подвале">
          <Link href="/projects">Все проекты</Link>
          <CvLink>Резюме</CvLink>
          <Link href="/contacts">Контакты</Link>
        </nav>
        <a href="#top">Наверх <Icon name="up" size={15} /></a>
      </div>
    </footer>
  );
}
