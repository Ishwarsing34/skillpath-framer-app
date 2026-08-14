import { motion } from 'framer-motion';
import {
  AlertTriangle,
  RefreshCw
} from 'lucide-react';

interface ErrorStateProps {
  error: string;
  onRetry: () => void;
}

export const ErrorState = ({
  error,
  onRetry
}: ErrorStateProps) => {
  return (
    <motion.div
      initial={{
        scale: 0.9,
        opacity: 0
      }}
      animate={{
        scale: 1,
        opacity: 1
      }}
      className="sp-state-card"
    >
      <div className="sp-icon-wrapper">
        <AlertTriangle className="w-8 h-8 text-stone-800" />
      </div>

      <h3 className="sp-state-title">
        Unable to Load Courses
      </h3>

      <p className="sp-state-desc">
        {error}
      </p>

      <p className="sp-state-subtext">
        Backend API endpoint simulates 33% failure rate.
        Click below to retry.
      </p>

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onRetry}
        className="sp-retry-button"
      >
        <RefreshCw className="w-4 h-4 mr-2 inline" />
        Retry Fetching Courses
      </motion.button>
    </motion.div>
  );
};