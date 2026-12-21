import { useOutletContext } from "react-router-dom";
import ProjectTechnologies from "./ProjectTechnologies";

export default function Dashes() {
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
            Dashes is a multi-purpose inventory tracking app for iPhone and Mac
            built with Swift and SwiftUI. It can keep track of items, their
            brands, IDs, expiry dates, quantities, and more across multiple
            inventories.
          </p>
          <p>
            It has a suite of interactive widgets, and inventories sync securely
            between devices through iCloud. The app only asks for notification
            permission and doesn’t track usage data.
          </p>
          <ProjectTechnologies technologies={["Swift", "Codex", "CloudKit"]} />
        </div>
      </section>
      <section className="projects-section">
        <h3 className="projects-section-title projects-section-title-right">
          why I built it
        </h3>
        <div className="projects-text">
          <p>
            A friend needed a way to keep track of several medical supplies. I
            made Dashes and realized along the way that it could be an
            all-purpose inventory tracking solution. I designed it to be
            visually intuitive, feature-rich, fast, and responsive.
          </p>
          <p>
            This was also a great opportunity for me to exercise the agentic
            development principles and guidelines I had been researching and
            experimenting with. This was a controlled process of understanding,
            planning, executing, verifying, and testing using Codex with Astra
            and Sol models. I’ve been documenting what I learned as skills that
            future agents can use to streamline future development.
          </p>
        </div>
      </section>
      <DashesScreenshots />
    </article>
  );
}
import { useState } from "react";
import macLight from "../../assets/dashes/mac-light.png";
import macDark from "../../assets/dashes/mac-dark.png";
import macCompactLight from "../../assets/dashes/mac-compact.png";
import macCompactDark from "../../assets/dashes/mac-compact-dark.png";
import iphoneLight from "../../assets/dashes/iphone-light.png";
import iphoneDark from "../../assets/dashes/iphone-dark.png";
import iphoneCompactLight from "../../assets/dashes/iphone-compact.png";
import iphoneCompactDark from "../../assets/dashes/iphone-compact-dark.png";
import "../../css/dashes.css";

const screenshots = {
  regular: {
    light: { mac: macLight, iphone: iphoneLight },
    dark: { mac: macDark, iphone: iphoneDark },
    macWidth: 1680,
    macHeight: 1080,
  },
  compact: {
    light: { mac: macCompactLight, iphone: iphoneCompactLight },
    dark: { mac: macCompactDark, iphone: iphoneCompactDark },
    macWidth: 1520,
    macHeight: 1200,
  },
};

function DashesScreenshots() {
  const [appearance, setAppearance] = useState("light");
  const [compact, setCompact] = useState(false);
  const {
    [appearance]: { mac, iphone },
    macWidth,
    macHeight,
  } = screenshots[compact ? "compact" : "regular"];
  const layout = compact ? "compact list" : "grid";
  const description = `with a ${layout} in ${appearance} mode, quantity controls, and low-stock and out-of-stock warnings`;

  return (
    <section className="dashes-screenshots" aria-label="Dashes screenshots">
      <div className="dashes-gallery-controls">
        <fieldset>
          <legend>Appearance</legend>
          <label>
            <input
              type="radio"
              name="dashes-appearance"
              checked={appearance === "light"}
              onChange={() => setAppearance("light")}
            />
            <span>Light</span>
          </label>
          <label>
            <input
              type="radio"
              name="dashes-appearance"
              checked={appearance === "dark"}
              onChange={() => setAppearance("dark")}
            />
            <span>Dark</span>
          </label>
        </fieldset>
        <fieldset>
          <legend>Layout</legend>
          <label>
            <input
              type="radio"
              name="dashes-layout"
              checked={!compact}
              onChange={() => setCompact(false)}
            />
            <span>Regular</span>
          </label>
          <label>
            <input
              type="radio"
              name="dashes-layout"
              checked={compact}
              onChange={() => setCompact(true)}
            />
            <span>Compact</span>
          </label>
        </fieldset>
      </div>
      <div
        className="dashes-gallery-images"
        data-appearance={appearance}
        style={{ "--mac-ratio": macWidth / macHeight }}
      >
        <figure>
          <figcaption className="caption-text">macOS</figcaption>
          <img
            className="project-screenshot"
            src={mac}
            width={macWidth}
            height={macHeight}
            loading="lazy"
            alt={`Dashes Workshop inventory on Mac ${description}`}
          />
        </figure>
        <figure>
          <figcaption className="caption-text">iOS</figcaption>
          <img
            className="project-screenshot"
            src={iphone}
            width={1206}
            height={2622}
            loading="lazy"
            alt={`Dashes Workshop inventory on iPhone ${description}`}
          />
        </figure>
      </div>
    </section>
  );
}
