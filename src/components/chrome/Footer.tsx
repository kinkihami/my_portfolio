import { PROFILE_DATA } from "@/content/profile";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__mark">{PROFILE_DATA.name}</p>
        <div className="footer__row">
          <span>{PROFILE_DATA.title}</span>
          <a href="#about">About</a>
          <a href="#projects">Apps</a>
          <a href={PROFILE_DATA.resumePdf} download>Resume</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
