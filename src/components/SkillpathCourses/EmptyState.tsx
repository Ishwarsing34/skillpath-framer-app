import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

interface EmptyStateProps {
  searchTerm: string;
  selectedCategory: string;
  onClearFilters: () => void;
}

export const EmptyState = ({
  searchTerm,
  selectedCategory,
  onClearFilters
}: EmptyStateProps) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="sp-state-card"
    >
      <div className="sp-icon-wrapper">
        <BookOpen className="w-8 h-8 text-stone-800" />
      </div>

      <h3 className="sp-state-title">
        No matching courses found
      </h3>

      <p className="sp-state-desc">
        No results found for "{searchTerm}"
        {selectedCategory !== 'All'
          ? ` in ${selectedCategory}`
          : ''}
        .
      </p>

      <button
        onClick={onClearFilters}
        className="sp-secondary-button"
      >
        Clear All Filters
      </button>
    </motion.div>
  );
};