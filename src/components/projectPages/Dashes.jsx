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
      <DashesWidgets />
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
import smallLight from "../../assets/dashes/mac-widget-small-light.png";
import smallDark from "../../assets/dashes/mac-widget-small-dark.png";
import mediumLight from "../../assets/dashes/mac-widget-medium-light.png";
import mediumDark from "../../assets/dashes/mac-widget-medium-dark.png";
import largeLight from "../../assets/dashes/mac-widget-large-light.png";
import largeDark from "../../assets/dashes/mac-widget-large-dark.png";
import "../../css/dashes.css";

const screenshots = {
  regular: {
    light: { mac: macLight, iphone: iphoneLight },
    dark: { mac: macDark, iphone: iphoneDark },
  },
  compact: {
    light: { mac: macCompactLight, iphone: iphoneCompactLight },
    dark: { mac: macCompactDark, iphone: iphoneCompactDark },
  },
};

const variants = Object.values(screenshots).flatMap(Object.values);

function Screenshot({ device, current, alt, width, height }) {
  return (
    <div className="dashes-image-stack">
      {variants.map(({ [device]: src }) => (
        <img
          key={src}
          className="project-screenshot"
          src={src}
          width={width}
          height={height}
          loading="lazy"
          aria-hidden={src !== current}
          alt={src === current ? alt : ""}
        />
      ))}
    </div>
  );
}

function DashesScreenshots() {
  const [appearance, setAppearance] = useState("light");
  const [compact, setCompact] = useState(false);
  const { mac, iphone } = screenshots[compact ? "compact" : "regular"][appearance];
  const layout = compact ? "compact list" : "grid";
  const description = `with a ${layout} in ${appearance} mode, quantity controls, and low-stock and out-of-stock warnings`;

  return (
    <section className="dashes-screenshots" aria-label="Dashes screenshots">
      <div className="dashes-gallery-controls">
        <GalleryOptions
          name="dashes-appearance"
          legend="Appearance"
          options={appearances}
          value={appearance}
          onChange={setAppearance}
        />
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
      <div className="dashes-gallery-images" data-appearance={appearance}>
        <figure>
          <figcaption className="caption-text">macOS</figcaption>
          <Screenshot
            device="mac"
            current={mac}
            width={1680}
            height={1200}
            alt={`Dashes Workshop inventory on Mac ${description}`}
          />
        </figure>
        <figure>
          <figcaption className="caption-text">iOS</figcaption>
          <Screenshot
            device="iphone"
            current={iphone}
            width={1206}
            height={2622}
            alt={`Dashes Workshop inventory on iPhone ${description}`}
          />
        </figure>
      </div>
    </section>
  );
}

const appearances = { light: "Light", dark: "Dark" };

function GalleryOptions({ name, legend, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      {Object.entries(options).map(([key, label]) => (
        <label key={key}>
          <input
            type="radio"
            name={name}
            checked={value === key}
            onChange={() => onChange(key)}
          />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}

const widgets = {
  small: {
    description: "Wood screws",
    width: 310,
    height: 310,
    light: smallLight,
    dark: smallDark,
  },
  medium: {
    description: "Four items in a grid",
    width: 658,
    height: 310,
    light: mediumLight,
    dark: mediumDark,
  },
  large: {
    description: "Eight items in a list",
    width: 658,
    height: 690,
    light: largeLight,
    dark: largeDark,
  },
};

function WidgetPreview({ widget, appearance }) {
  return (
    <div className="dashes-image-stack dashes-widget-preview">
      {Object.keys(appearances).map((mode) => {
        const active = mode === appearance;
        const alt = `${widget.description} with quantity controls in ${mode} mode`;
        return (
          <img
            key={mode}
            src={widget[mode]}
            width={widget.width}
            height={widget.height}
            loading="lazy"
            aria-hidden={!active}
            alt={active ? alt : ""}
          />
        );
      })}
    </div>
  );
}

function DashesWidgets() {
  const [appearance, setAppearance] = useState("light");

  return (
    <div className="dashes-widget-section">
      <section>
        <h3 className="projects-section-title">a robust widget</h3>
        <div className="dashes-widget-details">
          <div className="projects-text">
            <p>
              It was a important requirement from conception that the app would
              have accompanying widget support for both Mac and iOS that
              comprehensively translates as much of the functionality as possible
              into the widget itself, you can adjust quantities, choose which
              inventory and items are displayed
            </p>
          </div>
          <div className="dashes-widget-pair">
            <WidgetPreview widget={widgets.small} appearance={appearance} />
            <WidgetPreview widget={widgets.medium} appearance={appearance} />
          </div>
        </div>
      </section>
      <section aria-label="macOS widgets">
        <div className="dashes-widget-header">
          <div className="dashes-gallery-controls">
            <GalleryOptions
              name="widget-appearance"
              legend="Appearance"
              options={appearances}
              value={appearance}
              onChange={setAppearance}
            />
          </div>
        </div>
        <div className="dashes-widgets">
          <WidgetPreview widget={widgets.large} appearance={appearance} />
        </div>
      </section>
    </div>
  );
}
