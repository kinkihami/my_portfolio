import { PRIMARY_PROJECTS } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

export function ProductBands() {
  return (
    <section id="projects" className="products">
      <div className="container">
        <h2>Three products, live on both stores</h2>
        <ul className="bands">
          {PRIMARY_PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}
