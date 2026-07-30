import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Github, Linkedin, GraduationCap, Mail, Phone } from 'lucide-react';
import MandalaBackground from './MandalaBackground';

export default function HeroSection() {
  const { t, i18n } = useTranslation();
  const [animationPhase, setAnimationPhase] = useState('initial');
  
  const cvFileName = i18n.language === 'es' 
    ? '/cv/CV_ErikaNataliaMuniveHernandez-esp.pdf' 
    : '/cv/CV_ErikaNataliaMuniveHernandez_en.pdf';

  useEffect(() => {
    const t1 = setTimeout(() => {
      setAnimationPhase('visible');
    }, 2800);

    const t2 = setTimeout(() => {
      setAnimationPhase('inverted');
    }, 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <section id="sobre-mi" className="relative w-full min-h-screen flex items-center justify-center pt-20 pb-10 sm:pt-24 sm:pb-12 overflow-hidden">
      
      {/* SVG Mandala Background */}
      <MandalaBackground animationPhase={animationPhase} />

      {/* Responsive 3-Column Layout Grid (On mobile, Center column shows first!) */}
      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        
        {/* 1. Columna Central (En móvil se muestra arriba de la bio para causar el primer impacto visual) */}
        <div className="lg:col-span-4 lg:order-2 flex flex-col items-center justify-center gap-5 sm:gap-6 text-center my-2 lg:my-0">
          
          {/* Rectángulo del Nombre */}
          <div className={`name-block ${animationPhase === 'visible' || animationPhase === 'inverted' ? 'visible' : ''} ${animationPhase === 'inverted' ? 'inverted' : ''}`}>
            {t('hero.name_block')}
          </div>

          {/* Botones de Redes y CV */}
          <div className={`buttons-container fade-target ${animationPhase === 'inverted' ? 'fade-in' : ''}`}>
            <a
              href="https://github.com/NataliaMunive"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 sm:gap-2"
            >
              <Github className="w-4 h-4" />
              <span>{t('hero.github_btn')}</span>
            </a>

            <a
              href="https://www.linkedin.com/in/nataliamunive"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 sm:gap-2"
            >
              <Linkedin className="w-4 h-4" />
              <span>{t('hero.linkedin_btn')}</span>
            </a>

            <a
              href={cvFileName}
              download
              className="flex items-center gap-1.5 sm:gap-2"
            >
              <Download className="w-4 h-4" />
              <span>{t('hero.cv_btn')}</span>
            </a>
          </div>

        </div>

        {/* 2. Columna Izquierda: Perfil Profesional */}
        <div className={`lg:col-span-4 lg:order-1 flex flex-col justify-center space-y-3 sm:space-y-4 font-serif fade-target ${animationPhase === 'inverted' ? 'fade-in' : ''}`}>
          
          <div className="inline-flex items-center gap-2 px-3 py-0.5 sm:py-1 rounded-full text-xs font-mono font-bold bg-[#a39171]/15 text-[#8a7b5d] dark:text-[#c5b291] w-fit border border-[#a39171]/30">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{t('hero.title_badge')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif leading-tight text-[#111111] dark:text-[#f5f5f5]" dangerouslySetInnerHTML={{ __html: t('hero.greeting') }} />
          
          <p className="text-xs sm:text-sm lg:text-base leading-relaxed opacity-95 text-[#222222] dark:text-[#eae6e3] font-serif">
            {t('hero.bio_p1')}
          </p>

        </div>

        {/* 3. Columna Derecha: Información Personal */}
        <div className={`lg:col-span-4 lg:order-3 flex flex-col justify-center space-y-3 sm:space-y-4 font-serif fade-target ${animationPhase === 'inverted' ? 'fade-in' : ''}`}>
          
          <h2 className="font-bold font-serif text-xl sm:text-2xl text-[#8a7b5d] dark:text-[#c5b291] border-b border-[#a39171]/25 pb-1.5">
            {t('hero.personal_info_title')}
          </h2>
          
          <div className="space-y-2.5 sm:space-y-3 font-serif">
            <div>
              <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#8a7b5d] dark:text-[#c5b291] block mb-0.5">
                {t('hero.nombre_label')}
              </span>
              <p className="text-sm sm:text-base text-[#111111] dark:text-[#f5f5f5] font-serif">
                {t('hero.nombre_val')}
              </p>
            </div>

            <div>
              <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#8a7b5d] dark:text-[#c5b291] block mb-0.5">
                {t('hero.carrera_label')}
              </span>
              <p className="text-xs sm:text-sm text-[#111111] dark:text-[#f5f5f5] font-serif">
                {t('hero.carrera_val')}
              </p>
            </div>

            <div>
              <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#8a7b5d] dark:text-[#c5b291] block mb-0.5">
                {t('hero.residencia_label')}
              </span>
              <p className="text-xs sm:text-sm text-[#111111] dark:text-[#f5f5f5] font-serif">
                {t('hero.residencia_val')}
              </p>
            </div>

            <div>
              <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#8a7b5d] dark:text-[#c5b291] block mb-0.5">
                {t('hero.idiomas_label')}
              </span>
              <p className="text-xs sm:text-sm text-[#111111] dark:text-[#f5f5f5] font-serif">
                {t('hero.idiomas_val')}
              </p>
            </div>
          </div>

          <div className="pt-2 sm:pt-3 border-t border-[#a39171]/25 space-y-1.5 text-xs font-mono">
            <a
              href="mailto:nmunivee@gmail.com"
              className="flex items-center gap-2 text-[#111111] dark:text-[#f5f5f5] hover:text-[#a39171] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#8a7b5d] dark:text-[#c5b291]" />
              <span className="font-bold text-[11px] sm:text-xs">nmunivee@gmail.com</span>
            </a>

            <a
              href="tel:+525514716130"
              className="flex items-center gap-2 text-[#111111] dark:text-[#f5f5f5] hover:text-[#a39171] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#8a7b5d] dark:text-[#c5b291]" />
              <span className="font-bold text-[11px] sm:text-xs">+52 55 1471 6130</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
