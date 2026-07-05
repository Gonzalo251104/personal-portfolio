'use client';

import { motion } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { Briefcase } from 'lucide-react';
import { experiences } from '@/data/portfolio';
import styles from './Experience.module.css';

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

/**
 * Experience component.
 * Renders a vertical timeline displaying professional experience milestones,
 * roles, companies, descriptions, and technologies used in each job.
 * Handles English/Spanish translation for experience details dynamically.
 *
 * @returns A JSX element representing the Experience section.
 */
export function Experience() {
  const t = useTranslations('experience');
  const locale = useLocale();

  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <div className="sectionHeader">
          <h2 className="sectionTitle">{t('title')}</h2>
          <p className="sectionSubtitle">{t('subtitle')}</p>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className={styles.timelineItem}
              variants={itemVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.15 }}
            >
              <div className={styles.timelineDot}>
                <Briefcase size={16} />
              </div>
              <div className={`glassCard ${styles.timelineCard}`}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.role}>
                      {locale === 'es' ? exp.roleEs : exp.role}
                    </h3>
                    <p className={styles.company}>{exp.company}</p>
                  </div>
                  <span className={styles.period}>{exp.period}</span>
                </div>
                <ul className={styles.descriptionList}>
                  {(locale === 'es' ? exp.descriptionEs : exp.description).map(
                    (item, i) => (
                      <li key={i} className={styles.descriptionItem}>
                        {item}
                      </li>
                    )
                  )}
                </ul>
                <div className={styles.techStack}>
                  {exp.technologies.map((tech) => (
                    <span key={tech} className={styles.techBadge}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
