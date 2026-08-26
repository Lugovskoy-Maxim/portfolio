"use client";

import { motion } from "framer-motion";
import { skillsData } from "@/shared/lib/skills";

export default function SkillsList() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 py-2 sm:grid-cols-2 lg:grid-cols-3">
        {skillsData.map((category, i) => (
          <motion.div
            key={category.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--primary)]/45"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <h3 className="border-b border-[var(--border-muted)] px-5 py-4 text-base font-semibold text-[var(--foreground)]">
              {category.title}
            </h3>
            <ul className="flex flex-wrap gap-2 p-5">
              {category.items.map((item, index) => (
                <li
                  key={index}
                  className="rounded-full bg-[var(--background-elevated)] px-2.5 py-1 text-xs text-[var(--foreground-muted)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
    </div>
  );
}
