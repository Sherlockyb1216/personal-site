export default function ProjectCard({ project }) {
  const { index, title, desc, tags, year, details, note } = project;

  return (
    <article className="project-card">
      <div>
        <div className="card-index">{index}</div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>
        {details && (
          <details className="card-details">
            <summary>展开细节</summary>
            <dl className="detail-list">
              {details.map((detail) => (
                <div key={detail.k}>
                  <dt>{detail.k}</dt>
                  <dd>{detail.v}</dd>
                </div>
              ))}
            </dl>
            {note && <p className="card-note">{note}</p>}
          </details>
        )}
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
