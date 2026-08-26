"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/shared/ui/Button";

interface ProjectCardProps {
  project: {
    id: number;
    title: string;
    eyebrow?: string;
    description: string;
    technologies: string[];
    demo?: string;
    code?: string;
    image: string;
    accent?: string;
    featured?: boolean;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const accentClass = project.accent === "violet" ? "from-violet-500/55" : project.accent === "amber" ? "from-amber-400/55" : "from-cyan-400/55";
  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--primary)]/60 hover:bg-[var(--surface-hover)]"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[var(--background-elevated)]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${accentClass} via-transparent to-transparent opacity-70`} />
        {project.featured && <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">Основной проект</span>}
      </div>
      <div className="flex flex-1 flex-col gap-3 border-t border-[var(--border-muted)] p-5">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="rounded-full bg-[var(--primary-muted)] px-2.5 py-1 text-[11px] font-medium text-[var(--primary)]"
            >
              {tech}
            </span>
          ))}
        </div>
        {project.eyebrow && <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--foreground-subtle)]">{project.eyebrow}</p>}
        <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
          {project.title}
        </h3>
        <p className="flex-1 text-sm text-[var(--foreground-muted)] leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.demo && (
            <Button as="a" href={project.demo} variant="primary">
              Демо →
            </Button>
          )}
          {project.code && <Button as="a" href={project.code} variant="secondary" target="_blank">Код ↗</Button>}
        </div>
      </div>
    </motion.article>
  );
}
