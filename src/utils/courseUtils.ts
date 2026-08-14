import type { Course, CountryCode } from '../types';

export const formatCoursePrice = (
  course: Course,
  countryCode: CountryCode
): string => {
  if (countryCode === 'IN') {
    const rupees = course.pricePaise / 100;

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(rupees);
  }

  const dollars = course.priceUsdCents / 100;

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(dollars);
};