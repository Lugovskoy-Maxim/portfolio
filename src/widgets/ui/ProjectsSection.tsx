"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS, categories, moreProjects, repoUrl, type Category } from "@/shared/lib/projects";
import { ProjectCard } from "@/features/projects";
import Icon from "@/shared/ui/Icon";

export default function ProjectsSection({ full = false }: { full?: boolean }) {
  const [filter, setFilter] = useState<Category | "Все">("Все");
  const projects = PROJECTS.filter(item => filter === "Все" || item.categories.includes(filter));
  const Heading = full ? "h1" : "h2";
  return (
    <section className="wrap section projects" id="projects" aria-labelledby="projects-heading">
      <div className="section-head">
        <Heading id="projects-heading">{full ? "Все проекты" : "Избранные проекты"}</Heading>
        <div className="filters" role="group" aria-label="Направление разработки">
          {(["Все", ...categories] as const).map(item => (
            <button type="button" aria-pressed={filter === item} key={item} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">Проектов в подборке — {projects.length}</span>
      <div className="project-grid">
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      {full ? (
        <section className="other-projects" id="github">
          <h2>Ещё на GitHub</h2>
          {moreProjects.map(item => (
            <a key={item.repo} className="repo-row" href={repoUrl(item.repo)} target="_blank" rel="noopener noreferrer">
              <strong>{item.name}</strong><span>{item.description}</span>
              <small>{item.stack}</small><Icon name="diagonal" size={18} />
            </a>
          ))}
        </section>
      ) : (
        <Link className="text-link more" href="/projects#github">Ещё проекты на GitHub <Icon name="right" size={18} /></Link>
      )}
    </section>
  );
}
