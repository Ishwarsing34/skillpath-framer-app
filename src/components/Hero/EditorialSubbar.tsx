import { motion } from 'framer-motion';
import {
  Zap,
  Flame
} from 'lucide-react';

export const EditorialSubbar = () => {
  return (
    <section className="sp-editorial-subbar">
      <div className="sp-container">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="sp-editorial-subbar-text"
        >
          <span>✦ Performance,</span>

          <span
            style={{
              color: '#f97316',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            <Zap className="w-5 h-5 mx-1 inline fill-orange-500 text-orange-500" />
            Creative
          </span>

          <span>
            <em>and</em>
          </span>

          <span
            style={{
              color: '#ef4444',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            <Flame className="w-5 h-5 mx-1 inline fill-rose-500 text-rose-500" />
            Community
          </span>
        </motion.div>
      </div>
    </section>
  );
};