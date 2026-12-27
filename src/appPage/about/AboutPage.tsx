import { AboutSection, SkillsSection, ContactSection } from "@/widgets";
import AiSection from "@/widgets/ui/AiSection";
import { CV } from "@/shared/lib/cv";

export default function AboutPage() {
  return (
    <>
      <section className="wrap section split intro">
        <h1>Обо мне</h1>
        <div>
          <p className="lead">Я {CV.name}. Живу в Москве, руковожу ИТ-отделом в МСТИЛЬ и разрабатываю собственные приложения.</p>
          <p>В ДНС я отвечал за работу сервисного центра, в ТрансСтрое — за сеть и поддержку сотрудников. Сейчас совмещаю управление ИТ с разработкой. Например, для МСТИЛЬ я сделал кабинет, через который арендаторы заказывают пропуска и обращаются в сервисную службу.</p>
        </div>
      </section>
      <AboutSection />
      <AiSection />
      <SkillsSection />
      <section className="wrap section split">
        <h2>Образование и курсы</h2>
        <dl className="skills">
          {CV.education.map(item => (
            <div key={item.place}><dt>{item.place}{item.year && ` · ${item.year}`}</dt><dd>{item.program}</dd></div>
          ))}
        </dl>
      </section>
      <ContactSection />
    </>
  );
}
