import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { contactInfo, contactSectionData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { ref, isVisible } = useReveal();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEmail = Boolean(contactInfo.email && contactInfo.email.trim());
  const hasPhone = Boolean(contactInfo.phone && contactInfo.phone.trim());
  const hasLocation = Boolean(contactInfo.location && contactInfo.location.trim());
  const hasLinkedin = Boolean(contactInfo.linkedinUrl && contactInfo.linkedinUrl.trim());
  const hasGithub = Boolean(contactInfo.githubUrl && contactInfo.githubUrl.trim());

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Veuillez indiquer votre nom.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Veuillez renseigner votre adresse e-mail.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Le format de l'adresse e-mail semble invalide.";
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Veuillez préciser l’objet de votre message.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Veuillez écrire un message d’au moins 10 caractères.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage(null);
      return;
    }

    if (hasEmail) {
      const subject = encodeURIComponent(`[Portfolio] ${formData.subject.trim()}`);
      const body = encodeURIComponent(
        `Bonjour Skander,\n\nNom : ${formData.name.trim()}\nE-mail : ${formData.email.trim()}\n\nMessage :\n${formData.message.trim()}`
      );
      window.location.href = `mailto:${contactInfo.email.trim()}?subject=${subject}&body=${body}`;
      setStatusMessage({
        type: 'success',
        text: "Merci pour votre message ! Votre messagerie vient de s'ouvrir avec les informations pré-remplies.",
      });
    } else {
      setStatusMessage({
        type: 'info',
        text: "Votre message est bien validé. Pour activer l'envoi direct par e-mail, renseignez votre adresse dans src/data/portfolioData.js.",
      });
    }

    setFormData(initialForm);
    setErrors({});
  };

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(contactInfo.email.trim());
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback silencieux si l'API presse-papiers n'est pas disponible
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">{contactSectionData.eyebrow}</span>
          <h2 className="section__title">{contactSectionData.title}</h2>
        </header>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="prose">
              {contactSectionData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="contact__cards">
              {/* Carte E-mail */}
              <div className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div className="contact-card__body">
                  <span className="contact-card__label">Adresse e-mail</span>
                  {hasEmail ? (
                    <a
                      href={`mailto:${contactInfo.email.trim()}`}
                      className="contact-card__value contact-card__link"
                    >
                      {contactInfo.email.trim()}
                    </a>
                  ) : (
                    <span className="contact-card__placeholder">
                      Adresse e-mail à renseigner
                    </span>
                  )}
                </div>
                {hasEmail && (
                  <button
                    type="button"
                    className="icon-button"
                    onClick={handleCopyEmail}
                    aria-label="Copier l'adresse e-mail"
                    title="Copier l'adresse e-mail"
                  >
                    {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                )}
              </div>

              {/* Carte Téléphone */}
              {hasPhone && (
                <div className="contact-card">
                  <div className="contact-card__icon" aria-hidden="true">
                    <Phone size={20} />
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">Téléphone</span>
                    <a
                      href={contactInfo.phoneHref || `tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                      className="contact-card__value contact-card__link"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
              )}

              {/* Carte Localisation */}
              {hasLocation && (
                <div className="contact-card">
                  <div className="contact-card__icon" aria-hidden="true">
                    <MapPin size={20} />
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">Localisation</span>
                    <span className="contact-card__value">{contactInfo.location}</span>
                  </div>
                </div>
              )}

              {/* Carte LinkedIn */}
              <div className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <Linkedin size={20} />
                </div>
                <div className="contact-card__body">
                  <span className="contact-card__label">LinkedIn</span>
                  {hasLinkedin ? (
                    <a
                      href={contactInfo.linkedinUrl.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-card__value contact-card__link"
                    >
                      <span>{contactInfo.linkedinHandle || 'Voir mon profil LinkedIn'}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="contact-card__placeholder">
                      Profil LinkedIn à renseigner
                    </span>
                  )}
                </div>
              </div>

              {/* Carte GitHub */}
              <div className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <Github size={20} />
                </div>
                <div className="contact-card__body">
                  <span className="contact-card__label">GitHub</span>
                  {hasGithub ? (
                    <a
                      href={contactInfo.githubUrl.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-card__value contact-card__link"
                    >
                      <span>{contactInfo.githubHandle || 'Consulter mon profil GitHub'}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="contact-card__placeholder">
                      Profil GitHub à renseigner
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Formulaire de contact"
          >
            <h3 className="contact-form__title">Envoyer un message</h3>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Nom complet
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                  placeholder="Votre nom et prénom"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Adresse e-mail
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  placeholder="votre.email@exemple.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                Objet
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                placeholder="Ex. : Échange à propos d'un stage ou d'un PFE 2027"
                value={formData.subject}
                onChange={handleChange}
                required
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                className={`form-input form-textarea ${
                  errors.message ? 'form-input--error' : ''
                }`}
                placeholder="Écrivez votre message ici..."
                value={formData.message}
                onChange={handleChange}
                required
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn--primary contact-form__submit">
              <Send size={17} aria-hidden="true" />
              <span>Envoyer le message</span>
            </button>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`form-status form-status--${statusMessage.type}`}
              >
                {statusMessage.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
