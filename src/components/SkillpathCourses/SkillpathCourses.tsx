import React, {
    useEffect,
    useMemo,
    useState
} from 'react';

import { motion } from 'framer-motion';

import type {
    Course,
    CountryCode,
    SkillpathCoursesProps,
    SortOption
} from '../../types';

import {
    fetchCourses,
    fetchCountryCode
} from '../../services/courseApi';

import { SectionHeader } from './SectionHeader';
import { CourseFilters } from './CourseFilters';
import { CourseCard } from './CourseCard';
import { CourseModal } from './CourseModal';
import { LoadingSkeleton } from './LoadingSkeleton';
import { ErrorState } from './ErrorState';
import { EmptyState } from './EmptyState';

export const SkillpathCourses: React.FC<
    SkillpathCoursesProps
> = ({
    sectionTitle = 'Curated Learning Paths',
    badgeColor = '#121212',
    showSearchAndFilter = true,
    showRefundableBadge = true
}) => {
        const [courses, setCourses] =
            useState<Course[]>([]);

        const [countryCode, setCountryCode] =
            useState<CountryCode>(null);

        const [isLoading, setIsLoading] =
            useState(true);

        const [error, setError] =
            useState<string | null>(null);

        const [isCountryFallback, setIsCountryFallback] =
            useState(false);

        const [attemptCount, setAttemptCount] =
            useState(1);

        const [searchTerm, setSearchTerm] =
            useState('');

        const [selectedCategory, setSelectedCategory] =
            useState('All');

        const [sortBy, setSortBy] =
            useState<SortOption>('default');

        const [sortOpen, setSortOpen] =
            useState(false);

        const [activeCourseModal, setActiveCourseModal] =
            useState<Course | null>(null);

        const fetchAllData = async () => {
            setIsLoading(true);
            setError(null);
            setIsCountryFallback(false);

            let fetchedCourses: Course[] = [];
            let fetchedCountry: CountryCode = null;

            let courseFetchError = false;
            let countryFetchError = false;

            try {
                fetchedCourses = await fetchCourses();
            } catch (err: unknown) {
                const message =
                    err instanceof Error
                        ? err.message
                        : 'Unknown course fetch error';

                console.warn(
                    'Course fetch failed:',
                    message
                );

                courseFetchError = true;
            }

            try {
                fetchedCountry = await fetchCountryCode();
            } catch (err: unknown) {
                const message =
                    err instanceof Error
                        ? err.message
                        : 'Unknown country fetch error';

                console.warn(
                    'Country fetch failed:',
                    message
                );

                countryFetchError = true;
            }

            if (courseFetchError) {
                setError(
                    'Failed to load course catalog from API server. (Flaky API 404/500 simulated)'
                );

                setIsLoading(false);

                return;
            }

            if (countryFetchError || !fetchedCountry) {
                setCountryCode('US');
                setIsCountryFallback(true);
            } else {
                setCountryCode(fetchedCountry);
            }

            setCourses(fetchedCourses);
            setIsLoading(false);
        };

        useEffect(() => {
            fetchAllData();
        }, [attemptCount]);

        const categories = useMemo(() => {
            const categorySet = new Set<string>();

            courses.forEach((course) => {
                if (course.mainCategory) {
                    categorySet.add(course.mainCategory);
                }
            });

            return [
                'All',
                ...Array.from(categorySet)
            ];
        }, [courses]);

        const filteredCourses = useMemo(() => {
            let list = courses.filter((course) => {
                const search =
                    searchTerm.toLowerCase();

                const matchesSearch =
                    course.courseName
                        .toLowerCase()
                        .includes(search) ||
                    course.description
                        .toLowerCase()
                        .includes(search) ||
                    course.mainCategory
                        .toLowerCase()
                        .includes(search);

                const matchesCategory =
                    selectedCategory === 'All' ||
                    course.mainCategory === selectedCategory;

                return (
                    matchesSearch &&
                    matchesCategory
                );
            });

            if (sortBy === 'price-asc') {
                list = [...list].sort((a, b) => {
                    const valueA =
                        countryCode === 'IN'
                            ? a.pricePaise
                            : a.priceUsdCents;

                    const valueB =
                        countryCode === 'IN'
                            ? b.pricePaise
                            : b.priceUsdCents;

                    return valueA - valueB;
                });
            }

            if (sortBy === 'price-desc') {
                list = [...list].sort((a, b) => {
                    const valueA =
                        countryCode === 'IN'
                            ? a.pricePaise
                            : a.priceUsdCents;

                    const valueB =
                        countryCode === 'IN'
                            ? b.pricePaise
                            : b.priceUsdCents;

                    return valueB - valueA;
                });
            }

            return list;
        }, [
            courses,
            searchTerm,
            selectedCategory,
            sortBy,
            countryCode
        ]);

        const handleRetry = () => {
            setAttemptCount(
                (previous) => previous + 1
            );
        };

        const clearFilters = () => {
            setSearchTerm('');
            setSelectedCategory('All');
        };

        const containerVariants = {
            hidden: {
                opacity: 0
            },

            visible: {
                opacity: 1,

                transition: {
                    staggerChildren: 0.08
                }
            }
        };

        return (
            <section className="sp-courses-section">
                <div className="sp-container">

                    <SectionHeader
                        sectionTitle={sectionTitle}
                        badgeColor={badgeColor}
                        isLoading={isLoading}
                        error={error}
                        countryCode={countryCode}
                        isCountryFallback={isCountryFallback}
                    />

                    {showSearchAndFilter &&
                        !isLoading &&
                        !error &&
                        courses.length > 0 && (
                            <CourseFilters
                                searchTerm={searchTerm}
                                selectedCategory={selectedCategory}
                                categories={categories}
                                sortBy={sortBy}
                                sortOpen={sortOpen}
                                onSearchChange={setSearchTerm}
                                onCategoryChange={
                                    setSelectedCategory
                                }
                                onSortChange={(sort) => {
                                    setSortBy(sort);
                                    setSortOpen(false);
                                }}
                                onToggleSort={() =>
                                    setSortOpen(
                                        (previous) => !previous
                                    )
                                }
                            />
                        )}

                    {isLoading && (
                        <LoadingSkeleton />
                    )}

                    {!isLoading && error && (
                        <ErrorState
                            error={error}
                            onRetry={handleRetry}
                        />
                    )}

                    {!isLoading &&
                        !error &&
                        filteredCourses.length === 0 && (
                            <EmptyState
                                searchTerm={searchTerm}
                                selectedCategory={
                                    selectedCategory
                                }
                                onClearFilters={
                                    clearFilters
                                }
                            />
                        )}

                    {!isLoading &&
                        !error &&
                        filteredCourses.length > 0 && (
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="sp-grid"
                            >
                                {filteredCourses.map(
                                    (course) => (
                                        <CourseCard
                                            key={
                                                course.mangoId ||
                                                course.courseCode
                                            }
                                            course={course}
                                            countryCode={
                                                countryCode
                                            }
                                            showRefundableBadge={
                                                showRefundableBadge
                                            }
                                            onViewDetails={
                                                setActiveCourseModal
                                            }
                                        />
                                    )
                                )}
                            </motion.div>
                        )}

                    {!isLoading &&
                        !error &&
                        courses.length > 0 && (
                            <div className="sp-catalog-footer">
                                <span>
                                    Showing{' '}
                                    {filteredCourses.length} of{' '}
                                    {courses.length} courses
                                </span>

                                <span>•</span>

                                <span>
                                    Live sync from Syncsphere API
                                </span>
                            </div>
                        )}
                </div>

                <CourseModal
                    course={activeCourseModal}
                    countryCode={countryCode}
                    onClose={() =>
                        setActiveCourseModal(null)
                    }
                />
            </section>
        );
    };

declare const require: any;

if (
    typeof window !== 'undefined'
) {
    try {
        if (
            typeof require !== 'undefined'
        ) {
            const {
                addPropertyControls,
                ControlType
            } = require('framer');

            if (
                addPropertyControls &&
                ControlType
            ) {
                addPropertyControls(
                    SkillpathCourses,
                    {
                        sectionTitle: {
                            type: ControlType.String,
                            title: 'Section Title',
                            defaultValue:
                                'Curated Learning Paths'
                        },

                        badgeColor: {
                            type: ControlType.Color,
                            title: 'Accent Color',
                            defaultValue: '#121212'
                        },

                        showSearchAndFilter: {
                            type: ControlType.Boolean,
                            title: 'Search & Filter',
                            defaultValue: true
                        },

                        showRefundableBadge: {
                            type: ControlType.Boolean,
                            title: 'Refundable Badge',
                            defaultValue: true
                        }
                    }
                );
            }
        }
    } catch (error) {
        // Standard React dev environment fallback
    }
}

export default SkillpathCourses;