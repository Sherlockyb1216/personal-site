import { skills } from '../data/skills.js';

export default function Skills() {
  return (
    <div className="skills-grid">
      {skills.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
