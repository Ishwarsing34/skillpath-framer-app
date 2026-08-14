import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/Hero/HeroSection';
import { EditorialSubbar } from './components/Hero/EditorialSubbar';
import SkillpathCourses from './components/SkillpathCourses/SkillpathCourses';
import { Footer } from './components/Footer';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeNav, setActiveNav] = useState<string>('courses');
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('skillpath-editorial-theme') as 'light' | 'dark' | null;

    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';

    setTheme(nextTheme);
    localStorage.setItem('skillpath-editorial-theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  return (
    <div className="sp-app">

      <Header
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        scrolled={scrolled}
        toggleTheme={toggleTheme}
        theme={theme}
      />

      <HeroSection
        setActiveNav={setActiveNav}
      />

      <EditorialSubbar />

      <main>
        <SkillpathCourses
          sectionTitle="Curated Learning Paths"
          badgeColor="#121212"
          showSearchAndFilter={true}
          showRefundableBadge={true}
        />
      </main>

      <Footer setActiveNav={setActiveNav} />

    </div>
  );
}

export default App;