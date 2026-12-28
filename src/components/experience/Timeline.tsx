import { EXPERIENCES } from "@/content/experience";

export function Timeline() {
  return (
    <section id="experience" className="experience">
      <div className="container experience__grid">
        <h2>Three teams since March 2024</h2>
        <ol className="jobs">
          {EXPERIENCES.map((e) => (
            <li key={e.id}>
              <h3>{e.role}</h3>
              <p className="jobs__meta">
                <span>{e.company}</span>
                <span>{e.period}</span>
              </p>
              {e.highlights.map((h) => (
                <p key={h}>{h}</p>
              ))}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
