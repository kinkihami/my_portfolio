import { SECONDARY_PROJECTS } from "@/content/projects";

export function SecondaryProjects() {
  return (
    <section className="other">
      <div className="container">
        <h2>Other apps I worked on</h2>
        <ul className="index">
          {SECONDARY_PROJECTS.map((p) => (
            <li key={p.id}>
              <h3>{p.title}</h3>
              <p className="index__line">{p.summary}</p>
              <p className="index__meta">{p.context}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
