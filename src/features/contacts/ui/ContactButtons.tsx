import { Button } from "@/shared/ui/Button";
import CvLink from "@/shared/ui/CvLink";
import Icon from "@/shared/ui/Icon";

export default function ContactButtons() {
  return (
    <div className="hero-buttons">
      <Button as="a" href="#projects">Мои проекты <Icon name="down" size={18} /></Button>
      <CvLink className="button secondary"><Icon name="document" size={18} /> Резюме</CvLink>
    </div>
  );
}
