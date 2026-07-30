import React from 'react';
import { useTranslation } from 'react-i18next';
import { Github } from 'lucide-react';

export default function ProjectsSection() {
  const { t } = useTranslation();

  const projects = [
    {
      id: 'vescom',
      title: t('projects.vescom.title'),
      desc: t('projects.vescom.desc'),
      tech: t('projects.vescom.tech', { returnObjects: true }),
      github: 'https://github.com/NataliaMunive/V-ESCOM'
    },
    {
      id: 'banca',
      title: t('projects.banca.title'),
      desc: t('projects.banca.desc'),
      tech: t('projects.banca.tech', { returnObjects: true }),
      github: 'https://github.com/NataliaMunive/Sistema-Bancario-Distribuido'
    },
    {
      id: 'peludo',
      title: t('projects.peludo.title'),
      desc: t('projects.peludo.desc'),
      tech: t('projects.peludo.tech', { returnObjects: true }),
      github: 'https://github.com/NataliaMunive/Vuelve-Peludo'
    },
    {
      id: 'consultorio',
      title: t('projects.consultorio.title'),
      desc: t('projects.consultorio.desc'),
      tech: t('projects.consultorio.tech', { returnObjects: true }),
      github: 'https://github.com/NataliaMunive/Gestion-Consultorio'
    }
  ];

  return (
    <section id="proyectos" className="py-12 sm:py-16 border-t border-[#a39171]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-center mb-8 sm:mb-12 tracking-wide uppercase text-[#a39171] dark:text-[#c5b291]">
          {t('projects.title')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="p-6 sm:p-8 rounded-2xl border border-[#a39171]/40 bg-[#fbfaf8] dark:bg-[#1a1a1a] shadow-sm flex flex-col justify-between space-y-6 hover:border-[#a39171] transition-all"
            >
              <div className="space-y-3">
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#8a7b5d] dark:text-[#c5b291]">
                  {proj.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed opacity-90 font-serif">
                  {proj.desc}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {Array.isArray(proj.tech) && proj.tech.map((tItem, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-mono rounded border border-[#8a7b5d]/30 text-[#8a7b5d] dark:text-[#c5b291]"
                    >
                      {tItem}
                    </span>
                  ))}
                </div>
              </div>

              {/* GitHub Link Button ONLY */}
              <div className="pt-2">
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-[#6e5f4d] font-mono text-xs font-bold hover:bg-[#6e5f4d] hover:text-white dark:hover:bg-[#c5b291] dark:hover:text-[#121212] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>{t('projects.github_repo')}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
