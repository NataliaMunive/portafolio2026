import React from 'react';
import { useTranslation } from 'react-i18next';
import { GraduationCap, Award, BookOpen, Shield, Cpu, ShieldCheck } from 'lucide-react';

export default function EducationSection() {
  const { t } = useTranslation();

  const certs = [
    {
      id: 'redhat',
      institution: t('education.redhat.institution'),
      title: t('education.redhat.title'),
      date: t('education.redhat.date'),
      icon: Cpu,
      badge: 'Red Hat OpenShift'
    },
    {
      id: 'ciso',
      institution: t('education.ciso.institution'),
      title: t('education.ciso.title'),
      date: t('education.ciso.date'),
      meta: `${t('education.ciso.id')} • ${t('education.ciso.aptitudes')}`,
      icon: ShieldCheck,
      badge: 'Women CISO Gen 3'
    },
    {
      id: 'alura',
      institution: t('education.alura.institution'),
      title: t('education.alura.title'),
      date: t('education.alura.date'),
      meta: `${t('education.alura.status')} • ${t('education.alura.id')}`,
      icon: BookOpen,
      badge: 'Oracle ONE (2024)'
    },
    {
      id: 'oea',
      institution: t('education.oea.institution'),
      title: t('education.oea.title'),
      date: t('education.oea.date'),
      meta: t('education.oea.aptitudes'),
      icon: Shield,
      badge: 'OEA / OAS (2023)'
    }
  ];

  return (
    <section id="educacion" className="py-16 border-t border-[#a39171]/20">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-left tracking-wide uppercase text-[#a39171] dark:text-[#c5b291]">
          {t('education.title')}
        </h2>

        {/* 1. Grados Académicos */}
        <div>
          <h3 className="font-serif font-bold text-xl text-[#8a7b5d] dark:text-[#c5b291] mb-6 uppercase tracking-wider border-b border-[#a39171]/30 pb-2">
            {t('education.academic_title')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* ESCOM */}
            <div className="p-8 rounded-2xl border border-[#a39171]/40 bg-[#ffffff] dark:bg-[#1a1a1a] shadow-sm flex flex-col items-center justify-center text-center space-y-4 hover:border-[#a39171] transition-all">
              <div className="w-16 h-16 rounded-full bg-[#a39171]/15 text-[#8a7b5d] dark:text-[#c5b291] flex items-center justify-center font-bold text-xl border border-[#a39171]/30">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xl text-[#111111] dark:text-[#f5f5f5]">
                  {t('education.escom.institution')}
                </h4>
                <p className="text-sm font-mono opacity-85 mt-1 text-[#6e5f4d] dark:text-[#c5b291]">
                  {t('education.escom.degree')}
                </p>
                <p className="text-xs font-mono opacity-60 mt-1">
                  {t('education.escom.period')}
                </p>
              </div>
            </div>

            {/* CECyT 2 */}
            <div className="p-8 rounded-2xl border border-[#a39171]/40 bg-[#ffffff] dark:bg-[#1a1a1a] shadow-sm flex flex-col items-center justify-center text-center space-y-4 hover:border-[#a39171] transition-all">
              <div className="w-16 h-16 rounded-full bg-[#a39171]/15 text-[#8a7b5d] dark:text-[#c5b291] flex items-center justify-center font-bold text-xl border border-[#a39171]/30">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xl text-[#111111] dark:text-[#f5f5f5]">
                  {t('education.cecyt.institution')}
                </h4>
                <p className="text-sm font-mono opacity-85 mt-1 text-[#6e5f4d] dark:text-[#c5b291]">
                  {t('education.cecyt.degree')}
                </p>
                <p className="text-xs font-mono opacity-60 mt-1">
                  {t('education.cecyt.period')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Certificaciones Profesionales */}
        <div>
          <h3 className="font-serif font-bold text-xl text-[#8a7b5d] dark:text-[#c5b291] mb-6 uppercase tracking-wider border-b border-[#a39171]/30 pb-2">
            {t('education.certs_title')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certs.map((cert) => {
              const IconComp = cert.icon;
              return (
                <div
                  key={cert.id}
                  className="p-6 rounded-2xl border border-[#a39171]/40 bg-[#ffffff] dark:bg-[#1a1a1a] shadow-sm flex items-start gap-4 hover:border-[#a39171] transition-all"
                >
                  <div className="p-3 rounded-xl bg-[#a39171]/15 text-[#8a7b5d] dark:text-[#c5b291] shrink-0 border border-[#a39171]/30">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-[#a39171]/15 text-[#8a7b5d] dark:text-[#c5b291]">
                        {cert.badge}
                      </span>
                      <span className="text-xs font-mono opacity-60">
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="font-serif font-bold text-base text-[#111111] dark:text-[#f5f5f5]">
                      {cert.title}
                    </h4>

                    <p className="text-xs font-mono opacity-70 text-[#6e5f4d] dark:text-[#c5b291]">
                      {cert.institution}
                    </p>

                    {cert.meta && (
                      <p className="text-[11px] font-mono opacity-60 pt-0.5">
                        {cert.meta}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
