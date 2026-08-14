import axios from 'axios';
import type { Course, CountryResponse } from '../types';

const BASE_URL = 'https://syncsphere-hiv6.onrender.com/assignment';

export const fetchCourses = async (): Promise<Course[]> => {
  const response = await axios.get<Course[] | { value: Course[] }>(
    `${BASE_URL}/course-data`
  );

  const data = response.data;

  if (Array.isArray(data)) {
    return data;
  }

  if (data && Array.isArray(data.value)) {
    return data.value;
  }

  throw new Error('Unexpected course data structure');
};

export const fetchCountryCode = async (): Promise<'IN' | 'US'> => {
  const response = await axios.get<CountryResponse>(
    `${BASE_URL}/country-code`
  );

  const data = response.data;

  if (
    data &&
    (data.country_code === 'IN' ||
      data.country_code === 'US')
  ) {
    return data.country_code;
  }

  throw new Error('Invalid country code received');
};