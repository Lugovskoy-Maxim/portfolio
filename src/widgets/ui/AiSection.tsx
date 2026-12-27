import Link from "next/link";
import Icon from "@/shared/ui/Icon";

const examples = [
  {
    id: "translator", title: "Перевод глав",
    text: "Связал EasyOCR с Grok API. Распознаю текст на странице, перевожу реплики пакетами и вставляю их обратно. Для сложных фраз оставил возможность отредактировать перевод вручную.",
  },
  {
    id: "alice", title: "Голосовой помощник",
    text: "Подключил Gemini к Алисе через Яндекс Диалоги. В панели можно выбрать модель и задать формат ответа, например одну короткую фразу, которую удобно слушать.",
  },
  {
    id: "slog", title: "Локальная языковая модель",
    text: "В «Слоге» использую контекст для исправления опечаток. Одно и то же teaa после black превращается в tea, а после football — в team. Текст остаётся на устройстве.",
  },
];

export default function AiSection() {
  return (
    <section className="wrap section split" id="ai">
      <h2>ИИ-разработка</h2>
      <div className="examples">
        {examples.map(item => (
          <Link href={`/projects/${item.id}`} key={item.id}>
            <h3>{item.title}<Icon name="diagonal" size={18} /></h3>
            <p>{item.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
