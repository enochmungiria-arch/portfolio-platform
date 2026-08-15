
function ProjectItem({ project }) {
  return (
    <article className="project-item">
      <div
        className="project-thumbnail"
        aria-hidden="true"
      >
        <span></span>
        <span></span>
      </div>

      <div className="project-info">
        <h3>{project.title}</h3>

        <p>{project.description}</p>
      </div>
    </article>
  );
}

export default ProjectItem;