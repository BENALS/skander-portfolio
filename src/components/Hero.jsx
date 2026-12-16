import { ArrowRight, Compass, FolderKanban, GraduationCap, Mail } from 'lucide-react';
import { heroData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content animate-fade-up">
          <div className="hero__badge">
            <GraduationCap size={16} aria-hidden="true" />
            <span>{heroData.badge}</span>
          </div>

          <h1 className="hero__name">{heroData.name}</h1>
          <p className="hero__headline">{heroData.headline}</p>

          <div className="hero__intro prose">
            {heroData.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="hero__actions">
            <a href="#parcours" className="btn btn--primary">
              <Compass size={18} aria-hidden="true" />
              <span>Découvrir mon parcours</span>
            </a>
            <a href="#projets" className="btn btn--secondary">
              <FolderKanban size={18} aria-hidden="true" />
              <span>Voir mes projets</span>
            </a>
            <a href="#contact" className="btn btn--ghost">
              <Mail size={18} aria-hidden="true" />
              <span>Me contacter</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside
          className="hero__card animate-fade-up animate-delay-1"
          aria-label="Aperçu du profil universitaire"
        >
          <div className="hero__card-header">
            <div className="hero__avatar" aria-hidden="true">
              {heroData.initials}
            </div>
            <div>
              <p className="hero__card-eyebrow">Profil étudiant</p>
              <h2 className="hero__card-title">{heroData.name}</h2>
            </div>
          </div>

          <ul className="hero__highlights">
            {heroData.highlights.map((item) => (
              <li key={item.label} className="hero__highlight-item">
                <span className="hero__highlight-label">{item.label}</span>
                <strong className="hero__highlight-value">{item.value}</strong>
                <span className="hero__highlight-detail">{item.detail}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

