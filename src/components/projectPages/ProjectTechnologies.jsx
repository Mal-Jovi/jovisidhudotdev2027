export default function ProjectTechnologies({ technologies }) {
  return (
    <ul className="project-technologies" aria-label="Technologies" role="list">
      {technologies.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  );
}
