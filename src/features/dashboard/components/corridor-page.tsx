'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, BookOpen, FileText } from 'lucide-react';
import { useCourse } from '@/hooks/use-courses';
import { Skeleton } from '@/components/ui/skeleton';
import { ROUTES } from '@/config/constants';
import Link from 'next/link';

interface CorridorPageProps {
  courseId: string;
}

export function CorridorPage({ courseId }: CorridorPageProps) {
  const router = useRouter();
  const { data, isLoading } = useCourse(courseId);
  const course = data?.course;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="mb-4 h-8 w-48" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-lg text-text-secondary">Kelas tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={() => router.push(ROUTES.DASHBOARD)}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-primary-main transition-colors"
      >
        <ArrowLeft size={16} />
        Kembali ke Dashboard
      </button>

      <h1 className="mb-2 text-2xl font-bold text-text-primary">{course.title}</h1>
      <p className="mb-8 text-text-secondary">{course.description}</p>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Lessons */}
        <div>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-text-primary">
            <BookOpen size={20} className="text-primary-main" />
            Materi Pelajaran
          </h2>
          <div className="space-y-2">
            {course.lessons && course.lessons.length > 0 ? (
              course.lessons.map((lesson, index) => (
                <Link
                  key={lesson._id}
                  href={`/dashboard/lesson/${lesson._id}`}
                  className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:border-primary-main hover:bg-primary-main/5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-main text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-text-primary">
                    {lesson.title}
                  </span>
                </Link>
              ))
            ) : (
              <p className="text-sm text-text-secondary">Belum ada materi</p>
            )}
          </div>
        </div>

        {/* Tasks */}
        <div>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-text-primary">
            <FileText size={20} className="text-primary-main" />
            Tugas
          </h2>
          <div className="space-y-2">
            {course.tasks && course.tasks.length > 0 ? (
              course.tasks.map((task) => (
                <Link
                  key={task._id}
                  href={`/dashboard/submission/${task._id}`}
                  className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:border-primary-main hover:bg-primary-main/5"
                >
                  <FileText size={18} className="text-text-disabled" />
                  <div>
                    <span className="text-sm font-medium text-text-primary">
                      {task.title}
                    </span>
                    {task.dueDate && (
                      <p className="text-xs text-text-secondary">
                        Tenggat: {new Date(task.dueDate).toLocaleDateString('id-ID')}
                      </p>
                    )}
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-sm text-text-secondary">Belum ada tugas</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
