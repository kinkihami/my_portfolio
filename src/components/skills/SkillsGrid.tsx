import { SKILL_GROUPS } from "@/content/skills";

export function SkillsGrid() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>What I build with</h2>
        <ul className="kit">
          {SKILL_GROUPS.map((g) => (
            <li
              key={g.id}
              className={`kit__cell tint-${g.tint}`}
              style={{ "--span": g.span } as React.CSSProperties}
            >
              <h3>{g.category}</h3>
              <p className="kit__items">{g.items.join(", ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
