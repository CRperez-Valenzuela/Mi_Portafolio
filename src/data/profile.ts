import type {
  ContactInfo,
  Language,
  ResumeFile,
  SocialUrls,
} from '../types';

/** Nombre mostrado en el Hero. */
export const OWNER_NAME = 'Ciro R. Pérez Valenzuela';

/** Estudio propio. Es una marca, no se traduce. */
export const STUDIO_NAME = 'Astra Digital Solutions';

/** Contacto oficial. Única fuente de verdad para Contact, Footer y datos SEO. */
export const CONTACT: ContactInfo = {
  email: 'teachercirope@gmail.com',
  phoneDisplay: '+58 0422 0812936',
  phoneHref: 'tel:+584220812936',
};

/** Perfiles públicos. Navbar, Footer y Contact leen de aquí (una sola URL de LinkedIn). */
export const SOCIAL_URLS: SocialUrls = {
  github: 'https://github.com/CRperez-Valenzuela',
  linkedin:
    'https://www.linkedin.com/in/ciro-ricardo-perez-valenzuela-9776b81a5/',
};

/**
 * CV por idioma.
 *
 * Hoy apuntan a los PDF alojados en Cloudinary porque el repositorio todavía
 * no tiene carpeta `public/` con los archivos. Para servirlos desde el propio
 * sitio: copia los PDF a `public/` y cambia cada `href` a `/NombreDelArchivo.pdf`.
 */
export const RESUMES: Record<Language, ResumeFile> = {
  es: {
    href: 'https://res.cloudinary.com/dmas5fdhw/image/upload/v1737931066/CV_Ciro_P%C3%A9rez_Desarrollador_-_Full_stack_x5f5ho.pdf',
    fileName: 'CV_Ciro_Pérez_Desarrollador_Full_Stack.pdf',
  },
  en: {
    href: 'https://res.cloudinary.com/dmas5fdhw/image/upload/v1737931065/CV_Ciro_P%C3%A9rez_Full_Stack_Developer_himz8l.pdf',
    fileName: 'CV_Ciro_Pérez_Full_Stack_Developer.pdf',
  },
};
