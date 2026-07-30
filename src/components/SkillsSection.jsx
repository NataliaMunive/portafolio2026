import React from 'react';
import { useTranslation } from 'react-i18next';

export default function SkillsSection() {
  const { t } = useTranslation();

  const categories = [
    { title: t('skills.frontend'), items: t('skills.frontend_items', { returnObjects: true }) },
    { title: t('skills.software_eng'), items: t('skills.software_eng_items', { returnObjects: true }) },
    { title: t('skills.qa'), items: t('skills.qa_items', { returnObjects: true }) },
    { title: t('skills.database'), items: t('skills.database_items', { returnObjects: true }) },
    { title: t('skills.tools'), items: t('skills.tools_items', { returnObjects: true }) },
    { title: t('skills.soft'), items: t('skills.soft_items', { returnObjects: true }) },
  ];

  return (
    <section id="habilidades" className="py-16 border-t border-[#a39171]/20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-serif font-bold text-center mb-12 tracking-wide uppercase">
          {t('skills.title')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-[#a39171]/40 bg-[#fbfaf8] dark:bg-[#1a1a1a] shadow-sm space-y-4 hover:border-[#a39171] transition-all"
            >
              <h3 className="font-serif font-bold text-xl border-b border-[#a39171]/30 pb-2 text-[#8a7b5d] dark:text-[#c5b291]">
                {cat.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {Array.isArray(cat.items) && cat.items.map((item, itemIdx) => (
                  <span
                    key={itemIdx}
                    className="px-3 py-1 text-xs font-mono rounded border border-[#6e5f4d]/40 text-[#111111] dark:text-[#f5f5f5] bg-white dark:bg-[#222222]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
