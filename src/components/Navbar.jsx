import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';

// Icono Mandala Estrellada de 5 Capas Geométricas (Basado exactamente en el código SVG del usuario)
function MandalaStarIcon({ className = "w-5 h-5" }) {
  // 1. Núcleo (Estrella de 8 puntas)
  const starPaths = Array.from({ length: 8 }).map((_, i) => (
    <path
      key={`star-${i}`}
      d="M 0 -5 L 4 -15 L 0 -35 L -4 -15 Z"
      transform={`rotate(${(360 / 8) * i})`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ));

  // 2. Órbita interior y red geométrica (24 rombos)
  const webPaths = Array.from({ length: 24 }).map((_, i) => (
    <path
      key={`web-${i}`}
      d="M 0 -35 Q 15 -50 0 -65"
      transform={`rotate(${(360 / 24) * i})`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ));

  // 3. Pétalos afilados estilo loto (16)
  const lotusPaths = Array.from({ length: 16 }).map((_, i) => (
    <path
      key={`lotus-${i}`}
      d="M 0 -65 C 20 -80, 25 -105, 0 -130 C -25 -105, -20 -80, 0 -65"
      transform={`rotate(${(360 / 16) * i})`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ));

  // 4. Arcos decorativos superpuestos (16)
  const arcPaths = Array.from({ length: 16 }).map((_, i) => (
    <path
      key={`arc-${i}`}
      d="M -25 -100 A 45 45 0 0 1 25 -100"
      transform={`rotate(${(360 / 16) * i})`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ));

  // 5. Destellos exteriores (32)
  const outerPaths = Array.from({ length: 32 }).map((_, i) => (
    i % 2 === 0 ? (
      <circle
        key={`outer-${i}`}
        cx="0"
        cy="-140"
        r="3"
        transform={`rotate(${(360 / 32) * i})`}
        fill="currentColor"
      />
    ) : (
      <path
        key={`outer-${i}`}
        d="M 0 -136 L 2 -140 L 0 -144 L -2 -140 Z"
        transform={`rotate(${(360 / 32) * i})`}
        fill="currentColor"
      />
    )
  ));

  return (
    <svg
      viewBox="-150 -150 300 300"
      preserveAspectRatio="xMidYMid meet"
      className={className}
    >
      <g opacity="0.95">
        {starPaths}
        {webPaths}
        {lotusPaths}
        {arcPaths}
        {outerPaths}
      </g>
    </svg>
  );
}

export default function Navbar({ darkMode, setDarkMode }) {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(nextLang);
  };

  const navLinks = [
    { href: '#sobre-mi', label: t('nav.about') },
    { href: '#proyectos', label: t('nav.projects') },
    { href: '#habilidades', label: t('nav.skills') },
    { href: '#educacion', label: t('nav.education') },
    { href: '#hobbies', label: t('nav.hobbies') },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#ffffff]/90 dark:bg-[#181818]/90 backdrop-blur-md border-b border-[#a39171]/20 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Brand */}
        <a href="#sobre-mi" className="font-serif font-bold text-xl tracking-wider text-[#a39171] uppercase hover:opacity-80 transition-opacity">
          {t('nav.brand')}
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-serif">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#a39171] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Controls (Botones del mismo tamaño con la Mandala Estrellada exacta) */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Botón de Cambio de Idioma */}
          <button
            onClick={toggleLanguage}
            className="h-9 px-3.5 flex items-center justify-center gap-2 rounded border border-[#6e5f4d] dark:border-[#c5b291] font-mono text-xs font-bold hover:bg-[#6e5f4d] hover:text-white dark:hover:bg-[#c5b291] dark:hover:text-[#121212] transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span>{i18n.language === 'es' ? '🇺🇸 English' : '🇲🇽 Español'}</span>
          </button>

          {/* Botón de Cambio de Tema con Mandala Estrellada SVG */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="h-9 w-9 flex items-center justify-center rounded border border-[#6e5f4d] dark:border-[#c5b291] font-mono text-xs font-bold hover:bg-[#6e5f4d] hover:text-white dark:hover:bg-[#c5b291] dark:hover:text-[#121212] transition-colors group"
            title={darkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            aria-label="Toggle theme"
          >
            <MandalaStarIcon className="w-5 h-5 text-[#a39171] dark:text-[#c5b291] group-hover:text-current transition-transform duration-500 hover:rotate-45" />
          </button>

        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="h-8 px-2 text-xs font-mono font-bold border border-current rounded flex items-center justify-center"
          >
            {i18n.language === 'es' ? '🇺🇸 EN' : '🇲🇽 ES'}
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="h-8 w-8 border border-current rounded flex items-center justify-center"
            aria-label="Toggle theme"
          >
            <MandalaStarIcon className="w-4 h-4" />
          </button>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-1.5">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-6 pt-3 pb-6 space-y-3 bg-[#ffffff] dark:bg-[#181818] border-t border-[#a39171]/20">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-serif text-base py-1 hover:text-[#a39171]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
