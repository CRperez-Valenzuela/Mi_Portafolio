import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  PlayCircle,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  PROJECT_BADGE_KEYS,
  isPlaceholderUrl,
  projects,
} from '../data/projects';
import { TECH_ICON_URLS } from '../data/techIcons';
import type {
  GalleryModalProps,
  Project,
  ProjectCardProps,
  ProjectLinkButtonProps,
  ProjectLinkType,
} from '../types';

interface LinkMeta {
  Icon: LucideIcon;
  labelKey: string;
  /** `primary` para ver el producto; `secondary` para el código. */
  variant: 'btn-primary' | 'btn-secondary';
}

const LINK_META: Record<ProjectLinkType, LinkMeta> = {
  live: { Icon: ExternalLink, labelKey: 'projects.buttons.live', variant: 'btn-primary' },
  video: { Icon: PlayCircle, labelKey: 'projects.buttons.video', variant: 'btn-primary' },
  github: { Icon: Github, labelKey: 'projects.buttons.github', variant: 'btn-secondary' },
};

/* -------------------------------------------------------------------------- */
/*  Galería                                                                   */
/* -------------------------------------------------------------------------- */

const GalleryModal = ({
  images,
  onClose,
  currentImageIndex,
  setCurrentImageIndex,
}: GalleryModalProps) => {
  const { t } = useTranslation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const total = images.length;

  const showNext = useCallback(
    () => setCurrentImageIndex((previous) => (previous + 1) % total),
    [setCurrentImageIndex, total]
  );
  const showPrevious = useCallback(
    () => setCurrentImageIndex((previous) => (previous - 1 + total) % total),
    [setCurrentImageIndex, total]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowRight') showNext();
      else if (event.key === 'ArrowLeft') showPrevious();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, showNext, showPrevious]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t('a11y.galleryDialog')}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative mx-auto w-full max-w-5xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t('a11y.closeGallery')}
          className="absolute right-2 top-2 z-10 cursor-pointer rounded-full bg-navy/80 p-2 text-white transition-colors duration-200 hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>

        <div className="relative">
          <img
            src={images[currentImageIndex]}
            alt={t('a11y.galleryImage', {
              current: currentImageIndex + 1,
              total,
            })}
            className="max-h-[80vh] w-full rounded-lg object-contain"
          />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={showPrevious}
                aria-label={t('a11y.previousImage')}
                className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-navy/80 p-2 text-white transition-colors duration-200 hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={t('a11y.nextImage')}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-navy/80 p-2 text-white transition-colors duration-200 hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {total > 1 && (
          <div className="mt-4 flex justify-center gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentImageIndex(index)}
                aria-label={t('a11y.galleryImage', {
                  current: index + 1,
                  total,
                })}
                aria-current={currentImageIndex === index}
                className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-colors duration-200 ${
                  currentImageIndex === index ? 'bg-white' : 'bg-slate'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Botones de enlace                                                         */
/* -------------------------------------------------------------------------- */

const ProjectLinkButton = ({ link, projectTitle }: ProjectLinkButtonProps) => {
  const { t } = useTranslation();
  const { Icon, labelKey, variant } = LINK_META[link.type];
  const label = t(labelKey);

  // Enlace aún inexistente (TODO_*): botón deshabilitado, sin <a> ni navegación.
  if (isPlaceholderUrl(link.url)) {
    const comingSoon = t('projects.buttons.comingSoon');
    return (
      <button
        type="button"
        aria-disabled="true"
        title={comingSoon}
        aria-label={`${label} - ${projectTitle} (${comingSoon})`}
        onClick={(event) => event.preventDefault()}
        className="btn btn-disabled"
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-light">
          {comingSoon}
        </span>
      </button>
    );
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} - ${projectTitle}`}
      className={`btn ${variant}`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
};

/* -------------------------------------------------------------------------- */
/*  Tarjeta de proyecto                                                       */
/* -------------------------------------------------------------------------- */

const ProjectCard = ({ project, index, onOpenGallery }: ProjectCardProps) => {
  const { t } = useTranslation();
  const title = t(`projects.${project.id}.title`);
  const hasGallery = project.images.length > 1;

  const cover = (
    <img
      src={project.images[0]}
      alt={`${title} - screenshot`}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
      className="card-surface flex h-full flex-col overflow-hidden"
    >
      <div className="group relative aspect-video overflow-hidden bg-navy-light">
        {hasGallery ? (
          <button
            type="button"
            onClick={() => onOpenGallery(project)}
            aria-label={t('projects.viewGallery', {
              count: project.images.length,
            })}
            className="block h-full w-full cursor-pointer"
          >
            {cover}
            <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-lg font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              {t('projects.viewGallery', { count: project.images.length })}
            </span>
          </button>
        ) : (
          cover
        )}
        <span className="badge badge-accent absolute left-3 top-3 bg-navy/90">
          {t(PROJECT_BADGE_KEYS[project.badge])}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="leading-relaxed text-slate-light">
          {t(`projects.${project.id}.description`)}
        </p>

        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => {
            const iconUrl = TECH_ICON_URLS[tech];
            return (
              <li key={tech} className="badge">
                {iconUrl && (
                  <img
                    src={iconUrl}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-4 w-4"
                  />
                )}
                {tech}
              </li>
            );
          })}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {project.links.map((link) => (
            <ProjectLinkButton
              key={link.type}
              link={link}
              projectTitle={title}
            />
          ))}
        </div>
      </div>
    </motion.article>
  );
};

/* -------------------------------------------------------------------------- */
/*  Sección                                                                   */
/* -------------------------------------------------------------------------- */

const Projects = () => {
  const { t } = useTranslation();
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const openGallery = useCallback((project: Project): void => {
    setCurrentImageIndex(0);
    setActiveProject(project);
  }, []);

  const closeGallery = useCallback((): void => setActiveProject(null), []);

  return (
    <section id="projects" className="px-4 pb-32 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title"
        >
          {t('projects.title')}
        </motion.h2>
        <p className="section-subtitle">{t('projects.subtitle')}</p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenGallery={openGallery}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <GalleryModal
            images={activeProject.images}
            onClose={closeGallery}
            currentImageIndex={currentImageIndex}
            setCurrentImageIndex={setCurrentImageIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
