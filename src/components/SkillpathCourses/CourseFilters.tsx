import { motion } from 'framer-motion';
import {
  Search,
  ArrowUpDown
} from 'lucide-react';

import type { SortOption } from '../../types';

interface CourseFiltersProps {
  searchTerm: string;
  selectedCategory: string;
  categories: string[];
  sortBy: SortOption;
  sortOpen: boolean;

  onSearchChange: (value: string) => void;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: SortOption) => void;
  onToggleSort: () => void;
}

const SORT_LABELS: Record<SortOption, string> = {
  default: 'Sort: Default',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low'
};

export const CourseFilters = ({
  searchTerm,
  selectedCategory,
  categories,
  sortBy,
  sortOpen,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onToggleSort
}: CourseFiltersProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="sp-filter-bar"
    >
      <div className="sp-search-wrapper">
        <Search className="sp-search-icon" />

        <input
          type="text"
          placeholder="Search by topic, keyword, or skill..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="sp-search-input"
        />

        {searchTerm && (
          <button
            onClick={() => onSearchChange('')}
            className="sp-search-clear"
          >
            ✕
          </button>
        )}
      </div>

      <div className="sp-controls-group">
        <div className="sp-category-pills">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`sp-cat-btn ${
                selectedCategory === category ? 'active' : ''
              }`}
              style={{ position: 'relative' }}
            >
              {selectedCategory === category && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="sp-active-pill-bg"
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 35
                  }}
                />
              )}

              <span
                style={{
                  position: 'relative',
                  zIndex: 2
                }}
              >
                {category}
              </span>
            </button>
          ))}
        </div>

        <div
          className="sp-custom-select"
          style={{ position: 'relative' }}
        >
          <button
            className="sp-select-btn"
            onClick={onToggleSort}
            aria-haspopup="listbox"
            aria-expanded={sortOpen}
          >
            <ArrowUpDown className="w-4 h-4 mr-2 inline" />

            {SORT_LABELS[sortBy]}

            <svg
              className="sp-select-chevron"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {sortOpen && (
            <ul
              className="sp-select-menu"
              role="listbox"
            >
              {(
                [
                  'default',
                  'price-asc',
                  'price-desc'
                ] as SortOption[]
              ).map((option) => (
                <li
                  key={option}
                  role="option"
                  aria-selected={sortBy === option}
                  className={`sp-select-option ${
                    sortBy === option ? 'active' : ''
                  }`}
                  onClick={() => onSortChange(option)}
                >
                  {SORT_LABELS[option]}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
};