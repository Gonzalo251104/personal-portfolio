'use client';

import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Terminal } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data/portfolio';
import styles from './Contact.module.css';

/**
 * Represents a single line of text rendered inside the terminal emulator.
 */
interface TerminalLine {
  /** The source or styling type of the line (e.g. user input, system output, or interactive link). */
  type: 'input' | 'output' | 'system' | 'link';
  /** The text content to display. */
  content: string;
  /** Optional interactive hyperlinks to render alongside the text. */
  links?: { label: string; url: string }[];
}

/**
 * Contact component.
 * Renders an interactive developer terminal emulator for the contact form, supporting custom commands
 * (`help`, `hello`, `project`, `social`, `email`, `clear`) to communicate with the owner.
 *
 * @returns A JSX element representing the Contact section.
 */
export function Contact() {
  const t = useTranslations('contact');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: 'system', content: t('terminal_greeting') },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const processCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory: TerminalLine[] = [
      ...history,
      { type: 'input', content: cmd },
    ];

    switch (trimmed) {
      case 'help':
        newHistory.push({ type: 'output', content: t('help_text') });
        break;
      case 'hello':
      case 'hi':
        newHistory.push({ type: 'output', content: t('hello_response') });
        break;
      case 'project':
        newHistory.push({ type: 'output', content: t('project_response') });
        newHistory.push({
          type: 'link',
          content: t('email_response'),
          links: [{ label: personalInfo.email, url: `mailto:${personalInfo.email}` }],
        });
        break;
      case 'social':
      case 'socials':
        newHistory.push({
          type: 'link',
          content: t('social_response'),
          links: socialLinks.map((s) => ({ label: s.name, url: s.url })),
        });
        break;
      case 'email':
        newHistory.push({
          type: 'link',
          content: t('email_response'),
          links: [{ label: personalInfo.email, url: `mailto:${personalInfo.email}` }],
        });
        break;
      case 'clear':
        setHistory([{ type: 'system', content: t('terminal_greeting') }]);
        setInput('');
        return;
      default:
        if (trimmed) {
          newHistory.push({ type: 'output', content: `'${trimmed}': ${t('unknown_command')}` });
        }
        break;
    }

    setHistory(newHistory);
    if (trimmed) {
      setCommandHistory((prev) => [...prev, cmd]);
      setHistoryIndex(-1);
    }
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      processCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  const focusInput = () => inputRef.current?.focus();

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <div className="sectionHeader">
          <h2 className="sectionTitle">{t('title')}</h2>
          <p className="sectionSubtitle">{t('subtitle')}</p>
        </div>

        <motion.div
          className={styles.terminalWrapper}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.terminalHeader}>
            <div className={styles.terminalDots}>
              <span className={styles.dot} data-color="red" />
              <span className={styles.dot} data-color="yellow" />
              <span className={styles.dot} data-color="green" />
            </div>
            <div className={styles.terminalTitle}>
              <Terminal size={14} />
              <span>ggonzalone@portfolio:~</span>
            </div>
            <div className={styles.terminalSpacer} />
          </div>

          <div
            className={styles.terminalBody}
            ref={terminalRef}
            onClick={focusInput}
          >
            {history.map((line, i) => (
              <div key={i} className={`${styles.line} ${styles[line.type]}`}>
                {line.type === 'input' && (
                  <span className={styles.prompt}>$ </span>
                )}
                {line.type === 'link' ? (
                  <div>
                    <p>{line.content}</p>
                    <div className={styles.linkList}>
                      {line.links?.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.terminalLink}
                        >
                          → {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <span style={{ whiteSpace: 'pre-wrap' }}>{line.content}</span>
                )}
              </div>
            ))}

            <div className={styles.inputLine}>
              <span className={styles.prompt}>$ </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className={styles.input}
                placeholder={t('placeholder')}
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
