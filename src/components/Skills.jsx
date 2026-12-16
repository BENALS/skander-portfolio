import { Code2, Database, Layout, Network, Server, Wrench } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const iconMap = {
  Server,
  Layout,
  Database,
  Code2,
  Network,
  Wrench,
};

export default function Skills() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="competences"
      ref={ref}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">{skillsData.eyebrow}</span>
          <h2 className="section__title">{skillsData.title}</h2>
          <p className="section__lead">{skillsData.intro}</p>
        </header>

        <div className="skills__grid">
          {skillsData.categories.map((category) => {
            const IconComponent = iconMap[category.icon] || Server;
            return (
              <article key={category.id} className="skill-card">
                <div className="skill-card__header">
                  <div className="skill-card__icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="skill-card__title">{category.title}</h3>
                </div>

                <ul className="skill-card__list">
                  {category.skills.map((skill) => (
                    <li key={skill} className="skill-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
