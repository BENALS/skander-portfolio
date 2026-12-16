import { ArrowRight, Compass, Target } from 'lucide-react';
import { objectivesData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Objectives() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="objectifs"
      ref={ref}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">{objectivesData.eyebrow}</span>
          <h2 className="section__title">{objectivesData.title}</h2>
        </header>

        <div className="objectives__layout">
          <div className="objectives__text prose">
            {objectivesData.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="objectives__callout">
            <div className="objectives__callout-icon" aria-hidden="true">
              <Target size={22} />
            </div>
            <span className="objectives__callout-badge">
              {objectivesData.calloutBadge}
            </span>
            <h3 className="objectives__callout-title">
              {objectivesData.calloutTitle}
            </h3>
            <p className="objectives__callout-desc">
              {objectivesData.calloutSubtitle}
            </p>
            <a href="#contact" className="btn btn--primary objectives__callout-btn">
              <Compass size={17} aria-hidden="true" />
              <span>Discuter d’une opportunité</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

