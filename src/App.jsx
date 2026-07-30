import React, { useState, useEffect } from 'react';
import './i18n/i18n';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import HobbiesSection from './components/HobbiesSection';
import FooterSection from './components/FooterSection';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className={`relative min-h-screen transition-colors duration-500 font-serif selection:bg-[#a39171] selection:text-white
      ${darkMode ? 'bg-[#141414] text-[#f5f5f5] dark' : 'bg-white text-[#111111]'}`}>
      
      {/* MARCO BLANCO FIJO (60px) */}
      <div id="marco-blanco" />

      {/* STICKY GLASSMORPHIC NAVBAR */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* MAIN CONTENT (Projects -> Skills -> Education -> Hobbies) */}
      <main className="relative z-10">
        <HeroSection darkMode={darkMode} />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <HobbiesSection />
      </main>

      {/* FOOTER */}
      <FooterSection />
    </div>
  );
}
