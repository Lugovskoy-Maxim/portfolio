"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Project } from "@/shared/lib/projects";
import Icon from "@/shared/ui/Icon";
import TranslationPanel from "./TranslationPanel";

export default function ProjectGallery({ screens }: Pick<Project, "screens">) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = screens[index];

  if (!screens.length) {
    return (
      <figure className="translation-example">
        <TranslationPanel original={index === 0} />
        <figcaption>
          <span>Пример перевода реплики</span>
          <div className="filters" role="group" aria-label="Язык примера">
            {["Оригинал", "Перевод"].map((item, i) => (
              <button type="button" key={item} onClick={() => setIndex(i)} aria-pressed={index === i}>{item}</button>
            ))}
          </div>
        </figcaption>
      </figure>
    );
  }

  const step = (delta: number) => setIndex(value => (value + delta + screens.length) % screens.length);
  const controls = screens.length > 1 && (
    <div className="gallery-controls">
      <button type="button" onClick={() => step(-1)} aria-label="Предыдущий скриншот"><Icon name="left" /></button>
      <span>{index + 1} / {screens.length}</span>
      <button type="button" onClick={() => step(1)} aria-label="Следующий скриншот"><Icon name="right" /></button>
    </div>
  );

  return (
    <figure className="gallery" onKeyDown={event => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    }}>
      <button type="button" className="gallery-open" onClick={() => dialog.current?.showModal()} aria-label={`Увеличить — ${current.caption}`}>
        <Image priority src={current.image} alt={current.caption} />
        <span><Icon name="expand" /></span>
      </button>
      <figcaption><span aria-live="polite">{current.caption}</span>{controls}</figcaption>
      <dialog ref={dialog} aria-label="Скриншоты проекта" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="viewer">
          <div className="viewer-actions">
            <span aria-live="polite">{current.caption}</span>
            {controls}
            <button type="button" aria-label="Закрыть" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          </div>
          <div className="viewer-image" key={current.image.src}>
            <Image src={current.image} alt={current.caption} />
          </div>
        </div>
      </dialog>
    </figure>
  );
}
