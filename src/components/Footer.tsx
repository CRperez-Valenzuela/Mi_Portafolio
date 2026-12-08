import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FileDown, Github, Linkedin } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { RESUMES, SOCIAL_URLS } from '../data/profile';
import { TECH_ICON_URLS } from '../data/techIcons';
import { toLanguage } from '../i18n/language';
import type { FooterProps } from '../types';

/** Tecnologías con las que está construido este sitio. */
const SITE_TECH: readonly string[] = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Vite',
  'Cloudinary',
  'Framer Motion',
];

interface SocialLinkItem {
  label: string;
  url: string;
  Icon: LucideIcon;
}

const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { label: 'GitHub', url: SOCIAL_URLS.github, Icon: Github },
  { label: 'LinkedIn', url: SOCIAL_URLS.linkedin, Icon: Linkedin },
];

const Footer = ({ className = '' }: FooterProps) => {
  const { t, i18n } = useTranslation();
  const resume = RESUMES[toLanguage(i18n.language)];

  return (
    <footer
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-navy/85 py-3 backdrop-blur-md ${className}`.trim()}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
          <ul
            className="flex items-center gap-3 md:gap-6"
            aria-label={t('a11y.techStack')}
          >
            {SITE_TECH.map((tech) => (
              <motion.li
                key={tech}
                whileHover={{ scale: 1.2 }}
                className="group relative"
              >
                <img
                  src={TECH_ICON_URLS[tech]}
                  alt={tech}
                  loading="lazy"
                  decoding="async"
                  className="h-6 w-6 md:h-8 md:w-8"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-black px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  {tech}
                </span>
              </motion.li>
            ))}
          </ul>

          <div className="flex items-center gap-3 md:gap-4">
            {SOCIAL_LINKS.map(({ label, url, Icon }) => (
              <motion.a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                whileHover={{ scale: 1.1 }}
                className="cursor-pointer rounded-full p-1 text-slate-light transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Icon className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
              </motion.a>
            ))}
            <motion.a
              href={resume.href}
              download={resume.fileName}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="btn btn-secondary !px-3 !py-1.5 text-xs md:!px-4 md:!py-2 md:text-sm"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{t('resume.download')}</span>
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
