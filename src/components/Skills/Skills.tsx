'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { skillCategories } from '@/data/portfolio';
import styles from './Skills.module.css';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Skills() {
  const t = useTranslations('skills');

  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <div className="sectionHeader">
          <h2 className="sectionTitle">
            {t('title')}
          </h2>
          <p className="sectionSubtitle">{t('subtitle')}</p>
        </div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.translationKey}
              className={`glassCard ${styles.card}`}
              variants={cardVariants}
            >
              <h3 className={styles.cardTitle}>
                {t(category.translationKey)}
              </h3>
              <div className={styles.skillsList}>
                {category.skills.map((skill) => (
                  <div key={skill.name} className={styles.skillItem}>
                    <span className={styles.skillDot} />
                    <span className={styles.skillName}>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
