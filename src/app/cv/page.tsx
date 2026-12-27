import Link from "next/link";
import { CV } from "@/shared/lib/cv";
import { HERO_EMAIL, HERO_GITHUB, HERO_TELEGRAM } from "@/shared/lib/constants";
import { PROJECTS, repoUrl } from "@/shared/lib/projects";
import { PrintButton } from "@/features/cv/ui/PrintButton";
import Icon from "@/shared/ui/Icon";
import "./cv.css";

export const metadata = {
  title: "Резюме",
  description: "Опыт Максима Луговского в управлении ИТ, системном администрировании, fullstack-разработке и ИИ. Москва.",
};

const highlights: Record<string, string> = {
  tomilo: "На платформе для чтения манги и манхвы связал историю чтения с API прогресса. Читатель возвращается к последней позиции или открывает следующую главу в том же переводе. Настроил повторную загрузку зависших страниц и использование изображений из кеша браузера.",
  translator: "Автоматизировал перевод корейской манхвы и китайской маньхуа на русский. Программа принимает PDF, ZIP и изображения, распознаёт текст и переводит реплики через Grok API или резервный Google Translate. Добавил ручную правку, вставку текста на страницу и экспорт в ZIP.",
  slog: "Разработал утилиту для Windows и macOS, которая исправляет раскладку и опечатки с учётом предыдущего слова. Словари и языковая модель работают локально.",
  alice: "Подключил Gemini API к Яндекс Диалогам и сделал панель для настройки модели и проверки ответов голосового помощника.",
};

export default function CvPage() {
  return (
    <article className="cv">
      <div className="cv-actions">
        <Link href="/" className="text-link"><Icon name="left" size={17} /> На главную</Link>
        <div className="cv-tools">
          <PrintButton />
          <a className="button primary" href={`${process.env.NEXT_PUBLIC_BASE_PATH}/Maxim-Lugovskoy.pdf`} download="Maxim-Lugovskoy.pdf">
            Скачать PDF <Icon name="down" size={17} />
          </a>
        </div>
      </div>
      <header>
        <h1>{CV.name}</h1>
        <strong>{CV.city} · {CV.salary}</strong>
        <p>{CV.roles}</p>
        <div className="cv-contacts">
          <a href={`mailto:${HERO_EMAIL}`}>{HERO_EMAIL}</a>
          <a href={HERO_TELEGRAM}>Telegram @TomiloDev</a>
          <a href={HERO_GITHUB}>github.com/Lugovskoy-Maxim</a>
        </div>
      </header>
      <section>
        <h2>Опыт работы</h2>
        {CV.experience.map(job => (
          <div className="cv-entry" key={job.company}>
            <h3>{job.company} · {job.role}{job.period && <small>{job.period}</small>}</h3>
            <p>{job.description}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Собственные проекты</h2>
        {PROJECTS.filter(project => highlights[project.id]).map(project => {
          const link = project.repo ? repoUrl(project.repo) : project.demo?.url;
          return (
            <div className="cv-entry" key={project.id}>
              <h3>{link ? <a href={link}>{project.title}</a> : project.title}</h3>
              <p>{highlights[project.id]}</p>
              <small>{project.tech.join(", ")}</small>
            </div>
          );
        })}
      </section>
      <section>
        <h2>Образование и курсы</h2>
        {CV.education.map(item => (
          <p className="cv-school" key={item.place}>
            <strong>{item.year && `${item.year} · `}{item.place}</strong> — {item.program}
          </p>
        ))}
      </section>
    </article>
  );
}
