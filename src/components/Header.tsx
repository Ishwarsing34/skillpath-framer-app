  import {motion} from 'framer-motion'
import { scrollToCourses } from "../utils/scroll";
import {
     BookOpen, 
  Sun, 
  Moon, 
} from 'lucide-react'

type Props = {
  activeNav: string;
  setActiveNav: React.Dispatch<React.SetStateAction<string>>;
  scrolled: boolean;
  toggleTheme: () => void;
   theme: 'light' | 'dark';

};


export const Header = ({setActiveNav , activeNav, scrolled, toggleTheme, theme} : Props) =>{


     return (<>
     
       <motion.header 
        animate={{ 
          boxShadow: scrolled ? "0 10px 30px rgba(0, 0, 0, 0.08)" : "none",
          backgroundColor: scrolled ? "var(--sp-header-bg)" : "transparent"
        }}
        transition={{ duration: 0.3 }}
        className="sp-header"
      >
        <div className="sp-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <motion.a 
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.03 }}
            className="sp-logo-brand"
          >
            <div className="sp-logo-icon-wrapper">
              <BookOpen className="w-4 h-4 inline" />
            </div>
            <span>Skillpath</span>
          </motion.a>

          {/* Nav Links */}
          <motion.nav 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="sp-nav-links"
          >
            {[
              { id: 'courses', label: 'Courses', action:() => scrollToCourses({setActiveNav}) },
              { id: 'pricing', label: 'Pricing', action:() => scrollToCourses({setActiveNav}) },
              { id: 'docs', label: 'Framer Docs', href: 'https://framer.com/developers' }
            ].map((link) => (
              <motion.a
                key={link.id}
                href={link.href || `#${link.id}`}
                onClick={(e) => {
                  if (link.action) {
                    e.preventDefault();
                    link.action();
                  }
                }}
                whileHover={{ y: -2 }}
                className={`sp-nav-item ${activeNav === link.id ? 'active' : ''}`}
                style={{ position: 'relative' }}
              >
                {link.label}
                {activeNav === link.id && (
                  <motion.div 
                    layoutId="activeNavUnderline"
                    className="sp-nav-underline"
                    transition={{ type: "spring" as const, stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.a>
            ))}
          </motion.nav>

          {/* Dark / Light Toggle */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              className="sp-theme-toggle-btn"
              aria-label="Toggle Dark/Light Mode"
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 mr-1.5 inline" />
                ) : (
                  <Sun className="w-4 h-4 mr-1.5 text-amber-400 inline" />
                )}
              </motion.div>
              <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.header>
     </>)
}