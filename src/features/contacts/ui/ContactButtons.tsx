import { Button } from "@/shared/ui/Button";
import Icon from "@/shared/ui/Icon";

export default function ContactButtons() {
  return (
    <div className="hero-buttons">
      <Button as="a" href="#projects">Мои проекты <Icon name="down" size={18} /></Button>
      <Button as="a" href="/cv" variant="secondary"><Icon name="document" size={18} /> Резюме</Button>
    </div>
  );
}
