import { useCallback, useEffect, useState } from 'react';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { toLanguage } from './i18n/language';
import type { SectionChangeHandler, SectionName } from './types';

/** Tiempo que se muestra la pantalla de bienvenida antes del Hero. */
const WELCOME_DURATION_MS = 2000;

const letterVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.1 },
  }),
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
};

const Welcome = ({ text }: { text: string }): ReactElement => (
  <motion.div
    className="flex h-screen items-center justify-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="max-w-full px-4 text-center">
      <h1 className="flex flex-wrap justify-center" aria-label={text}>
        {Array.from(text).map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            aria-hidden="true"
            custom={index}
            variants={letterVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-4xl font-bold text-white sm:text-6xl md:text-8xl"
          >
            {char}
          </motion.span>
        ))}
      </h1>
    </div>
  </motion.div>
);

function App() {
  const { t, i18n } = useTranslation();
  const [currentSection, setCurrentSection] = useState<SectionName>('welcome');
  const [showWelcome, setShowWelcome] = useState<boolean>(true);

  const handleSectionChange = useCallback<SectionChangeHandler>((section) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowWelcome(false);
      setCurrentSection('hero');
    }, WELCOME_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, []);

  // Mantiene <html lang> alineado con el idioma activo (lectores de pantalla y SEO).
  useEffect(() => {
    document.documentElement.lang = toLanguage(i18n.language);
  }, [i18n.language]);

  const renderSection = (section: SectionName): ReactElement => {
    switch (section) {
      case 'welcome':
        return <Welcome text={t('welcome.text')} />;
      case 'hero':
        return <Hero onSectionChange={handleSectionChange} />;
      case 'about':
        return <About />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects />;
      case 'contact':
        return <Contact />;
    }
  };

  return (
    <div className="relative min-h-screen">
      <div className="binary-rain" aria-hidden="true" />
      {!showWelcome && (
        <Navbar
          currentSection={currentSection}
          onSectionChange={handleSectionChange}
        />
      )}
      <AnimatePresence mode="wait">
        {/* pb-28: deja libre el alto del Footer fijo para que nunca tape contenido. */}
        <motion.main
          key={currentSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 min-h-screen pb-28"
        >
          {renderSection(currentSection)}
        </motion.main>
      </AnimatePresence>
      {!showWelcome && <Footer />}
    </div>
  );
}

export default App;
