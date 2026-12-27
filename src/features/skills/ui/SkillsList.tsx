import { skillsData } from "@/shared/lib/skills";

export default function SkillsList() {
  return (
    <dl className="skills">
      {skillsData.map(group => (
        <div key={group.title}>
          <dt>{group.title}</dt>
          <dd>{group.items.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}
