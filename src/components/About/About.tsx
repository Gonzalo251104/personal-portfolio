'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import styles from './About.module.css';

export function About() {
  const t = useTranslations('about');

  const stats = [
    { number: '3+', label: t('stat_experience') },
    { number: '15+', label: t('stat_projects') },
    { number: '10+', label: t('stat_skills') },
  ];

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <div className="sectionHeader">
          <h2 className="sectionTitle">{t('title')}</h2>
          <p className="sectionSubtitle">{t('subtitle')}</p>
        </div>

        <div className={styles.grid}>
          {/* Profile Image Column */}
          <motion.div
            className={styles.imageWrapper}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.imageFrame}>
              <div className={styles.avatar}>
                <span>G</span>
              </div>
            </div>
          </motion.div>

          {/* Bio Text Column */}
          <motion.div
            className={styles.bio}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.bioText}>
              <p>{t('bio_1')}</p>
              <p>{t('bio_2')}</p>
              <p>{t('bio_3')}</p>
            </div>

            {/* Stats Row */}
            <div className={styles.stats}>
              {stats.map((stat, index) => (
                <div key={index} className={styles.statItem}>
                  <span className={`${styles.statNumber} gradientText`}>
                    {stat.number}
                  </span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
