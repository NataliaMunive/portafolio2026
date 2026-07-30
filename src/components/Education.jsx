import React from 'react';
import { useTranslation } from 'react-i18next';
import { GraduationCap, Award, BookOpen, Shield } from 'lucide-react';

export default function Education({ darkMode }) {
  const { t } = useTranslation();

  const eduItems = [
    {
      id: 'escom',
      title: t('education.escom.institution'),
      degree: t('education.escom.degree'),
      status: t('education.escom.status'),
      period: t('education.escom.period'),
      location: t('education.escom.location'),
      icon: GraduationCap,
      badge: 'Pasante 100%'
    },
    {
      id: 'cecyt',
      title: t('education.cecyt.institution'),
      degree: t('education.cecyt.degree'),
      status: 'Técnico Graduado',
      period: t('education.cecyt.period'),
      location: t('education.cecyt.location'),
      icon: Award,
      badge: 'IPN'
    },
    {
      id: 'alura',
      title: t('education.alura.institution'),
      degree: t('education.alura.degree'),
      status: t('education.alura.status'),
      period: t('education.alura.period'),
      location: 'Latinoamérica',
      icon: BookOpen,
      badge: 'Oracle ONE'
    },
    {
      id: 'ciso',
      title: t('education.ciso.institution'),
      degree: t('education.ciso.degree'),
      status: t('education.ciso.status'),
      period: t('education.ciso.period'),
      location: 'Certificación 2024',
      icon: Shield,
      badge: 'Gen 3 CISO'
    }
  ];

  return (
    <section id="educacion" className="py-6">
      <h2 className="font-space text-3xl font-bold mb-6">
        {t('education.title')}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {eduItems.map((item) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.id}
              className={`p-6 rounded-bento border transition-all duration-300 hover:shadow-sm space-y-3
                ${darkMode ? 'bg-coffee-darkCard border-white/5 text-coffee-darkText' : 'bg-coffee-card border-black/5 text-coffee-text'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-2xl ${darkMode ? 'bg-white/5 text-coffee-darkAccent' : 'bg-black/5 text-coffee-accent'}`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-space font-bold text-lg leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs opacity-70">
                      {item.period} • {item.location}
                    </p>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 text-xs rounded-full font-medium border shrink-0
                  ${darkMode ? 'border-coffee-darkAccent/50 text-coffee-darkAccent' : 'border-coffee-accent/50 text-coffee-accent'}`}>
                  {item.badge}
                </span>
              </div>

              <div className="pt-1">
                <p className="font-semibold text-sm">
                  {item.degree}
                </p>
                <p className="text-xs opacity-80 mt-0.5">
                  {item.status}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
