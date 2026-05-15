'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Users, Clock, BookOpen } from 'lucide-react';
import { useCourse } from '@/hooks/use-courses';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ROUTES } from '@/config/constants';

interface CourseDetailsPageProps {
  courseId: string;
}

export function CourseDetailsPage({ courseId }: CourseDetailsPageProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { data, isLoading } = useCourse(courseId);

  const course = data?.course;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="mb-4 h-8 w-1/3" />
        <Skeleton className="mb-6 h-64 w-full rounded-xl" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-3/4" />
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-lg text-text-secondary">Materi tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-primary-main transition-colors"
      >
        <ArrowLeft size={16} />
        Kembali
      </button>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Banner */}
          {course.image && (
            <div className="relative mb-6 h-64 w-full overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>
          )}

          <h1 className="text-2xl font-bold text-text-primary md:text-3xl">
            {course.title}
          </h1>

          <p className="mt-4 text-text-secondary leading-relaxed">
            {course.description}
          </p>

          {/* Lessons Preview */}
          {course.lessons && course.lessons.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-4 text-xl font-bold text-text-primary">
                Daftar Pelajaran
              </h2>
              <div className="space-y-2">
                {course.lessons.map((lesson, index) => (
                  <div
                    key={lesson._id}
                    className="flex items-center gap-3 rounded-lg border border-border p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-main/10 text-sm font-bold text-primary-main">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-text-primary">
                      {lesson.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <div className="sticky top-20 rounded-xl border border-border bg-white p-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <BookOpen size={18} className="text-primary-main" />
                <span className="text-sm text-text-secondary">
                  {course.lessons?.length || 0} Pelajaran
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Users size={18} className="text-primary-main" />
                <span className="text-sm text-text-secondary">
                  {course.students?.length || 0} Siswa terdaftar
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-primary-main" />
                <span className="text-sm text-text-secondary">
                  Akses selamanya
                </span>
              </div>
            </div>

            <hr className="my-5 border-border" />

            {isAuthenticated ? (
              <Button
                className="w-full"
                onClick={() => router.push(`/courses/${courseId}/enroll`)}
              >
                Daftar Materi
              </Button>
            ) : (
              <Button
                className="w-full"
                onClick={() => router.push(ROUTES.LOGIN)}
              >
                Login untuk Mendaftar
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
