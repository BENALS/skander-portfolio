import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function EducationTimeline() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="parcours"
      ref={ref}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">{educationData.eyebrow}</span>
          <h2 className="section__title">{educationData.title}</h2>
          <p className="section__lead">{educationData.intro}</p>
        </header>

        <ol className="timeline">
          {educationData.items.map((item, index) => (
            <li key={item.id} className="timeline__item">
              <div className="timeline__marker" aria-hidden="true">
                <span className="timeline__dot">
                  <GraduationCap size={16} />
                </span>
                {index < educationData.items.length - 1 && (
                  <span className="timeline__line" />
                )}
              </div>

              <article className="timeline__card">
                <div className="timeline__meta">
                  <span
                    className={`badge ${
                      index === 0 ? 'badge--accent' : 'badge--neutral'
                    }`}
                  >
                    {item.status}
                  </span>

                  <div className="timeline__meta-details">
                    {item.period && (
                      <span className="meta-pill">
                        <Calendar size={14} aria-hidden="true" />
                        <span>{item.period}</span>
                      </span>
                    )}
                    {item.location && (
                      <span className="meta-pill">
                        <MapPin size={14} aria-hidden="true" />
                        <span>{item.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="timeline__institution">{item.institution}</h3>

                <p className="timeline__degree">
                  <span className="timeline__degree-label">{item.levelLabel} : </span>
                  {item.degree}
                </p>

                <div className="timeline__body prose">
                  {item.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>

                <ul className="tag-list" aria-label="Domaines étudiés">
                  {item.focusTags.map((tag) => (
                    <li key={tag} className="tag tag--subtle">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
