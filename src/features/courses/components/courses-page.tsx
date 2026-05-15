'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCourses, useCourseCategories } from '@/hooks/use-courses';
import { CourseCard } from './course-card';
import { CardSkeleton } from '@/components/ui/skeleton';
import { ROUTES } from '@/config/constants';
import { cn } from '@/lib/utils';

export function CoursesPage() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useCourses({ page, search, category });
  const { data: categoriesData } = useCourseCategories();

  const courses = data?.courses || [];
  const totalResult = data?.result || 0;
  const categories = categoriesData?.categories || [];

  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-text-primary md:text-3xl">
          Semua Materi
        </h1>

        {/* Filters */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari materi..."
            className="h-10 w-full rounded-lg border border-border bg-white px-4 text-sm placeholder:text-text-disabled focus:border-primary-main focus:outline-none focus:ring-1 focus:ring-primary-main sm:max-w-xs"
          />
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCategory('')}
              className={cn(
                'rounded-full px-4 py-1.5 text-sm font-semibold transition-colors',
                !category
                  ? 'bg-primary-main text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              )}
            >
              Semua
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => setCategory(`category=${cat._id}`)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-sm font-semibold transition-colors',
                  category.includes(cat._id)
                    ? 'bg-primary-main text-white'
                    : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="text-lg text-text-secondary">Tidak ada materi ditemukan</p>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {courses.map((course) => (
                <Link key={course._id} href={ROUTES.COURSE_DETAILS(course._id)}>
                  <CourseCard course={course as never} />
                </Link>
              ))}
            </div>

            {/* Load More */}
            {courses.length < totalResult && (
              <div className="mt-8 text-center">
                <button
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-full border border-primary-main px-6 py-2 text-sm font-semibold text-primary-main hover:bg-primary-main hover:text-white transition-colors"
                >
                  Muat Lebih Banyak
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
