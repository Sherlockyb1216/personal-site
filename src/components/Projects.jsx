import { projects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';

export default function Projects() {
  return (
    <>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <p className="projects-more">
        <a className="card-more" href="https://github.com/Sherlockyb1216">更多项目在 GitHub →</a>
      </p>
    </>
  );
}
