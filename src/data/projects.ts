import type { Project, ProjectBadge } from '../types';

/**
 * Prefijo de los enlaces que todavía no existen. Mientras una URL empiece por
 * este prefijo, la tarjeta NO debe renderizar un <a> real (usa `isPlaceholderUrl`).
 */
const PLACEHOLDER_PREFIX = 'TODO_';

/** True si la URL es un marcador `TODO_*` pendiente de reemplazar. */
export const isPlaceholderUrl = (url: string): boolean =>
  url.startsWith(PLACEHOLDER_PREFIX);

/** Clave i18n de cada badge: se usa como `t(PROJECT_BADGE_KEYS[project.badge])`. */
export const PROJECT_BADGE_KEYS: Record<ProjectBadge, string> = {
  'Live Production': 'projects.badges.liveProduction',
  'Modular SaaS': 'projects.badges.modularSaas',
  'SaaS Suite': 'projects.badges.saasSuite',
  'Open Source': 'projects.badges.openSource',
};

/**
 * Imagen provisional oscura (SVG data-URI) con la paleta navy del sitio.
 * Se reemplaza por capturas reales: basta con cambiar el array `images`.
 * El texto es el nombre propio del proyecto, así que no necesita traducción.
 */
const escapeXml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const createPlaceholderImage = (rawName: string): string => {
  const projectName = escapeXml(rawName);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="${projectName}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0A192F"/>
      <stop offset="1" stop-color="#112240"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#2563EB"/>
      <stop offset="1" stop-color="#06B6D4"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#A8B2D1" stroke-opacity="0.08"/>
    </pattern>
  </defs>
  <rect width="1280" height="720" fill="url(#bg)"/>
  <rect width="1280" height="720" fill="url(#grid)"/>
  <rect x="96" y="280" width="96" height="6" rx="3" fill="url(#accent)"/>
  <text x="96" y="364" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="56" font-weight="700">${projectName}</text>
  <text x="96" y="416" fill="#8892B0" font-family="Inter, Arial, sans-serif" font-size="28">Astra Digital Solutions</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/**
 * Los 4 proyectos destacados, en el orden en que se muestran.
 * Los textos (título, descripción) viven en i18n: `projects.<id>.title|description`.
 */
export const projects: Project[] = [
  {
    id: 'mayle',
    badge: 'Live Production',
    technologies: [
      'Node.js',
      'TypeScript',
      'Express',
      'React',
      'PostgreSQL',
      'WhatsApp/Instagram API',
    ],
    images: [createPlaceholderImage('Mayle / LipGlow Secrets')],
    links: [{ type: 'live', url: 'TODO_MAYLE_LIVE_URL' }],
  },
  {
    id: 'astraAcademy',
    badge: 'Modular SaaS',
    technologies: [
      'Node.js',
      'TypeScript',
      'Express',
      'React',
      'PostgreSQL',
      'Supabase',
    ],
    images: [createPlaceholderImage('Astra Academy')],
    links: [{ type: 'video', url: 'TODO_ASTRA_ACADEMY_VIDEO_URL' }],
  },
  {
    id: 'astraHealthVet',
    badge: 'SaaS Suite',
    technologies: [
      'Node.js',
      'TypeScript',
      'React',
      'PostgreSQL',
      'Google Calendar API',
    ],
    images: [createPlaceholderImage('Astra Health & Vet')],
    links: [{ type: 'video', url: 'TODO_ASTRA_VET_VIDEO_URL' }],
  },
  {
    id: 'countriesExplorer',
    badge: 'Open Source',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    images: [
      'https://res.cloudinary.com/dmas5fdhw/image/upload/v1740422953/Landpage_c703zg.png',
      'https://res.cloudinary.com/dmas5fdhw/image/upload/v1740422948/Detalles_kss7pc.png',
      'https://res.cloudinary.com/dmas5fdhw/image/upload/v1740422948/Autenticaci%C3%B3n_vezoee.png',
      'https://res.cloudinary.com/dmas5fdhw/image/upload/v1740422951/Home_valovl.png',
      'https://res.cloudinary.com/dmas5fdhw/image/upload/v1740422950/Formulario_xis3xe.png',
    ],
    links: [
      { type: 'live', url: 'https://countries-explorer-git.netlify.app/' },
      {
        type: 'github',
        url: 'https://github.com/CRperez-Valenzuela/Countries-Explorer',
      },
    ],
  },
];
