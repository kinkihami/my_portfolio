import { PROFILE_DATA } from "@/content/profile";

export function MetricCounters() {
  return (
    <ul className="figures">
      {PROFILE_DATA.metrics.map((m) => (
        <li key={m.value}>
          <b>{m.value}</b> {m.label}
        </li>
      ))}
    </ul>
  );
}
