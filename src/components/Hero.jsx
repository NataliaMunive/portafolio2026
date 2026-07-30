import React from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Github, Linkedin, Mail, Phone, MapPin, GraduationCap, Languages } from 'lucide-react';

export default function Hero({ darkMode }) {
  const { t, i18n } = useTranslation();
  const cvFileName = i18n.language === 'es' ? '/CV_Natalia_Munive_ES.pdf' : '/CV_Natalia_Munive_EN.pdf';

  return (
    <section id="sobre-mi" className="pt-28 pb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Tarjeta Hero (Ocupa 2 columnas) */}
        <div className={`col-span-1 md:col-span-2 p-8 sm:p-10 rounded-bento border transition-all duration-300 hover:shadow-sm flex flex-col justify-between space-y-6
          ${darkMode ? 'bg-coffee-darkCard border-white/5 text-coffee-darkText' : 'bg-coffee-card border-black/5 text-coffee-text'}`}>
          
          <div className="space-y-4">
            {/* Status & Institution Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-coffee-accent/15 text-coffee-accent dark:bg-coffee-darkAccent/20 dark:text-coffee-darkAccent">
              <GraduationCap className="w-4 h-4" />
              <span>{t('hero.institution')}</span>
              <span className="opacity-40">•</span>
              <span>{t('hero.status')}</span>
            </div>

            {/* Main Title */}
            <h1 className="font-space text-4xl sm:text-5xl font-bold tracking-tight">
              {t('hero.title')}
            </h1>

            <p className="font-space text-lg font-medium text-coffee-accent dark:text-coffee-darkAccent">
              {t('hero.role')}
            </p>

            {/* Profile Bio from CV */}
            <p className="text-sm sm:text-base opacity-85 leading-relaxed font-inter">
              {t('hero.profile')}
            </p>
          </div>

          {/* Contact & Languages Pills */}
          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap gap-4 text-xs font-medium opacity-80">
              <a href="mailto:nmunivee@gmail.com" className="flex items-center gap-1.5 hover:underline">
                <Mail className="w-3.5 h-3.5" />
                <span>{t('hero.contact_email')}</span>
              </a>
              <a href="tel:+525514716130" className="flex items-center gap-1.5 hover:underline">
                <Phone className="w-3.5 h-3.5" />
                <span>{t('hero.contact_phone')}</span>
              </a>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{t('hero.location')}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5" />
                <span>{t('hero.languages')}</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={cvFileName}
                download
                className={`px-6 py-3 rounded-full font-medium text-sm transition-transform hover:-translate-y-1 inline-flex items-center gap-2 shadow-sm
                  ${darkMode ? 'bg-coffee-darkAccent text-coffee-darkBg' : 'bg-coffee-accent text-coffee-bg'}`}
              >
                <Download className="w-4 h-4" />
                <span>{t('nav.download_cv')}</span>
              </a>

              <a
                href="https://github.com/NataliaMunive"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-5 py-3 rounded-full font-medium text-sm transition-transform hover:-translate-y-1 inline-flex items-center gap-2 border
                  ${darkMode ? 'border-coffee-darkText/20 hover:bg-white/5' : 'border-coffee-text/20 hover:bg-black/5'}`}
              >
                <Github className="w-4 h-4" />
                <span>{t('hero.github_btn')}</span>
              </a>

              <a
                href="https://www.linkedin.com/in/nataliamunive"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-5 py-3 rounded-full font-medium text-sm transition-transform hover:-translate-y-1 inline-flex items-center gap-2 border
                  ${darkMode ? 'border-coffee-darkText/20 hover:bg-white/5' : 'border-coffee-text/20 hover:bg-black/5'}`}
              >
                <Linkedin className="w-4 h-4" />
                <span>{t('hero.linkedin_btn')}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Tarjeta de Foto (Ocupa 1 columna) */}
        <div className={`col-span-1 p-2 rounded-bento border overflow-hidden flex items-center justify-center
          ${darkMode ? 'bg-coffee-darkCard border-white/5' : 'bg-coffee-card border-black/5'}`}>
          <img 
            src="/img/yo.png" 
            alt="Erika Natalia Munive Hernández" 
            className="w-full h-full min-h-[320px] object-cover rounded-[2.2rem] opacity-95 hover:opacity-100 transition-opacity"
            onError={(e) => {
              e.target.onerror = null;
              e.target.style.display = 'none';
              e.target.parentNode.innerHTML = `
                <div class="w-full h-full min-h-[320px] rounded-[2.2rem] flex flex-col items-center justify-center p-6 text-center bg-black/5 dark:bg-white/5">
                  <span class="font-space text-3xl font-bold">NM.</span>
                  <span class="text-xs opacity-70 mt-2 font-inter">Ing. Natalia Munive</span>
                  <span class="text-[11px] opacity-50 mt-1">ESCOM - IPN</span>
                </div>
              `;
            }}
          />
        </div>

      </div>
    </section>
  );
}
