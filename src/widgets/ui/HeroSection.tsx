"use client";

import { motion } from "framer-motion";
import { UserProfile } from "@/entities";
import { ContactButtons } from "@/features/contacts";
import {
  HERO_DESCRIPTION,
} from "@/shared/lib/constants";
import { Button } from "@/shared/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative flex w-full max-w-6xl flex-col gap-12 px-4 py-16 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-24">
      <div className="flex flex-col gap-5 text-center lg:max-w-xl lg:text-left">
        <motion.p
          className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}
        >
          Web development · UX/UI
        </motion.p>
        <motion.h1
          className="text-3xl font-bold leading-tight text-[var(--foreground)] sm:text-4xl md:text-5xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Помогаю продуктам выглядеть <span className="text-[var(--primary)]">убедительно</span> и работать без лишнего.
        </motion.h1>
        <motion.p
          className="text-base text-[var(--foreground-muted)] sm:text-lg"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {HERO_DESCRIPTION}
        </motion.p>
        <motion.div
          className="flex flex-col gap-3 lg:items-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <ContactButtons />
          <Button variant="secondary" as="a" href="#projects">Посмотреть работы</Button>
        </motion.div>
      </div>
      <motion.div
        className="w-full max-w-xs self-center sm:max-w-sm lg:max-w-md"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <div className="hero-profile relative rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-lg)]">
          <UserProfile />
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border-muted)] pt-5 text-left">
            <div><p className="text-xl font-semibold text-[var(--foreground)]">UX/UI</p><p className="mt-1 text-xs text-[var(--foreground-muted)]">Сценарии и визуальный язык</p></div>
            <div><p className="text-xl font-semibold text-[var(--foreground)]">Web</p><p className="mt-1 text-xs text-[var(--foreground-muted)]">Next.js и TypeScript</p></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
