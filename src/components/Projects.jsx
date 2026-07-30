import React from 'react';
import { useTranslation } from 'react-i18next';
import { Github, Code2, Cloud, Heart, Stethoscope } from 'lucide-react';

export default function Projects({ darkMode }) {
  const { t } = useTranslation();

  const projectsList = [
    {
      id: 'vescom',
      title: t('projects.vescom.title'),
      desc: t('projects.vescom.desc'),
      tech: t('projects.vescom.tech', { returnObjects: true }),
      github: 'https://github.com/NataliaMunive/V-ESCOM',
      icon: Code2,
      isFeatured: true
    },
    {
      id: 'banca',
      title: t('projects.banca.title'),
      desc: t('projects.banca.desc'),
      tech: t('projects.banca.tech', { returnObjects: true }),
      github: 'https://github.com/NataliaMunive/Sistema-Bancario-Distribuido',
      icon: Cloud,
      isFeatured: false
    },
    {
      id: 'peludo',
      title: t('projects.peludo.title'),
      desc: t('projects.peludo.desc'),
      tech: t('projects.peludo.tech', { returnObjects: true }),
      github: 'https://github.com/NataliaMunive/Vuelve-Peludo',
      icon: Heart,
      isFeatured: false
    },
    {
      id: 'consultorio',
      title: t('projects.consultorio.title'),
      desc: t('projects.consultorio.desc'),
      tech: t('projects.consultorio.tech', { returnObjects: true }),
      github: 'https://github.com/NataliaMunive/Gestion-Consultorio',
      icon: Stethoscope,
      isFeatured: false
    }
  ];

  return (
    <section id="proyectos" className="py-6">
      <h2 className="font-space text-3xl font-bold mb-6">
        {t('projects.title')}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsList.map((project) => {
          const IconComp = project.icon;
          return (
            <div
              key={project.id}
              className={`p-8 rounded-bento border transition-all duration-300 hover:shadow-sm flex flex-col justify-between space-y-6
                ${project.isFeatured ? 'md:col-span-2' : 'col-span-1'}
                ${darkMode ? 'bg-coffee-darkCard border-white/5 text-coffee-darkText' : 'bg-coffee-card border-black/5 text-coffee-text'}`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-2xl ${darkMode ? 'bg-white/5 text-coffee-darkAccent' : 'bg-black/5 text-coffee-accent'}`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-space text-2xl font-bold">
                      {project.title}
                    </h3>
                  </div>

                  {project.isFeatured && (
                    <span className={`px-3 py-1 text-xs rounded-full font-medium border
                      ${darkMode ? 'border-coffee-darkAccent text-coffee-darkAccent' : 'border-coffee-accent text-coffee-accent'}`}>
                      Destacado (V-ESCOM)
                    </span>
                  )}
                </div>

                <p className="opacity-80 text-sm sm:text-base leading-relaxed font-inter">
                  {project.desc}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((tItem, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1 text-xs rounded-full border
                        ${darkMode ? 'border-coffee-darkAccent/40 text-coffee-darkAccent' : 'border-coffee-accent/40 text-coffee-accent'}`}
                    >
                      {tItem}
                    </span>
                  ))}
                </div>
              </div>

              {/* GitHub Button Only */}
              <div className="pt-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-5 py-2.5 rounded-full font-medium text-xs transition-transform hover:-translate-y-0.5 inline-flex items-center gap-2 border shadow-sm
                    ${darkMode ? 'border-coffee-darkText/20 hover:bg-white/5' : 'border-coffee-text/20 hover:bg-black/5'}`}
                >
                  <Github className="w-4 h-4" />
                  <span>{t('projects.view_code')}</span>
                </a>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
