'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpen, ChevronRight } from 'lucide-react';
import { useCurrentUser } from '@/hooks/use-auth';
import { useAuthStore } from '@/store/auth-store';
import { ROUTES } from '@/config/constants';
import { Skeleton } from '@/components/ui/skeleton';

export function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { data: user, isLoading } = useCurrentUser();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push(ROUTES.LOGIN);
    }
  }, [isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="mb-6 h-8 w-48" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const enrolledCourses = user?.enrolled || [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary md:text-3xl">
          Selamat Datang, {user?.name?.split(' ')[0] || 'Siswa'}! 👋
        </h1>
        <p className="mt-1 text-text-secondary">
          Lanjutkan pembelajaran kamu hari ini
        </p>
      </div>

      {/* Enrolled Courses */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-text-primary">
          Materi Saya
        </h2>
        {enrolledCourses.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-8 text-center">
            <BookOpen className="mx-auto mb-3 h-12 w-12 text-text-disabled" />
            <p className="text-text-secondary">Kamu belum terdaftar di materi apapun</p>
            <Link
              href={ROUTES.COURSES}
              className="mt-4 inline-block rounded-full bg-primary-main px-6 py-2 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
            >
              Jelajahi Materi
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {enrolledCourses.map((item, index) => (
              <Link
                key={index}
                href={ROUTES.CORRIDOR(item.courseDetails?._id || '')}
                className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 transition-all hover:border-primary-main hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-main/10">
                    <BookOpen size={20} className="text-primary-main" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary line-clamp-1">
                      {item.courseDetails?.title || 'Untitled'}
                    </h3>
                    <p className="text-xs text-text-secondary">Lanjutkan belajar</p>
                  </div>
                </div>
                <ChevronRight
                  size={18}
                  className="text-text-disabled group-hover:text-primary-main transition-colors"
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
