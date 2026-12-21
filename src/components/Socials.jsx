import "../css/socials.css";
import linkedinLogo from "../assets/linkedinLogo.svg";
import githubLogo from "../assets/githubLogo.svg";

const Socials = ({ inert = false }) => {
  return (
    <nav className="socials" aria-label="Social profiles" inert={inert}>
      <a
        href="https://www.linkedin.com/in/jovi-sidhu/"
        target="_blank"
        rel="noreferrer"
        aria-label="Jovi Sidhu on LinkedIn"
      >
        <img src={linkedinLogo} alt="" className="favicon" />
      </a>
      <a
        href="https://github.com/Mal-Jovi"
        target="_blank"
        rel="noreferrer"
        aria-label="Jovi Sidhu on GitHub"
      >
        <img src={githubLogo} alt="" className="favicon" />
      </a>
    </nav>
  );
};

export default Socials;
