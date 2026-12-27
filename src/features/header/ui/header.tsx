"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import CvLink from "@/shared/ui/CvLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HERO_GITHUB, HERO_TELEGRAM } from "@/shared/lib/constants";
import Icon from "@/shared/ui/Icon";
import github from "../../../../public/media/git.svg";
import telegram from "../../../../public/media/tg.svg";

const links = [
  { href: "/#projects", text: "Проекты" },
  { href: "/#experience", text: "Опыт" },
  { href: "/#ai", text: "ИИ-разработка" },
  { href: "/about", text: "Обо мне" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const close = () => setOpen(false);
  return (
    <header className="site-header"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          close();
          trigger.current?.focus();
        }
      }}
    >
      <div className="wrap header-inner">
        <Link href="/" className="monogram" aria-label="Максим Луговской, главная" onClick={close}>
          <svg width="64" height="36" viewBox="0 0 64 36" aria-hidden="true" fill="currentColor">
            <path d="M1 32 8 4h8l5 14L33 4h8l-7 28h-8l4-16-12 13-5-13-4 16ZM38 32l7-28h8l-5 21h15l-2 7Z" />
          </svg>
        </Link>
        <button className="menu-toggle" type="button" ref={trigger} aria-controls="navigation" aria-expanded={open}
          onClick={() => setOpen(!open)} aria-label={open ? "Закрыть меню" : "Открыть меню"}>
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
        <nav id="navigation" className={open ? "nav is-open" : "nav"} aria-label="Основное меню">
          {links.map(({href, text}) => (
            <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : undefined}>{text}</Link>
          ))}
          <CvLink className="mobile-only" onClick={close}>Резюме</CvLink>
          <Link className="mobile-only" href="/contacts" onClick={close}>Контакты</Link>
        </nav>
        <div className="header-actions">
          <a className="social" href={HERO_GITHUB} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Image src={github} alt="" width={23} height={23} /></a>
          <a className="social" href={HERO_TELEGRAM} aria-label="Telegram" target="_blank" rel="noopener noreferrer"><Image src={telegram} alt="" width={23} height={23} /></a>
          <Link href="/contacts" className="header-cta" onClick={close}>Связаться <Icon name="diagonal" size={16} /></Link>
        </div>
      </div>
    </header>
  );
}
