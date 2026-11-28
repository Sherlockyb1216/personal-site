export default function ProjectCard({ project }) {
  const { index, title, desc, tags, year } = project;

  return (
    <article className="project-card">
      <div>
        <div className="card-index">{index}</div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>
      </div>
      <div className="card-foot">
        <p className="card-tags">
          {tags.map((tag) => <span key={tag}>{tag}</span>)}
        </p>
        <span className="card-year">{year}</span>
      </div>
    </article>
  );
}
