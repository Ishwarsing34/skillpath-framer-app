import { motion } from 'framer-motion';
import {
  Tag,
  ShieldCheck
} from 'lucide-react';

import type {
  Course,
  CountryCode
} from '../../types';

import { formatCoursePrice } from '../../utils/courseUtils';

interface CourseCardProps {
  course: Course;
  countryCode: CountryCode;
  showRefundableBadge: boolean;
  onViewDetails: (course: Course) => void;
}

export const CourseCard = ({
  course,
  countryCode,
  showRefundableBadge,
  onViewDetails
}: CourseCardProps) => {
  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          y: 25,
          scale: 0.97
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            type: 'spring',
            stiffness: 280,
            damping: 22
          }
        }
      }}
      whileHover={{
        y: -6,
        transition: {
          duration: 0.2
        }
      }}
      className="sp-card"
    >
      <div className="sp-card-tags">
        <span className="sp-tag category">
          <Tag className="w-3 h-3 mr-1 inline" />
          {course.mainCategory}
        </span>

        <span className="sp-tag type">
          {course.courseType}
        </span>

        {showRefundableBadge && course.refundable && (
          <span
            className="sp-tag refundable"
            title="Full refund available within 14 days"
          >
            <ShieldCheck className="w-3.5 h-3.5 mr-1 inline" />
            100% Refundable
          </span>
        )}
      </div>

      <h3 className="sp-card-title">
        {course.courseName}
      </h3>

      <p className="sp-card-description">
        {course.description}
      </p>

      <div className="sp-card-meta">
        <span className="sp-meta-item">
          Code: <code>{course.courseCode}</code>
        </span>

        <span className="sp-meta-item">
          {course.shortCourse} Edition
        </span>
      </div>

      <div className="sp-card-footer">
        <div className="sp-price-box">
          <span className="sp-price-label">
            Tuition Fee
          </span>

          <span className="sp-price-value">
            {formatCoursePrice(course, countryCode)}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onViewDetails(course)}
          className="sp-enroll-btn"
        >
          View Details
        </motion.button>
      </div>
    </motion.div>
  );
};