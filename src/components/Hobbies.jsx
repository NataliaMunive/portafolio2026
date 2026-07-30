import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Hobbies({ darkMode }) {
  const { t } = useTranslation();

  return (
    <section id="hobbies" className="py-6">
      <h2 className="font-space text-3xl font-bold mb-6">
        {t('hobbies.title')}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pink Panthers Card */}
        <div className={`p-8 rounded-bento border transition-all duration-300 hover:shadow-sm space-y-3
          ${darkMode ? 'bg-coffee-darkCard border-white/5 text-coffee-darkText' : 'bg-coffee-card border-black/5 text-coffee-text'}`}>
          <h3 className="font-space font-bold text-2xl mb-1 flex items-center gap-2">
            <span>🏈</span> {t('hobbies.tocho.title')}
          </h3>
          <p className="text-sm opacity-80 leading-relaxed font-inter">
            {t('hobbies.tocho.desc')}
          </p>
        </div>

        {/* Bambu Lab Card */}
        <div className={`p-8 rounded-bento border transition-all duration-300 hover:shadow-sm space-y-3
          ${darkMode ? 'bg-coffee-darkCard border-white/5 text-coffee-darkText' : 'bg-coffee-card border-black/5 text-coffee-text'}`}>
          <h3 className="font-space font-bold text-2xl mb-1 flex items-center gap-2">
            <span>🖨️</span> {t('hobbies.bambu.title')}
          </h3>
          <p className="text-sm opacity-80 leading-relaxed font-inter">
            {t('hobbies.bambu.desc')}
          </p>
        </div>
      </div>
    </section>
  );
}
