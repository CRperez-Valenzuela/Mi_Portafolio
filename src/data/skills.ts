import type { SkillCategory } from '../types';

/**
 * Habilidades agrupadas por especialidad (sin porcentajes).
 * Títulos y descripciones de cada categoría: `skills.categories.<id>.*` en i18n.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    skills: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'REST APIs' },
      { name: 'JWT / Bcrypt' },
      { name: 'Sequelize' },
      { name: 'Multi-tenant Architecture' },
      { name: 'WhatsApp / Instagram API' },
      { name: 'Google Calendar API' },
    ],
  },
  {
    id: 'frontend',
    skills: [
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'TypeScript' },
      { name: 'JavaScript (ES6+)' },
      { name: 'Tailwind CSS' },
      { name: 'HTML5 / CSS3' },
      { name: 'Redux' },
      { name: 'Styled-Components' },
      { name: 'Framer Motion' },
      { name: 'Vite' },
    ],
  },
  {
    id: 'databases',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'Supabase' },
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'Docker' },
      { name: 'Microsoft Azure' },
      { name: 'Git / GitHub' },
    ],
  },
  {
    id: 'ai',
    skills: [
      {
        name: '24/7 AI conversational agents',
        i18nKey: 'skills.items.conversationalAgents',
      },
      {
        name: 'Scheduling assistants',
        i18nKey: 'skills.items.schedulingAssistants',
      },
      {
        name: 'WhatsApp reminders and workflows',
        i18nKey: 'skills.items.whatsappAutomation',
      },
      {
        name: 'Google Drive automation',
        i18nKey: 'skills.items.driveAutomation',
      },
      {
        name: 'Centralized CRM automation',
        i18nKey: 'skills.items.crmAutomation',
      },
    ],
  },
];
