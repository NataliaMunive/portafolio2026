import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';

export default function FooterSection() {
  const { t, i18n } = useTranslation();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerDegreeText = i18n.language === 'es'
    ? 'Ingeniería en Sistemas Computacionales'
    : 'Computer Systems Engineering';

  return (
    <footer className="pt-14 pb-28 border-t border-[#a39171]/20 bg-[#fbfaf8] dark:bg-[#151515] transition-colors">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Brand & Subtitle */}
        <div className="space-y-1 text-center md:text-left font-serif">
          <p className="font-bold text-base text-[#8a7b5d] dark:text-[#c5b291]">
            Erika Natalia Munive Hernández • {currentYear}
          </p>
          <p className="text-xs opacity-75 font-mono text-[#6e5f4d] dark:text-[#c5b291]">
            {footerDegreeText}
          </p>
        </div>

        {/* Contact Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-xs font-mono">
          <a
            href="mailto:nmunivee@gmail.com"
            className="hover:text-[#a39171] transition-colors flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5 text-[#8a7b5d] dark:text-[#c5b291]" />
            <span>nmunivee@gmail.com</span>
          </a>

          <a
            href="tel:+525514716130"
            className="hover:text-[#a39171] transition-colors flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-[#8a7b5d] dark:text-[#c5b291]" />
            <span>+52 55 1471 6130</span>
          </a>

          <a
            href="https://github.com/NataliaMunive"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#a39171] transition-colors flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5 text-[#8a7b5d] dark:text-[#c5b291]" />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/nataliamunive"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#a39171] transition-colors flex items-center gap-1.5"
          >
            <Linkedin className="w-3.5 h-3.5 text-[#8a7b5d] dark:text-[#c5b291]" />
            <span>LinkedIn</span>
          </a>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          className="px-4 py-2 rounded-md border border-[#6e5f4d] dark:border-[#c5b291] font-mono text-xs font-bold hover:bg-[#6e5f4d] hover:text-white dark:hover:bg-[#c5b291] dark:hover:text-[#121212] transition-colors flex items-center gap-2"
          aria-label={t('footer.back_to_top')}
        >
          <span>{t('footer.back_to_top')}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}
