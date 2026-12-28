import { PROFILE_DATA } from "@/content/profile";
import { MetricCounters } from "./MetricCounters";

export function AboutBio() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="head head--split">
          <h2>From first screen to store release</h2>
          <p className="lead">{PROFILE_DATA.bio}</p>
        </div>
        <MetricCounters />
      </div>
    </section>
  );
}
