import { useOutletContext } from "react-router-dom";
import noryoAppScreenshot from "../../assets/noryoAppScreenshot.png";
import ProjectTechnologies from "./ProjectTechnologies";

export default function Noryo() {
  const projectTitleId = useOutletContext();

  return (
    <article
      className="project-content page-fade-in"
      aria-labelledby={projectTitleId}
    >
      <section className="projects-section">
        <h3 className="projects-section-title">project overview</h3>
        <div className="projects-text">
          <p>
            Noryo is a cross-platform desktop app that uses Next.js for the
            interface and Tauri for the desktop shell. It provides day-to-day
            hospital clinic information all in one place.
          </p>
          <p>
            Noryo helps hospital clinics organize and access patient records,
            appointments, and medication information to support research and
            patient care.
          </p>

          <p>
            The backend uses an Apollo Server to expose a GraphQL API. Prisma
            handles queries and schema migrations for the MySQL database.
          </p>
          <ProjectTechnologies
            technologies={["Next.js", "Tauri", "Apollo GraphQL", "MySQL", "Prisma"]}
          />
        </div>
      </section>
      <section className="projects-section">
        <h3 className="projects-section-title projects-section-title-right">
          why I built it
        </h3>
        <div className="projects-text">
          <p>
            Day-to-day clinic information and associations between medical
            staff, patients, medications, and clinic visits become lost in a sea
            of written notes, emails, spreadsheets, and deprecated programs.
            Noryo brings these records together in one application that syncs
            with a local hospital server. It keeps version history and authors
            every edit.
          </p>
          <p>
            These relationships are vital for research and patient care
            assessments. Keeping a chronological history in one place and
            providing controls for data exports make it easier to analyze the
            records and expose trends in data associations that were never
            tracked in one place before.
          </p>
          <p>
            I designed Noryo with future integrations in mind. As new hospital
            tools and partnerships become available, support for the Model
            Context Protocol (MCP) could help clinicians and researchers find
            and summarize the information they need faster and more effectively.
          </p>
        </div>
      </section>
      <div className="project-images">
        <img
          className="project-screenshot"
          src={noryoAppScreenshot}
          width={2630}
          height={1394}
          alt="Noryo Patients screen showing a searchable table of patient records, conditions, allergies, and medications"
        />
      </div>
    </article>
  );
}
