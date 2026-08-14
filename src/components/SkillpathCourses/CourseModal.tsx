import { useState } from 'react';
import {
  motion,
  AnimatePresence
} from 'framer-motion';

import {
  X,
  Award,
  Clock,
  Users,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

import type {
  Course,
  CountryCode
} from '../../types';

import { formatCoursePrice } from '../../utils/courseUtils';

interface CourseModalProps {
  course: Course | null;
  countryCode: CountryCode;
  onClose: () => void;
}

export const CourseModal = ({
  course,
  countryCode,
  onClose
}: CourseModalProps) => {
  const [enrollSuccess, setEnrollSuccess] =
    useState(false);

  if (!course) {
    return null;
  }

  const handleClose = () => {
    setEnrollSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {course && (
        <div
          className="sp-modal-backdrop"
          onClick={handleClose}
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.94,
              y: 15
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.94,
              y: 15
            }}
            transition={{
              type: 'spring',
              stiffness: 320,
              damping: 28
            }}
            className="sp-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="sp-modal-close"
              onClick={handleClose}
            >
              <X className="w-5 h-5" />
            </button>

            {!enrollSuccess ? (
              <>
                <div className="sp-modal-badge">
                  <Award className="w-4 h-4 mr-1.5 inline" />
                  {course.mainCategory} • {course.courseType}
                </div>

                <h3 className="sp-modal-title">
                  {course.courseName}
                </h3>

                <p className="sp-modal-desc">
                  {course.description}
                </p>

                <div className="sp-modal-meta-grid">
                  <div className="sp-modal-meta-card">
                    <Clock className="w-4 h-4 text-stone-700 mb-1 inline" />

                    <span className="sp-meta-label">
                      Access Duration
                    </span>

                    <span className="sp-meta-val">
                      Lifetime Access
                    </span>
                  </div>

                  <div className="sp-modal-meta-card">
                    <Users className="w-4 h-4 text-stone-700 mb-1 inline" />

                    <span className="sp-meta-label">
                      Format
                    </span>

                    <span className="sp-meta-val">
                      {course.shortCourse} Masterclass
                    </span>
                  </div>

                  <div className="sp-modal-meta-card">
                    <ShieldCheck className="w-4 h-4 text-stone-700 mb-1 inline" />

                    <span className="sp-meta-label">
                      Refund Policy
                    </span>

                    <span className="sp-meta-val">
                      {course.refundable
                        ? '14-Day 100% Guarantee'
                        : 'Standard'}
                    </span>
                  </div>
                </div>

                <div className="sp-modal-footer">
                  <div>
                    <span className="sp-price-label">
                      Total Price ({countryCode})
                    </span>

                    <div
                      className="sp-price-value"
                      style={{ fontSize: '1.75rem' }}
                    >
                      {formatCoursePrice(
                        course,
                        countryCode
                      )}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setEnrollSuccess(true)}
                    className="sp-modal-submit-btn"
                  >
                    Confirm Enrollment
                  </motion.button>
                </div>
              </>
            ) : (
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                className="sp-enroll-success"
              >
                <div className="sp-success-icon">
                  <CheckCircle2 className="w-12 h-12 text-stone-800" />
                </div>

                <h3>
                  Enrollment Confirmed!
                </h3>

                <p>
                  You have successfully registered for{' '}
                  <strong>{course.courseName}</strong>.
                </p>

                <button
                  onClick={handleClose}
                  className="sp-secondary-button"
                  style={{ marginTop: '1.5rem' }}
                >
                  Back to Catalog
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};