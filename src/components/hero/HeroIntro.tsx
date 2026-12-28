import { PROFILE_DATA } from "@/content/profile";
import { Button } from "@/components/ui/button";
import { AppTray } from "./AppTray";

export function HeroIntro() {
  return (
    <section id="hero" className="hero">
      <div className="hero__light" aria-hidden="true" />
      <div className="container hero__grid">
        <div>
          <h1>{PROFILE_DATA.headline}</h1>
          <p className="lead">{PROFILE_DATA.tagline}</p>
          <div className="actions">
            <Button variant="primary" asChild>
              <a href="#contact">Get in touch</a>
            </Button>
            <Button asChild>
              <a href={PROFILE_DATA.resumePdf} download>
                Download resume
              </a>
            </Button>
          </div>
        </div>
        <AppTray />
      </div>
    </section>
  );
}
