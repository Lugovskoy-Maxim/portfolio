import Image from "next/image";
import telegram from "../../../public/media/tg.svg";
import github from "../../../public/media/git.svg";
import email from "../../../public/media/email.svg";
import Icon from "./Icon";

const icons: Record<string, string> = { telegram, github, email };

export default function ContactLink({ item }: { item: { title: string; type: string; link: string } }) {
  return (
    <a className="contact-link" href={item.link}>
      <Image src={icons[item.type]} alt="" width={24} height={24} />
      {item.title}
      <Icon name="diagonal" size={19} />
    </a>
  );
}
