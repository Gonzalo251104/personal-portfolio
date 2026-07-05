'use client';

import { motion, Variants } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Github, Linkedin, Download, ChevronDown } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data/portfolio';
import styles from './Hero.module.css';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

/**
 * Hero component.
 * Renders the introductory section of the portfolio, featuring custom background gradient orbs,
 * dynamic greeting animations, and primary Call-To-Action (CTA) buttons (View Projects, Contact, Download CV).
 *
 * @returns A JSX element representing the Hero section.
 */
export function Hero() {
  const t = useTranslations('hero');

  /**
   * Helper function to match social network names with their Lucide icon components.
   *
   * @param iconName - Name of the social media platform (e.g., "Github", "Linkedin").
   * @returns Lucide icon component or null.
   */
  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'github':
        return <Github size={20} />;
      case 'linkedin':
        return <Linkedin size={20} />;
      default:
        return null;
    }
  };

  return (
    <section className={styles.hero}>
      {/* Background decoration */}
      <div className={styles.background}>
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
      </div>

      <div className="container">
        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.p className={styles.greeting} variants={itemVariants}>
            {t('greeting')}
          </motion.p>
          
          <motion.h1 className={styles.name} variants={itemVariants}>
            <span className="gradientText">{personalInfo.name}</span>
          </motion.h1>

          <motion.h2 className={styles.role} variants={itemVariants}>
            {t('role')}
          </motion.h2>

          <motion.p className={styles.description} variants={itemVariants}>
            {t('description')}
          </motion.p>

          <motion.div className={styles.ctas} variants={itemVariants}>
            <a href="#projects" className="btnPrimary">
              {t('cta_projects')}
            </a>
            <a href={personalInfo.resumeUrl} download className="btnSecondary" style={{ gap: '0.5rem' }}>
              <Download size={18} />
              <span>{t('cta_cv')}</span>
            </a>
            <a href="#contact" className="btnSecondary">
              {t('cta_contact')}
            </a>
          </motion.div>

          <motion.div className={styles.socials} variants={itemVariants}>
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label={link.name}
              >
                {getIcon(link.icon)}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className={styles.scrollIndicator}>
        <a href="#about" aria-label="Scroll down to About section">
          <ChevronDown size={28} />
        </a>
      </div>
    </section>
  );
}
