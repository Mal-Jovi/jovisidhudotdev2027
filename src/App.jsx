import { useId, useSyncExternalStore } from "react";
import { Link, Routes, Route, useMatch } from "react-router-dom";
import "./css/base.css";
import "./css/navigation.css";
import AboutMe from "./components/AboutMe";
import Codex from "./components/projectPages/Codex";
import Dashes from "./components/projectPages/Dashes";
import ProjectsLayout from "./components/projectPages/ProjectsLayout";
import Noryo from "./components/projectPages/Noryo";
import Tooltip from "./components/Tooltip";
import Socials from "./components/Socials";

const projectsPath = "/projects";
const aboutMePath = "/aboutMe";
const mobileView = window.matchMedia("(max-width: 666px)");

function subscribeToMobileView(onChange) {
  mobileView.addEventListener("change", onChange);
  return () => mobileView.removeEventListener("change", onChange);
}

function App() {
  const resumeDescriptionId = useId();
  const isProjects = useMatch(`${projectsPath}/*`) !== null;
  const isProjectsIndex = useMatch(projectsPath) !== null;
  const isAboutMe = useMatch(aboutMePath) !== null;
  const isHome = useMatch("/") !== null;
  const isAboutMeCurrent = isAboutMe || isHome;
  const isMobile = useSyncExternalStore(
    subscribeToMobileView,
    () => mobileView.matches,
  );
  const aboutMe = <AboutMe showSocials={!isMobile} />;
  const aboutMainClass = isAboutMeCurrent ? "page-fade-in" : undefined;
  const pageClass = `pageContents${isProjectsIndex ? " projects-index" : ""}${isAboutMeCurrent ? " about-page" : ""}`;

  const resumeLink =
    "https://drive.google.com/file/d/1pAf5X_ptLDFz9aguG4zEytq653lMN5R6/view?usp=sharing";

  return (
    <div className={pageClass}>
      <header className="header">
        <div className="title">
          <h1 className="name-text">Jovi Sidhu</h1>
          <p>Frontend Engineer</p>
        </div>
        {isMobile && <Socials inert={!isAboutMeCurrent} />}
        <nav aria-label="Primary" className="navigation">
          <Link
            to={projectsPath}
            className={`button ${isProjects ? "active" : ""}`}
            aria-current={
              isProjectsIndex ? "page" : isProjects ? "location" : undefined
            }
          >
            projects
          </Link>
          <Tooltip
            id={resumeDescriptionId}
            text="PDF on Google Drive"
            showArrow
          >
            <a
              href={resumeLink}
              target="_blank"
              rel="noreferrer"
              className="button"
              aria-describedby={resumeDescriptionId}
            >
              resume
            </a>
          </Tooltip>
          <Link
            to={aboutMePath}
            className={`button ${isAboutMeCurrent ? "active" : ""}`}
            aria-current={isAboutMeCurrent ? "page" : undefined}
          >
            about me
          </Link>
        </nav>
      </header>
      <main className={isProjects ? "projects-main" : aboutMainClass}>
        <Routes>
          <Route path="/" element={aboutMe} />
          <Route path={projectsPath} element={<ProjectsLayout />}>
            <Route path="noryo" element={<Noryo />} />
            <Route path="dashes" element={<Dashes />} />
            <Route path="codex" element={<Codex />} />
          </Route>
          <Route path={aboutMePath} element={aboutMe} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
