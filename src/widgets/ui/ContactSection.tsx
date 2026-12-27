import Link from "next/link";
import { ContactLink } from "@/shared";
import { CONTACTS_LINKS } from "@/shared/lib/constants";
import { CV } from "@/shared/lib/cv";
import { RequestForm } from "@/features/contacts";
import Icon from "@/shared/ui/Icon";

export default function ContactSection({ full = false }: { full?: boolean }) {
  const Heading = full ? "h1" : "h2";
  return (
    <section className="wrap section split contact" id="contacts">
      <div>
        <Heading>Связаться со мной</Heading>
        <p>{CV.roles}</p>
        <strong>{CV.city} · {CV.salary}</strong>
        {!full && <Link className="text-link" href="/contacts">Обсудить вакансию <Icon name="right" size={18} /></Link>}
      </div>
      <div>
        {CONTACTS_LINKS.map(item => <ContactLink key={item.type} item={item} />)}
        {full && <RequestForm />}
      </div>
    </section>
  );
}
