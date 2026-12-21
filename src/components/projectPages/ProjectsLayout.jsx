import { useId, useRef } from "react";
import { NavLink, Outlet, useMatch } from "react-router-dom";
import ProjectScrollIndicator from "./ProjectScrollIndicator";
import "../../css/projects.css";

const projectGroups = {
  Applications: [
    {
      path: "noryo",
      title: "Noryo",
      type: "FullStack Desktop App",
      dates: "2026 – Present",
    },
    {
      path: "dashes",
      title: "Dashes",
      type: "MacOS/iOS App",
      dates: "Released in Apple TestFlight",
    },
  ],
  "Design Studies": [{ path: "codex", title: "Codex" }],
};

const projects = Object.values(projectGroups).flat();

export default function ProjectsLayout() {
  const contentRef = useRef(null);
  const directoryRef = useRef(null);
  const projectTitleId = useId();
  const match = useMatch("/projects/:project");
  const projectPath = match?.params.project.toLowerCase();
  const project = projects.find(({ path }) => path === projectPath);

  return (
    <>
      {project && (
        <ProjectScrollIndicator key={project.path} contentRef={contentRef} />
      )}
      <div className="projects-container" ref={contentRef}>
        <nav
          ref={directoryRef}
          tabIndex={-1}
          className="project-directory page-fade-in"
          aria-label="Project directory"
        >
          {Object.entries(projectGroups).map(([group, entries]) => (
            <div key={group}>
              <h2 className="project-group-title">{group}</h2>
              <ul className="project-group-links">
                {entries.map(({ path, title }) => (
                  <li key={path}>
                    <NavLink to={path} end>
                      {title}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        {project && (
          <header className="projects-heading page-fade-in" key={project.path}>
            <h2 className="projects-title" id={projectTitleId}>
              {project.title}
            </h2>
            {project.type && <p className="caption-text">{project.type}</p>}
            {project.dates && (
              <p className="caption-text caption-text-muted">{project.dates}</p>
            )}
          </header>
        )}
        <Outlet context={projectTitleId} />
      </div>
      {project && (
        <button
          type="button"
          className="project-scroll-top"
          onClick={() => {
            directoryRef.current.focus({ preventScroll: true });
            directoryRef.current.scrollIntoView({ block: "start" });
          }}
        >
          scroll to top
        </button>
      )}
    </>
  );
}
