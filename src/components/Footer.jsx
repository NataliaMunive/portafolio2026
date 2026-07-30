import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';

export default function Footer({ darkMode }) {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`mt-12 py-10 border-t transition-colors duration-500
      ${darkMode ? 'bg-coffee-darkCard border-white/5 text-coffee-darkText' : 'bg-coffee-card border-black/5 text-coffee-text'}`}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="space-y-1 text-center md:text-left">
          <p className="font-space font-bold text-base">
            Erika Natalia Munive Hernández <span className="opacity-50">•</span> {currentYear}
          </p>
          <p className="text-xs opacity-70">
            {t('footer.rights')} — ESCOM IPN
          </p>
        </div>

        {/* Quick Contact Icons */}
        <div className="flex items-center gap-4 text-sm font-medium">
          <a
            href="mailto:nmunivee@gmail.com"
            className="hover:opacity-100 opacity-70 transition-opacity flex items-center gap-1.5"
            title="nmunivee@gmail.com"
          >
            <Mail className="w-4 h-4" />
            <span className="hidden sm:inline">nmunivee@gmail.com</span>
          </a>

          <a
            href="tel:+525514716130"
            className="hover:opacity-100 opacity-70 transition-opacity flex items-center gap-1.5"
            title="+52 55 1471 6130"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">+52 55 1471 6130</span>
          </a>

          <a
            href="https://github.com/NataliaMunive"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-100 opacity-70 transition-opacity p-1"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="https://www.linkedin.com/in/nataliamunive"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-100 opacity-70 transition-opacity p-1"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className={`p-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1 text-xs font-medium`}
          aria-label={t('footer.back_to_top')}
        >
          <span>{t('footer.back_to_top')}</span>
          <ArrowUp className="w-4 h-4" />
        </button>

      </div>
    </footer>
  );
}
