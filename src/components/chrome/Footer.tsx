import { PROFILE_DATA } from "@/content/profile";

const { name, email, linkedinUrl, githubUrl, location } = PROFILE_DATA;

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__line">Let&rsquo;s build something great.</p>
        <div className="footer__links">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <div className="footer__legal">
          <span>© {new Date().getFullYear()} {name}</span>
          <span>{location}</span>
        </div>
      </div>
    </footer>
  );
}
