import { motion } from 'framer-motion';
import { scrollToCourses } from '../../utils/scroll';
import {
  ArrowRight,
  Award
} from 'lucide-react';

interface HeroSectionProps {
  setActiveNav: React.Dispatch<React.SetStateAction<string>>;
}

export const HeroSection = ({
  setActiveNav
}: HeroSectionProps) => {
  return (
    <section className="sp-hero-editorial">
      <div className="sp-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="sp-hero-centered"
        >
          <div className="sp-hero-tag-pill">
            <Award className="w-3.5 h-3.5 mr-1 inline" />
            Interactive Learning Studio
          </div>

          <h1 className="sp-editorial-headline">
            Skill-led <em>Growth Studio</em> for Modern Creators
          </h1>

          <p className="sp-editorial-subtitle">
            We craft practical, project-driven learning paths designed by
            industry leaders with live dynamic pricing tailored to your region.
          </p>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => scrollToCourses({ setActiveNav })}
            className="sp-editorial-cta-btn"
          >
            EXPLORE CATALOG
            <ArrowRight className="w-4 h-4 inline ml-1" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};