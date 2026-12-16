import { BookOpen, Globe, Heart, Layers, Lightbulb, Users } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const iconMap = {
  BookOpen,
  Users,
  Lightbulb,
  Layers,
};

export default function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="apropos"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">{aboutData.eyebrow}</span>
          <h2 className="section__title">{aboutData.title}</h2>
        </header>

        <div className="about__layout">
          <div className="about__story prose">
            {aboutData.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="about__aside">
            <div className="about__pillars">
              {aboutData.pillars.map((pillar) => {
                const IconComponent = iconMap[pillar.icon] || BookOpen;
                return (
                  <article key={pillar.title} className="pillar-card">
                    <div className="pillar-card__icon" aria-hidden="true">
                      <IconComponent size={20} />
                    </div>
                    <h3 className="pillar-card__title">{pillar.title}</h3>
                    <p className="pillar-card__desc">{pillar.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="about__extras">
              <div className="extra-card">
                <div className="extra-card__header">
                  <Globe size={17} aria-hidden="true" />
                  <h3 className="extra-card__title">Langues</h3>
                </div>
                <ul className="language-list">
                  {aboutData.languages.map((lang) => (
                    <li key={lang.name} className="language-list__item">
                      <span className="language-list__name">{lang.name}</span>
                      <span className="language-list__level">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="extra-card">
                <div className="extra-card__header">
                  <Heart size={17} aria-hidden="true" />
                  <h3 className="extra-card__title">Centres d’intérêt</h3>
                </div>
                <ul className="tag-list">
                  {aboutData.interests.map((interest) => (
                    <li key={interest} className="tag tag--subtle">
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
