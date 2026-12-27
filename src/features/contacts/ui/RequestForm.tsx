"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/shared/ui/Button";
import { HERO_EMAIL } from "@/shared/lib/constants";

export default function RequestForm() {
  const [prepared, setPrepared] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Предложение от ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("contact")}`);
    setPrepared(true);
    window.location.href = `mailto:${HERO_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="request-form" onSubmit={submit}>
      <h2>Обсудить вакансию или проект</h2>
      <label>Ваше имя<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Telegram или почта<input name="contact" required maxLength={150} /></label>
      <label>Расскажите о предложении<textarea name="message" rows={4} required maxLength={1000} /></label>
      <Button type="submit">Открыть письмо</Button>
      <p role="status">{prepared ? "Если почтовое приложение не открылось, скопируйте текст и напишите на " + HERO_EMAIL + "." : "Черновик откроется в вашем почтовом приложении. Вы сможете проверить письмо перед отправкой."}</p>
    </form>
  );
}
