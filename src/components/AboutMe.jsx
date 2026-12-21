import "../css/aboutMe.css";
import telusLogo from "../assets/telusLogo.svg";
import reactLogo from "../assets/reactLogo.svg";
import nextjsLogo from "../assets/nextjsLogo.svg";
import Socials from "./Socials";

import GitHubStats from "./GitHubStats";

const AboutMe = ({ showSocials = true }) => {
  return (
    <>
      <div className="about-me">
        <p>
          Hi, I'm Jovi, a front-end developer from Canada who has worked across
          the design and development process on large, complex apps and rapidly
          built projects from scratch, often with
          {"\u00A0\u00A0"}
          <span className="logoWrapper">
            <img src={reactLogo} alt="React" className="reactLogo" />
          </span>
          {"\u00A0"}and{"\u00A0"}
          <span className="logoWrapper">
            <img src={nextjsLogo} alt="Next.js" className="nextjsLogo" />
          </span>
          .
          <br />
          <br />I have 5+ years of experience at{"\u00A0\u00A0"}
          <span className="logoWrapper">
            <img src={telusLogo} alt="TELUS" className="telusLogo" />
          </span>
          {"\u00A0\u00A0"}
          building out micro-frontends, maintaining common component libraries,
          and more.
          <br />
          <br />I am constantly building projects to explore my ideas and expand
          my experience with modern tools.
        </p>
      </div>
      {showSocials && <Socials />}
      <GitHubStats />
    </>
  );
};

export default AboutMe;
