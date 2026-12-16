import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import EducationTimeline from './components/EducationTimeline';
import Internships from './components/Internships';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Objectives from './components/Objectives';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app">
      <a href="#contenu-principal" className="skip-link">
        Aller au contenu principal
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="contenu-principal">
        <Hero />
        <About />
        <EducationTimeline />
        <Internships />
        <Skills />
        <Projects />
        <Objectives />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
