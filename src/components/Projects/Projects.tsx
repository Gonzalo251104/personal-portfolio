'use client';

import { motion } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '@/data/portfolio';
import styles from './Projects.module.css';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function Projects() {
  const t = useTranslations('projects');
  const locale = useLocale();
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <div className="sectionHeader">
          <h2 className="sectionTitle">{t('title')}</h2>
          <p className="sectionSubtitle">{t('subtitle')}</p>
        </div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {featured.map((project) => (
            <motion.article
              key={project.id}
              className={`glassCard ${styles.card}`}
              variants={cardVariants}
            >
              <div className={styles.imageArea}>
                <div className={styles.imagePlaceholder}>
                  <span className={styles.projectIcon}>{'</>'}</span>
                </div>
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>
                  {locale === 'es' ? project.descriptionEs : project.description}
                </p>

                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className={styles.links}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                    aria-label={`${t('view_code')} - ${project.title}`}
                  >
                    <Github size={18} />
                    <span>{t('view_code')}</span>
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                    aria-label={`${t('view_live')} - ${project.title}`}
                  >
                    <ExternalLink size={18} />
                    <span>{t('view_live')}</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
