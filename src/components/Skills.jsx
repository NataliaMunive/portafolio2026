import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layout, Network, ShieldCheck, Database, Wrench, UserCheck } from 'lucide-react';

export default function Skills({ darkMode }) {
  const { t } = useTranslation();

  const skillCategories = [
    {
      id: 'frontend',
      title: t('skills.frontend'),
      items: t('skills.frontend_items', { returnObjects: true }),
      icon: Layout,
    },
    {
      id: 'software_eng',
      title: t('skills.software_eng'),
      items: t('skills.software_eng_items', { returnObjects: true }),
      icon: Network,
    },
    {
      id: 'qa',
      title: t('skills.qa'),
      items: t('skills.qa_items', { returnObjects: true }),
      icon: ShieldCheck,
    },
    {
      id: 'database',
      title: t('skills.database'),
      items: t('skills.database_items', { returnObjects: true }),
      icon: Database,
    },
    {
      id: 'tools',
      title: t('skills.tools'),
      items: t('skills.tools_items', { returnObjects: true }),
      icon: Wrench,
    },
    {
      id: 'soft',
      title: t('skills.soft'),
      items: t('skills.soft_items', { returnObjects: true }),
      icon: UserCheck,
    }
  ];

  return (
    <section id="habilidades" className="py-6">
      <h2 className="font-space text-3xl font-bold mb-6">
        {t('skills.title')}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat) => {
          const IconComponent = cat.icon;
          return (
            <div
              key={cat.id}
              className={`p-6 rounded-bento border transition-all duration-300 hover:shadow-sm space-y-4
                ${darkMode ? 'bg-coffee-darkCard border-white/5 text-coffee-darkText' : 'bg-coffee-card border-black/5 text-coffee-text'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-2xl ${darkMode ? 'bg-white/5 text-coffee-darkAccent' : 'bg-black/5 text-coffee-accent'}`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="font-space font-bold text-lg leading-tight">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {Array.isArray(cat.items) && cat.items.map((item, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 text-xs rounded-full border transition-colors
                      ${darkMode 
                        ? 'border-coffee-darkAccent/40 text-coffee-darkText bg-white/5' 
                        : 'border-coffee-accent/40 text-coffee-text bg-black/5'}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
