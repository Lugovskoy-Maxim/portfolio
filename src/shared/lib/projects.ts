import type { StaticImageData } from "next/image";
import catalog from "@/assets/tomilo.webp";
import slog from "@/assets/slog.webp";
import slogLight from "@/assets/slog-light.webp";
import order from "@/assets/order.webp";
import request from "@/assets/request.webp";
import home from "@/assets/android.webp";
import mobileCatalog from "@/assets/android-catalog.webp";
import offline from "@/assets/offline.webp";
import alice from "@/assets/alice.webp";
import { HERO_GITHUB } from "./constants";

export const categories = ["Веб", "ИИ", "Приложения"] as const;
export type Category = typeof categories[number];

export type Project = {
  id: string;
  title: string;
  type: string;
  categories: Category[];
  summary: string;
  details: string[];
  tech: string[];
  screens: { image: StaticImageData; caption: string }[];
  demo?: { url: string; label: string };
  repo?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "tomilo",
    title: "Tomilo Lib",
    type: "Fullstack",
    categories: ["Веб"],
    summary: "Платформа для чтения манги и манхвы. Читатель возвращается к нужной странице и продолжает читать в том же переводе.",
    details: [
      "Связал серверный API прогресса с историей чтения в интерфейсе. Из истории можно открыть последнюю главу на сохранённой позиции или сразу перейти к следующей главе у той же команды переводчиков.",
      "В ридере повторно использую изображения из кеша браузера. Если страница зависла при загрузке, ридер запрашивает её снова. Обновлять всю главу и искать место остановки не приходится.",
    ],
    tech: ["TypeScript", "React", "Next.js", "Redux Toolkit", "NestJS", "MongoDB", "Docker Compose"],
    screens: [{ image: catalog, caption: "Каталог Tomilo Lib с поиском и фильтрами" }],
    demo: { url: "https://tomilo-lib.ru", label: "Открыть Tomilo Lib" },
  },
  {
    id: "translator",
    title: "Manhwa / Manhua Translator",
    type: "ИИ-разработка",
    categories: ["ИИ"],
    summary: "Переводчик корейской манхвы и китайской маньхуа. Заменяет текст в репликах и собирает главу на русском языке.",
    details: [
      "Сделал интерфейс на Gradio для загрузки PDF, ZIP и отдельных изображений. EasyOCR распознаёт текст на страницах и определяет, где расположены реплики.",
      "Собираю реплики в пакеты и отправляю их в Grok API. Если основной переводчик недоступен, подключается Google Translate. Для сложных фраз добавил ручную правку.",
      "Программа вставляет русский текст на место исходных реплик и упаковывает готовые страницы в ZIP.",
    ],
    tech: ["Python", "EasyOCR", "Grok API", "Gradio", "Docker"],
    screens: [],
  },
  {
    id: "slog",
    title: "Слог",
    type: "Windows и macOS",
    categories: ["Приложения", "ИИ"],
    summary: "Утилита для исправления раскладки и опечаток. Словари и языковая модель работают на компьютере пользователя.",
    details: [
      "Добавил исправление неверной русской или английской раскладки, раскрытие сокращений и отмену последней замены. В настройках можно исключить приложения, где исправления мешают.",
      "Для неоднозначных опечаток учитываю предыдущее слово. Например, модель предлагает black tea для black teaa и football team для football teaa. Если у вариантов близкая частота, текст остаётся без изменений.",
    ],
    tech: ["C#", ".NET", "Windows", "macOS"],
    screens: [
      { image: slog, caption: "Проверка ввода и настройки исправлений" },
      { image: slogLight, caption: "Панель «Слога» в светлой теме" },
    ],
    demo: { url: "https://lugovskoy-maxim.github.io/slog-desktop/", label: "Сайт «Слога»" },
    repo: "slog-desktop",
  },
  {
    id: "mstyle",
    title: "Пропуска МСТИЛЬ",
    type: "Рабочий проект",
    categories: ["Веб"],
    summary: "Личный кабинет арендатора бизнес-центра. В одном окне можно заказать пропуск и обратиться в сервисную службу.",
    details: [
      "Разработал веб-приложение для арендаторов и сотрудников бизнес-центра. Арендатор выбирает тип пропуска, офис и дату визита. Сотрудник ресепшена видит заявку и отмечает приход и уход гостя.",
      "Для сервисных обращений добавил выбор категории, описание проблемы и переписку по заявке. На скриншотах показаны тестовые данные.",
    ],
    tech: ["TypeScript", "React", "Next.js", "NestJS", "MongoDB"],
    screens: [
      { image: order, caption: "Оформление гостевого пропуска" },
      { image: request, caption: "Заявка на обслуживание офиса" },
    ],
    demo: { url: "https://pass.mstyle.ru", label: "Открыть сервис" },
    repo: "pass24front",
  },
  {
    id: "android",
    title: "Tomilo Lib для Android",
    type: "Android",
    categories: ["Приложения"],
    summary: "Мобильный ридер с общей библиотекой для сайта и приложения. Главы можно скачать и читать без интернета.",
    details: [
      "Связал приложение с аккаунтом Tomilo Lib. В ленте можно продолжить начатую главу, а на полке найти отложенные серии.",
      "Реализовал вертикальное и постраничное чтение, настройку яркости и автопрокрутку. В разделе офлайн-чтения видны загрузки и объём памяти, который занимают главы.",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Android", "REST API"],
    screens: [
      { image: home, caption: "Лента и продолжение чтения" },
      { image: mobileCatalog, caption: "Поиск по каталогу в приложении" },
      { image: offline, caption: "Скачанные главы и управление памятью" },
    ],
    demo: { url: "https://www.rustore.ru/catalog/app/ru.tomilo.lib.mobile", label: "Смотреть в RuStore" },
  },
  {
    id: "alice",
    title: "Алиса × Gemini",
    type: "Голосовой ИИ",
    categories: ["ИИ", "Веб"],
    summary: "Навык для Алисы, который передаёт вопрос в Gemini и возвращает короткий ответ для озвучивания.",
    details: [
      "Написал сервер, который принимает запросы Яндекс Диалогов, вызывает Gemini API и возвращает ответ Алисе. Ключ модели хранится на сервере.",
      "Сделал панель для выбора модели, настройки стиля ответа и проверки диалога локально. Подготовил развёртывание на VPS через Docker Compose и Nginx.",
    ],
    tech: ["Node.js", "Gemini API", "Яндекс Диалоги", "Nginx", "Docker Compose"],
    screens: [{ image: alice, caption: "Локальная панель настройки навыка Алисы" }],
    repo: "alice-gemini-bridge",
  },
];

export const moreProjects = [
  { repo: "tomilo-lib-telegram-bot", name: "Tomilo Lib в Telegram", description: "Бот с поиском по каталогу, подпиской на новые главы и чтением в PDF.", stack: "Node.js · Telegraf" },
  { repo: "marketplace", name: "Маркетплейс", description: "Прототип магазина с корзиной, кошельком и оплатой в двух валютах.", stack: "Next.js · Redux Toolkit" },
  { repo: "nest_server_api", name: "Nest Server API", description: "Учебный проект REST API с авторизацией, ролями и журналом запросов.", stack: "NestJS · MongoDB" },
];

export function repoUrl(repo: string) {
  return `${HERO_GITHUB}/${repo}`;
}
