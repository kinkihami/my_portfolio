import type { PrimaryProject } from "@/content/projects";
import { ProjectPlate } from "./ProjectPlate";
import { StoreLinks } from "./StoreLinks";

export function ProjectCard({ project }: { project: PrimaryProject }) {
  return (
    <li className={`band tint-${project.tint}`}>
      <div>
        <h3>{project.title}</h3>
        <p className="lead">{project.subtitle}</p>
        <ul className="points">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <StoreLinks {...project} />
      </div>
      <ProjectPlate id={project.id} />
    </li>
  );
}
