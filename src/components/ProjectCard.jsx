import { Fragment } from 'react';

export default function ProjectCard({ project }) {
  const { featured, index, title, details, desc, tags, year, link } = project;

  return (
    <article className={featured ? 'project-card project-card--featured' : 'project-card'}>
      <div>
        {index && <div className="card-index">{index}</div>}
        <h3 className="card-title">{title}</h3>
        {details ? (
          <p className="card-desc card-desc--detail">
            {details.map((detail, i) => (
              <Fragment key={detail.k}>
                <span className="desc-k">{detail.k}</span>
                {detail.v}
                {i < details.length - 1 && <br />}
              </Fragment>
            ))}
          </p>
        ) : (
          <p className="card-desc">{desc}</p>
        )}
      </div>
      <div className="card-foot">
        {tags && (
          <p className="card-tags">
            {tags.map((tag) => <span key={tag}>{tag}</span>)}
          </p>
        )}
        {year && <span className="card-year">{year}</span>}
        {link && (
          <a className="card-more" href={link.href}>
            {link.text} →
          </a>
        )}
      </div>
    </article>
  );
}
