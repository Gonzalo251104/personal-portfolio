'use client';

import { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Menu, X, Sun, Moon, Globe, Download, Github, Linkedin } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data/portfolio';
import styles from './Navbar.module.css';

/**
 * Navbar component.
 * Renders the top navigation header containing the site logo, desktop links,
 * theme toggler (Dark/Light), language switcher (EN/ES), and a slide-in sidebar panel for mobile views.
 *
 * @returns A JSX element representing the global navigation header.
 */
export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const switchLocale = () => {
    const newLocale = locale === 'en' ? 'es' : 'en';
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const navItems = [
    { href: '#about', label: t('about') },
    { href: '#skills', label: t('skills') },
    { href: '#projects', label: t('projects') },
    { href: '#experience', label: t('experience') },
    { href: '#contact', label: t('contact') },
  ];

  if (!mounted) return null;

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <a href="#" className={styles.logo}>
          <span className="gradientText">GG</span>
          <span>onzalone</span>
        </a>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          <ul className={styles.navLinks}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <button
              onClick={switchLocale}
              className={styles.langBtn}
              aria-label="Switch language"
            >
              <Globe size={18} />
              <span className={styles.btnText}>{locale.toUpperCase()}</span>
            </button>

            <button
              onClick={toggleTheme}
              className={styles.actionBtn}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile Nav Button */}
        <div className={styles.mobileActions}>
          <button
            onClick={switchLocale}
            className={styles.langBtn}
            aria-label="Switch language"
          >
            <Globe size={18} />
            <span className={styles.btnText}>{locale.toUpperCase()}</span>
          </button>

          <button
            onClick={toggleTheme}
            className={styles.actionBtn}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={styles.menuBtn}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-in Panel */}
      <div className={`${styles.mobilePanel} ${mobileMenuOpen ? styles.open : ''}`}>
        <div className={styles.mobilePanelContent}>
          <div className={styles.mobileHeader}>
            <a href="#" className={styles.logo} onClick={() => setMobileMenuOpen(false)}>
              <span className="gradientText">GG</span>
              <span>onzalone</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className={styles.closeBtn}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <div className={styles.mobileDivider} />

          <ul className={styles.mobileLinks}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={styles.mobileLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.mobileDivider} />

          <div className={styles.mobileActionsWrapper}>
            <a
              href={personalInfo.resumeUrl}
              download
              className="btnPrimary"
              style={{ width: '100%', justifyContent: 'center', gap: '0.5rem', marginTop: '0.5rem' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <Download size={18} />
              <span>{t('cta_cv')}</span>
            </a>
          </div>

          <div className={styles.mobileFooter}>
            <div className={styles.mobileSocials}>
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mobileSocialLink}
                  aria-label={link.name}
                >
                  {link.icon === 'Github' ? <Github size={20} /> : <Linkedin size={20} />}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div
          className={`${styles.overlay} ${mobileMenuOpen ? styles.visible : ''}`}
          onClick={() => setMobileMenuOpen(false)}
        />
      </div>
    </header>
  );
}
