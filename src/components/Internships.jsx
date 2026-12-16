import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { internshipsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Internships() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="stages"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">{internshipsData.eyebrow}</span>
          <h2 className="section__title">{internshipsData.title}</h2>
          <p className="section__lead">{internshipsData.intro}</p>
        </header>

        <div className="internships__list">
          {internshipsData.items.map((stage) => (
            <article key={stage.id} className="internship-card">
              <div className="internship-card__header">
                <div className="internship-card__title-group">
                  <div className="internship-card__icon" aria-hidden="true">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h3 className="internship-card__role">{stage.role}</h3>
                    <p className="internship-card__company">{stage.company}</p>
                  </div>
                </div>

                <div className="internship-card__meta">
                  <span className="meta-pill">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{stage.period}</span>
                  </span>
                  <span className="meta-pill">
                    <MapPin size={14} aria-hidden="true" />
                    <span>{stage.location}</span>
                  </span>
                </div>
              </div>

              <div className="internship-card__body">
                <p className="internship-card__subject">
                  <span className="internship-card__subject-label">Sujet : </span>
                  {stage.projectTitle}
                </p>

                <p className="internship-card__summary">{stage.summary}</p>

                <ul className="feature-list">
                  {stage.tasks.map((task) => (
                    <li key={task} className="feature-list__item">
                      <CheckCircle2
                        size={17}
                        className="feature-list__icon"
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>

                {stage.technologies.length > 0 && (
                  <ul className="tag-list internship-card__tags" aria-label="Technologies utilisées">
                    {stage.technologies.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

