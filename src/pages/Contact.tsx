import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Linkedin, Mail, Copy, Check } from 'lucide-react';
import { useTheme } from '../components/Layout';
import { usePageTitle } from '../hooks/usePageTitle';

const contacts = [
  {
    title: 'Email',
    description: 'sravanworld95@gmail.com',
    href: 'mailto:sravanworld95@gmail.com',
    icon: Mail,
    copyValue: 'sravanworld95@gmail.com',
  },
  {
    title: 'LinkedIn',
    description: 'sai-sravan-biyyapu',
    href: 'https://www.linkedin.com/in/sai-sravan-biyyapu/',
    icon: Linkedin,
    copyValue: 'https://www.linkedin.com/in/sai-sravan-biyyapu/',
  },
];

export default function Contact() {
  const { theme } = useTheme();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  usePageTitle('Contact');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCopy = async (value: string, index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback for non-HTTPS contexts
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-32 sm:pb-36">
      <motion.h1
        data-wf="contact-title"
        className="page-title text-title mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Contact
      </motion.h1>
      <motion.p
        data-wf="contact-intro"
        className="mb-10 text-body"
        style={{ color: theme.textMuted }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        Email is the quickest way to reach me.
      </motion.p>

      <div data-wf-group className="flex flex-col gap-4">
        {contacts.map((contact, i) => (
          // The card itself is static; only the copy button and the open-link arrow are interactive.
          <motion.div
            key={contact.title}
            data-wf={i === 0 ? 'contact-card' : undefined}
            data-wf-component="ContactCard"
            className="flex items-center gap-4 p-5 rounded-xl border"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.border,
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
          >
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: theme.bg }}
            >
              <contact.icon className="w-5 h-5" style={{ color: theme.text }} aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-body font-semibold">{contact.title}</h2>
              <p className="text-small truncate" style={{ color: theme.textMuted }}>
                {contact.description}
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => handleCopy(contact.copyValue, i, e)}
              className={`h-9 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${copiedIndex === i ? 'px-2.5' : 'w-9'}`}
              style={{ color: theme.textMuted, backgroundColor: theme.bg, outlineColor: theme.text }}
              aria-label={`Copy ${contact.title}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copiedIndex === i ? (
                  <motion.span
                    key="check"
                    className="flex items-center gap-1"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    style={{ color: theme.text }}
                  >
                    <Check className="w-3.5 h-3.5" style={{ color: theme.primary }} />
                    <span className="text-caption font-medium">Copied!</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Copy className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <a
              href={contact.href}
              target={contact.href.startsWith('mailto') ? undefined : '_blank'}
              rel={contact.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              aria-label={contact.href.startsWith('mailto') ? `Send an email to ${contact.description}` : `Open ${contact.title} (opens in a new tab)`}
              className="group w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: theme.textMuted, backgroundColor: theme.bg, outlineColor: theme.text }}
            >
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
