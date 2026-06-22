'use client';

import { useTranslations } from 'next-intl';
import { Github, Linkedin, Twitter, Heart, ArrowUp } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data/portfolio';
import styles from './Footer.module.css';

const iconMap: Record<string, typeof Github> = {
  Github,
  Linkedin,
  Twitter,
};

export function Footer() {
  const t = useTranslations('footer');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.top}>
          <button
            onClick={scrollToTop}
            className={styles.backToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.socials}>
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon] || Github;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={link.name}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>

          <p className={styles.builtWith}>
            {t('built_with')} <Heart size={14} className={styles.heart} /> {t('and')} Next.js
          </p>

          <p className={styles.copyright}>
            © {new Date().getFullYear()} {personalInfo.name}. {t('rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
