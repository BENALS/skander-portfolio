import { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Maximize2,
  X,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

function ProjectScreenshotArea({ project, onOpenLightbox }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const screenshots = project.screenshots || [];

  if (screenshots.length === 0) {
    return null;
  }

  const current = screenshots[activeIndex] || screenshots[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="project-media">
      <div className="project-media__browser-bar">
        <div className="project-media__dots" aria-hidden="true">
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-dot" />
        </div>
        <span className="browser-label">
          {current.caption || `Capture ${activeIndex + 1} sur ${screenshots.length}`}
        </span>
        <button
          type="button"
          className="project-media__expand"
          onClick={() => onOpenLightbox(current)}
          aria-label="Agrandir la capture d'écran"
        >
          <Maximize2 size={15} />
        </button>
      </div>

      <div className="project-media__stage">
        <img
          src={current.src}
          alt={current.alt || project.title}
          className="project-media__img"
          loading="lazy"
        />

        {screenshots.length > 1 && (
          <div className="project-media__controls">
            <button
              type="button"
              className="project-media__nav-btn"
              onClick={handlePrev}
              aria-label="Capture précédente"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="project-media__nav-btn"
              onClick={handleNext}
              aria-label="Capture suivante"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {screenshots.length > 1 && (
        <div className="project-media__thumbs" role="tablist" aria-label="Captures du projet">
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src + idx}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`project-media__thumb ${
                idx === activeIndex ? 'project-media__thumb--active' : ''
              }`}
              onClick={() => setActiveIndex(idx)}
            >
              <img src={shot.src} alt={shot.alt || `Miniature ${idx + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const { ref, isVisible } = useReveal();
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <section
      id="projets"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">{projectsData.eyebrow}</span>
          <h2 className="section__title">{projectsData.title}</h2>
          <p className="section__lead">{projectsData.intro}</p>
        </header>

        <div className="projects__list">
          {projectsData.items.map((project, index) => {
            const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
            const hasTech = Boolean(project.technologies && project.technologies.length > 0);
            const hasScreenshots = Boolean(
              project.screenshots && project.screenshots.length > 0
            );

            return (
              <article key={project.id} className="project-card">
                <div className="project-card__top">
                  <div className="project-card__meta">
                    <span className="badge badge--accent">{project.category}</span>
                    <span className="project-card__index">
                      Projet 0{index + 1}
                    </span>
                  </div>
                  <h3 className="project-card__title">{project.title}</h3>
                </div>

                {hasScreenshots ? (
                  <div className="project-card__grid">
                    <div className="project-card__details">
                      <div className="prose">
                        {project.paragraphs.map((paragraph, pIndex) => (
                          <p key={pIndex}>{paragraph}</p>
                        ))}
                      </div>

                      <div className="project-card__block">
                        <h4 className="project-card__subtitle">
                          Fonctionnalités principales
                        </h4>
                        <ul className="feature-list">
                          {project.features.map((feature) => (
                            <li key={feature} className="feature-list__item">
                              <CheckCircle2
                                size={17}
                                className="feature-list__icon"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {hasTech && (
                        <div className="project-card__block">
                          <h4 className="project-card__subtitle">
                            Technologies utilisées
                          </h4>
                          <ul className="tag-list">
                            {project.technologies.map((tech) => (
                              <li key={tech} className="tag">
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="project-card__footer">
                        {hasGithub ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--secondary"
                          >
                            <Github size={18} aria-hidden="true" />
                            <span>Voir le dépôt GitHub</span>
                            <ExternalLink size={15} aria-hidden="true" />
                          </a>
                        ) : (
                          <div className="github-slot" aria-label="Lien GitHub à renseigner">
                            <Github size={18} aria-hidden="true" />
                            <span>Lien du dépôt GitHub (à renseigner ultérieurement)</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="project-card__visual">
                      <ProjectScreenshotArea
                        project={project}
                        onOpenLightbox={setLightboxImage}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="project-card__grid project-card__grid--text-only">
                    <div className="prose">
                      {project.paragraphs.map((paragraph, pIndex) => (
                        <p key={pIndex}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="project-card__side">
                      <div className="project-card__block">
                        <h4 className="project-card__subtitle">
                          Fonctionnalités principales
                        </h4>
                        <ul className="feature-list">
                          {project.features.map((feature) => (
                            <li key={feature} className="feature-list__item">
                              <CheckCircle2
                                size={17}
                                className="feature-list__icon"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {hasTech && (
                        <div className="project-card__block">
                          <h4 className="project-card__subtitle">
                            Technologies utilisées
                          </h4>
                          <ul className="tag-list">
                            {project.technologies.map((tech) => (
                              <li key={tech} className="tag">
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="project-card__footer">
                        {hasGithub ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--secondary"
                          >
                            <Github size={18} aria-hidden="true" />
                            <span>Voir le dépôt GitHub</span>
                            <ExternalLink size={15} aria-hidden="true" />
                          </a>
                        ) : (
                          <div className="github-slot" aria-label="Lien GitHub à renseigner">
                            <Github size={18} aria-hidden="true" />
                            <span>Lien du dépôt GitHub (à renseigner ultérieurement)</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {lightboxImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu agrandi de la capture d'écran"
          onClick={() => setLightboxImage(null)}
        >
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setLightboxImage(null)}
              aria-label="Fermer l'aperçu"
            >
              <X size={20} />
            </button>
            <img src={lightboxImage.src} alt={lightboxImage.alt || 'Capture du projet'} />
            {lightboxImage.caption && (
              <p className="lightbox__caption">{lightboxImage.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
