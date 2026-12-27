import { notFound } from "next/navigation";
import Link from "next/link";
import { PROJECTS, repoUrl } from "@/shared/lib/projects";
import ProjectGallery from "@/features/projects/ui/ProjectGallery";
import { Button } from "@/shared/ui/Button";
import Icon from "@/shared/ui/Icon";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PROJECTS.map(({ id }) => ({ id }));
}

async function getProject({ params }: Props) {
  const { id } = await params;
  const project = PROJECTS.find(entry => entry.id === id);
  if (!project) notFound();
  return project;
}

export async function generateMetadata(props: Props) {
  const { title, summary } = await getProject(props);
  return { title, description: summary };
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  const { title, type, summary, details, tech, demo, repo, screens } = project;
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  return (
    <article className="wrap case">
      <Link href="/projects" className="text-link"><Icon name="left" size={18} /> Все проекты</Link>
      <div className="case-layout">
        <div className="case-heading">
          <span className="project-type">{type}</span>
          <h1>{title}</h1>
          <p className="lead">{summary}</p>
        </div>
        <ProjectGallery screens={screens} key={project.id} />
        <div className="case-body">
          <h2>Что я сделал</h2>
          {details.map(text => <p key={text}>{text}</p>)}
          <ul className="stack" aria-label="Технологии">{tech.map(item => <li key={item}>{item}</li>)}</ul>
          {(demo || repo) && (
            <div className="actions">
              {demo && <Button as="a" href={demo.url} target="_blank">{demo.label}<Icon name="diagonal" size={16} /></Button>}
              {repo && <Button as="a" href={repoUrl(repo)} target="_blank" variant="secondary">Код на GitHub <Icon name="diagonal" size={16} /></Button>}
            </div>
          )}
        </div>
      </div>
      <Link href={`/projects/${next.id}`} className="next-case">Следующий проект <strong>{next.title} <Icon name="right" /></strong></Link>
    </article>
  );
}
