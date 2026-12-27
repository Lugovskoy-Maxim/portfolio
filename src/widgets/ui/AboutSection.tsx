import CvLink from "@/shared/ui/CvLink";
import { CV } from "@/shared/lib/cv";
import Icon from "@/shared/ui/Icon";

export default function AboutSection() {
  return (
    <section className="wrap section split" id="experience">
      <div>
        <h2>Опыт работы</h2>
        <CvLink className="text-link">Полное резюме <Icon name="right" size={18} /></CvLink>
      </div>
      <ol className="jobs">
        {CV.experience.map(job => (
          <li key={job.company}>
            <div className="job-header"><h3>{job.company}</h3>{job.period && <span>{job.period}</span>}</div>
            <strong>{job.role}</strong>
            <p>{job.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
