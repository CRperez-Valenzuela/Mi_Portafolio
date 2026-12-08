import type { Dispatch, SetStateAction } from 'react';

/* -------------------------------------------------------------------------- */
/*  Idioma y navegación                                                       */
/* -------------------------------------------------------------------------- */

/** Idiomas soportados por el portafolio (coinciden con src/i18n). */
export type Language = 'es' | 'en';

/** Vistas que App.tsx puede mostrar. `welcome` es la pantalla de bienvenida. */
export type SectionName =
  | 'welcome'
  | 'hero'
  | 'about'
  | 'skills'
  | 'projects'
  | 'contact';

/** Callback para cambiar de sección desde Navbar, Hero o cualquier botón. */
export type SectionChangeHandler = (section: SectionName) => void;

/* -------------------------------------------------------------------------- */
/*  Perfil y contacto                                                         */
/* -------------------------------------------------------------------------- */

/** Archivo de CV descargable (uno por idioma). */
export interface ResumeFile {
  /** Ruta absoluta (`/archivo.pdf` si vive en public/) o URL completa. */
  href: string;
  /** Nombre sugerido al descargar. */
  fileName: string;
}

export interface ContactInfo {
  email: string;
  /** Teléfono tal como se muestra y se copia. */
  phoneDisplay: string;
  /** Enlace `tel:` en formato internacional, sin espacios. */
  phoneHref: string;
}

export interface SocialUrls {
  github: string;
  linkedin: string;
}

/** Estado del formulario de contacto (EmailJS). */
export type ContactFormStatus = 'idle' | 'sending' | 'success' | 'error';

/** Dato del bloque de contacto directo que se puede copiar al portapapeles. */
export type CopyField = 'email' | 'phone';

/* -------------------------------------------------------------------------- */
/*  Proyectos                                                                 */
/* -------------------------------------------------------------------------- */

/** Identificador estable del proyecto. También es la clave i18n: `projects.<id>`. */
export type ProjectId =
  | 'mayle'
  | 'astraAcademy'
  | 'astraHealthVet'
  | 'countriesExplorer';

/** Etiqueta visible en la tarjeta. Se traduce con `PROJECT_BADGE_KEYS`. */
export type ProjectBadge =
  | 'Live Production'
  | 'Modular SaaS'
  | 'SaaS Suite'
  | 'Open Source';

/** Tipo de enlace de la tarjeta: demo en vivo, video walkthrough o código. */
export type ProjectLinkType = 'live' | 'video' | 'github';

export interface ProjectLink {
  type: ProjectLinkType;
  /**
   * URL real o un marcador `TODO_*` si el enlace aún no existe.
   * Usa `isPlaceholderUrl` (src/data/projects.ts) antes de renderizar el botón.
   */
  url: string;
}

export interface Project {
  id: ProjectId;
  badge: ProjectBadge;
  /** Nombres de tecnologías mostrados como badges. */
  technologies: string[];
  /** Capturas para la galería. Al menos una imagen (puede ser un placeholder). */
  images: string[];
  links: ProjectLink[];
}

/* -------------------------------------------------------------------------- */
/*  Habilidades                                                               */
/* -------------------------------------------------------------------------- */

/** Clave i18n de la categoría: `skills.categories.<id>.title|description`. */
export type SkillCategoryId = 'backend' | 'frontend' | 'databases' | 'ai';

export interface SkillItem {
  /** Nombre mostrado tal cual (tecnologías, nombres propios). */
  name: string;
  /**
   * Si existe, el badge muestra `t(i18nKey)` en lugar de `name`.
   * Úsalo solo para capacidades descritas con frases (categoría IA).
   */
  i18nKey?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  skills: SkillItem[];
}

/* -------------------------------------------------------------------------- */
/*  Props de componentes                                                      */
/* -------------------------------------------------------------------------- */

export interface NavbarProps {
  currentSection: SectionName;
  onSectionChange: SectionChangeHandler;
}

export interface HeroProps {
  onSectionChange: SectionChangeHandler;
}

/** El Footer actual no recibe datos; `className` permite ajustar su contenedor. */
export interface FooterProps {
  className?: string;
}

export interface GalleryModalProps {
  images: string[];
  onClose: () => void;
  currentImageIndex: number;
  /**
   * Setter de `useState<number>`. Acepta un valor o una función
   * `(prev) => next`, que es como lo usan los botones siguiente/anterior.
   */
  setCurrentImageIndex: Dispatch<SetStateAction<number>>;
}

export interface ProjectCardProps {
  project: Project;
  /** Posición en la lista; solo se usa para escalonar la animación. */
  index: number;
  onOpenGallery: (project: Project) => void;
}

export interface ProjectLinkButtonProps {
  link: ProjectLink;
  /** Título ya traducido del proyecto, para el texto accesible del botón. */
  projectTitle: string;
}
