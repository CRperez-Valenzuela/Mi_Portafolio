import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronDown, Rocket } from 'lucide-react';
import { OWNER_NAME, STUDIO_NAME } from '../data/profile';
import type { HeroProps } from '../types';

const Hero = ({ onSectionChange }: HeroProps) => {
  const { t } = useTranslation();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-28 pt-24">
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="badge badge-accent mb-6"
        >
          <Rocket className="h-4 w-4" aria-hidden="true" />
          {STUDIO_NAME}
        </motion.span>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-2 text-sm font-medium uppercase tracking-widest text-slate-light"
        >
          {t('hero.greeting')}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-4 text-4xl font-bold text-white md:text-6xl"
        >
          {OWNER_NAME}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-6 bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-xl font-semibold text-transparent md:text-3xl"
        >
          {t('hero.role')}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-light md:text-lg"
        >
          {t('hero.tagline')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button
            type="button"
            onClick={() => onSectionChange('contact')}
            className="btn btn-primary w-full px-8 py-3 text-base sm:w-auto"
          >
            {t('hero.cta')}
          </button>
          <button
            type="button"
            onClick={() => onSectionChange('projects')}
            className="btn btn-secondary w-full px-8 py-3 text-base sm:w-auto"
          >
            {t('hero.ctaProjects')}
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-32 hidden sm:block"
      >
        <button
          type="button"
          onClick={() => onSectionChange('about')}
          aria-label={t('a11y.scrollDown')}
          className="animate-bounce cursor-pointer rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <ChevronDown className="h-8 w-8 text-white" aria-hidden="true" />
        </button>
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute -left-1/2 -top-1/2 h-full w-full rounded-full bg-gradient-to-br from-blue-500/20 to-transparent"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{
            duration: 2,
            delay: 1,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute -bottom-1/2 -right-1/2 h-full w-full rounded-full bg-gradient-to-tl from-blue-500/20 to-transparent"
        />
      </div>
    </section>
  );
};

export default Hero;
