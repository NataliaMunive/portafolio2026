import React from 'react';
import { useTranslation } from 'react-i18next';
import { Printer, Trophy, Zap, Gamepad2, Palette, Sparkles, BookOpen, BookMarked } from 'lucide-react';

export default function HobbiesSection() {
  const { t } = useTranslation();

  const hobbyIcons = [
    Printer,    // Impresión 3D
    Trophy,     // Tocho Bandera
    Zap,        // Gimnasia
    Gamepad2,   // Videojuegos
    Palette,    // Arte
    Sparkles,   // Letreros Neón
    BookOpen,   // Leer
    BookMarked  // Scrapbook Journal
  ];

  const hobbiesList = t('hobbies.items', { returnObjects: true });

  return (
    <section id="hobbies" className="py-16 border-t border-[#a39171]/20">
      <div className="max-w-6xl mx-auto px-6">
        
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-center mb-12 tracking-wide uppercase text-[#a39171] dark:text-[#c5b291]">
          {t('hobbies.title')}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {Array.isArray(hobbiesList) && hobbiesList.map((hobby, idx) => {
            const IconComp = hobbyIcons[idx] || Sparkles;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-[#a39171]/35 bg-[#fbfaf8] dark:bg-[#1a1a1a] shadow-sm flex flex-col items-center justify-center text-center space-y-3 hover:border-[#a39171] hover:scale-105 transition-all duration-300 group cursor-default"
              >
                <div className="p-3 rounded-full bg-[#a39171]/15 text-[#8a7b5d] dark:text-[#c5b291] group-hover:bg-[#a39171] group-hover:text-white transition-colors">
                  <IconComp className="w-6 h-6" />
                </div>
                <span className="font-serif font-bold text-sm sm:text-base text-[#111111] dark:text-[#f5f5f5]">
                  {hobby}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
