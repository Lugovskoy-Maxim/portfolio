import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/shared/lib/projects";
import Icon from "@/shared/ui/Icon";
import TranslationPanel from "./TranslationPanel";

export default function ProjectCard({ project }: { project: Project }) {
  const { id, title, type, screens, summary } = project;
  const preview = id === "android" ? screens.slice(0, 2) : screens.slice(0, 1);

  return (
    <article className="project">
      <Link href={`/projects/${id}`} aria-label={`Подробнее о проекте «${title}»`}>
        <div className={`project-preview ${id}`} aria-hidden="true">
          {id === "translator" ? <TranslationPanel /> : preview.map(screen => (
            <Image key={screen.caption} src={screen.image} alt="" />
          ))}
        </div>
        <div className="project-body">
          <div className="project-type">{type}</div>
          <div className="project-title"><h3>{title}</h3><Icon name="diagonal" /></div>
          <p>{summary}</p>
        </div>
      </Link>
    </article>
  );
}
