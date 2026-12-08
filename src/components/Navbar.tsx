import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Menu, X } from 'lucide-react';
import { storeLanguage, toLanguage } from '../i18n/language';
import type { Language, NavbarProps, SectionName } from '../types';

type NavSection = Extract<SectionName, 'about' | 'skills' | 'projects' | 'contact'>;

const NAV_SECTIONS: readonly NavSection[] = [
  'about',
  'skills',
  'projects',
  'contact',
];

const LANGUAGES: readonly Language[] = ['es', 'en'];

const LOGO_URL =
  'https://res.cloudinary.com/dmas5fdhw/image/upload/v1741296378/newlogo_wfrtiz.png';

const Navbar = ({ currentSection, onSectionChange }: NavbarProps) => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const activeLanguage = toLanguage(i18n.language);

  const toggleLanguage = (): void => {
    const nextLanguage: Language = activeLanguage === 'en' ? 'es' : 'en';
    void i18n.changeLanguage(nextLanguage);
    storeLanguage(nextLanguage);
  };

  const goTo = (section: SectionName): void => {
    onSectionChange(section);
    setIsOpen(false);
  };

  const languageSwitch = (
    <span className="flex items-center gap-1 text-xs font-semibold" aria-hidden="true">
      {LANGUAGES.map((language, index) => (
        <span key={language} className="flex items-center gap-1">
          {index > 0 && <span className="text-slate">/</span>}
          <span
            className={
              language === activeLanguage ? 'text-white' : 'text-slate'
            }
          >
            {language.toUpperCase()}
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <button
            type="button"
            onClick={() => goTo('hero')}
            aria-label={t('a11y.goHome')}
            className="flex-shrink-0 cursor-pointer rounded-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <img
              src={LOGO_URL}
              alt="CRP"
              className="h-14 w-auto"
              decoding="async"
            />
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_SECTIONS.map((section) => {
              const isActive = currentSection === section;
              return (
                <button
                  key={section}
                  type="button"
                  onClick={() => goTo(section)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`cursor-pointer border-b-2 px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isActive
                      ? 'border-blue-400 text-white'
                      : 'border-transparent text-slate-light hover:text-white'
                  }`}
                >
                  {t(`nav.${section}`)}
                </button>
              );
            })}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t('a11y.switchLanguage')}
              title={t('a11y.switchLanguage')}
              className="ml-2 flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-slate-light transition-colors duration-200 hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              {languageSwitch}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
            className="cursor-pointer rounded-lg p-2 text-slate-light transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 md:hidden"
          >
            {isOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 bg-navy/95 md:hidden"
          >
            <div className="space-y-1 px-2 pb-3 pt-2">
              {NAV_SECTIONS.map((section) => {
                const isActive = currentSection === section;
                return (
                  <button
                    key={section}
                    type="button"
                    onClick={() => goTo(section)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full cursor-pointer rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-slate-light hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {t(`nav.${section}`)}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  toggleLanguage();
                  setIsOpen(false);
                }}
                aria-label={t('a11y.switchLanguage')}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-slate-light transition-colors duration-200 hover:bg-white/5 hover:text-white"
              >
                <Globe className="h-5 w-5" aria-hidden="true" />
                {activeLanguage === 'en' ? 'Español' : 'English'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
