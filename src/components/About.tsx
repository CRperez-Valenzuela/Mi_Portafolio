import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const About = () => {
  const { t } = useTranslation();
  const paragraphs = t('about.description')
    .split('\n\n')
    .filter((paragraph) => paragraph.trim().length > 0);
  const lastIndex = paragraphs.length - 1;

  return (
    <section id="about" className="px-4 pb-28 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title mb-8"
        >
          {t('about.title')}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="content-section"
        >
          <img
            src="https://res.cloudinary.com/dmas5fdhw/image/upload/v1741298263/Remove_background_project_k6dlox.png"
            alt=""
            aria-hidden="true"
            className="mx-auto mb-6 h-20 w-20"
            decoding="async"
          />
          <div className="space-y-4">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-center leading-relaxed ${
                  index === 0
                    ? 'text-lg text-white md:text-xl'
                    : index === lastIndex
                      ? 'text-lg font-medium text-white'
                      : 'text-base text-slate-light md:text-lg'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
