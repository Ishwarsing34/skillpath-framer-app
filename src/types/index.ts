export interface Course {
  courseName: string;
  courseCode: string;
  description: string;
  mainCategory: string;
  shortCourse: string;
  courseType: string;
  pricePaise: number;
  priceUsdCents: number;
  mangoId: string;
  refundable: boolean;
}

export interface CountryResponse {
  country_code: 'IN' | 'US';
}

export interface SkillpathCoursesProps {
  sectionTitle?: string;
  badgeColor?: string;
  showSearchAndFilter?: boolean;
  showRefundableBadge?: boolean;
}


export type Props = {
  activeNav: string;
  setActiveNav: React.Dispatch<React.SetStateAction<string>>;
  scrolled: boolean;
  toggleTheme: () => void;
   theme: 'light' | 'dark';

};

export type CountryCode = 'IN' | 'US' | null;

export type SortOption =
  | 'default'
  | 'price-asc'
  | 'price-desc';



