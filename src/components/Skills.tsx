import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Bot, Database, Monitor, Server } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { skillCategories } from '../data/skills';
import type { SkillCategoryId } from '../types';

const CATEGORY_ICONS: Record<SkillCategoryId, LucideIcon> = {
  backend: Server,
  frontend: Monitor,
  databases: Database,
  ai: Bot,
};

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="px-4 pb-32 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title"
        >
          {t('skills.title')}
        </motion.h2>
        <p className="section-subtitle">{t('skills.subtitle')}</p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                className="card-surface flex h-full flex-col gap-4 p-5 sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {t(`skills.categories.${category.id}.title`)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-light">
                      {t(`skills.categories.${category.id}.description`)}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="badge">
                      {skill.i18nKey ? t(skill.i18nKey) : skill.name}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
