import { motion } from 'framer-motion';
import {
  Sparkles,
  Globe
} from 'lucide-react';

import type { CountryCode } from '../../types';

interface SectionHeaderProps {
  sectionTitle: string;
  badgeColor: string;
  isLoading: boolean;
  error: string | null;
  countryCode: CountryCode;
  isCountryFallback: boolean;
}

export const SectionHeader = ({
  sectionTitle,
  badgeColor,
  isLoading,
  error,
  countryCode,
  isCountryFallback
}: SectionHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sp-section-header"
    >
      <div>
        <div
          className="sp-badge-pill"
          style={{ borderColor: `${badgeColor}30` }}
        >
          <Sparkles className="w-3.5 h-3.5 inline text-amber-500 mr-1" />
          <span>Live Interactive Catalog</span>
        </div>

        <h2 className="sp-title">
          {sectionTitle}
        </h2>
      </div>

      {!isLoading && !error && countryCode && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="sp-region-pill"
        >
          <Globe className="w-4 h-4 text-stone-600 inline" />

          <span>
            Region:{' '}
            <strong>
              {countryCode === 'IN'
                ? '🇮🇳 India (INR)'
                : '🇺🇸 USA (USD)'}
            </strong>
          </span>

          {isCountryFallback && (
            <span
              className="sp-fallback-tag"
              title="Country API call returned error; defaulted safely to USD"
            >
              Fallback USD
            </span>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};