import { ArrowUp } from 'lucide-react';
import { heroData, navigationLinks } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="navbar__monogram" aria-hidden="true">
            {heroData.initials}
          </span>
          <div>
            <p className="footer__name">{heroData.name}</p>
            <p className="footer__subtitle">
              Étudiant en 3ème année du cycle ingénieur en informatique — ESPRIT
            </p>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Navigation pied de page">
          {navigationLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="footer__link">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#accueil"
          className="icon-button footer__top"
          aria-label="Revenir en haut de la page"
          title="Haut de page"
        >
          <ArrowUp size={18} />
        </a>
      </div>

      <div className="container footer__bottom">
        <p>
          © {currentYear} {heroData.name}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

