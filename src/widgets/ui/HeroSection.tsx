import { UserProfile } from "@/entities";
import { ContactButtons } from "@/features/contacts";
import { USER_STATUS } from "@/shared/lib/constants";
import { CV } from "@/shared/lib/cv";
import Icon from "@/shared/ui/Icon";

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="availability">
            <span>{USER_STATUS}</span>
            <span><Icon name="pin" size={16} />{CV.city}</span>
          </div>
          <h1 id="name">Максим<br />Луговской<span aria-hidden="true" /></h1>
          <p>Руковожу ИТ-отделом в МСТИЛЬ. Разрабатываю веб‑сервисы, приложения и ИИ‑решения.</p>
          <ContactButtons />
        </div>
        <UserProfile />
      </div>
    </section>
  );
}
