'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/lib/api/client';
import { ROUTES } from '@/config/constants';
import { cn } from '@/lib/utils';
import { CourseCard } from '@/features/courses/components/course-card';
import { CardSkeleton } from '@/components/ui/skeleton';

interface CourseItem {
  _id: string;
  title: string;
  kelas?: string;
  [key: string]: unknown;
}

interface CoursesResponse {
  courses: CourseItem[];
}

export function CoursesSection() {
  const [activeTab, setActiveTab] = useState(0);

  const { data, isLoading } = useQuery({
    queryKey: ['homeCourses'],
    queryFn: () => apiGet<CoursesResponse>('/all/course'),
    staleTime: 5 * 60 * 1000,
  });

  const courses = data?.courses || [];
  const classList = [...new Set(courses.map((item) => item.kelas))].filter(Boolean);

  const filteredCourses = courses.filter(
    (item) => item.kelas === classList[activeTab]
  );

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-text-primary md:text-3xl">
          Tersedia Materi Untuk Setiap Jenjang Kelas
        </h2>

        {isLoading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="mt-8 flex gap-1 overflow-x-auto border-b border-border">
              {classList.map((kelas, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={cn(
                    'whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors border-b-2',
                    activeTab === index
                      ? 'border-primary-main text-primary-main'
                      : 'border-transparent text-text-secondary hover:text-text-primary'
                  )}
                >
                  Kelas {kelas}
                </button>
              ))}
            </div>

            {/* Course Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredCourses.slice(0, 4).map((course) => (
                <Link key={course._id} href={ROUTES.COURSE_DETAILS(course._id)}>
                  <CourseCard course={course} />
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
