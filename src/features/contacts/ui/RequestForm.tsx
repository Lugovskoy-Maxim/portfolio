"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/shared/ui/Button";
import { HERO_EMAIL } from "@/shared/lib/constants";

export default function RequestForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Заявка с портфолио от ${name || "клиента"}`);
    const body = encodeURIComponent(`Имя: ${name}\nКонтакт: ${contact}\n\nЗадача:\n${message}`);
    window.location.href = `mailto:${HERO_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={submit} className="flex w-full flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-md)] sm:p-6">
      <div><p className="text-lg font-semibold text-[var(--foreground)]">Обсудить проект</p><p className="mt-1 text-sm leading-relaxed text-[var(--foreground-muted)]">Заполните короткий бриф — письмо откроется в вашем почтовом приложении.</p></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-xs text-[var(--foreground-muted)]">Как к вам обращаться<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Ваше имя" className="rounded-lg border border-[var(--border)] bg-[var(--background-elevated)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-subtle)] focus:border-[var(--primary)]" /></label>
        <label className="flex flex-col gap-1.5 text-xs text-[var(--foreground-muted)]">Telegram или email<input required value={contact} onChange={(event) => setContact(event.target.value)} placeholder="@username" className="rounded-lg border border-[var(--border)] bg-[var(--background-elevated)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-subtle)] focus:border-[var(--primary)]" /></label>
      </div>
      <label className="flex flex-col gap-1.5 text-xs text-[var(--foreground-muted)]">Что нужно сделать<textarea required value={message} onChange={(event) => setMessage(event.target.value)} rows={4} placeholder="Например: нужен сайт для сервиса, есть макеты, запуск в октябре" className="resize-y rounded-lg border border-[var(--border)] bg-[var(--background-elevated)] px-3 py-2.5 text-sm leading-relaxed text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-subtle)] focus:border-[var(--primary)]" /></label>
      <div className="flex flex-wrap items-center gap-3"><Button type="submit">Отправить заявку →</Button><span className="text-xs text-[var(--foreground-subtle)]">Обычно отвечаю в течение дня</span></div>
    </form>
  );
}
