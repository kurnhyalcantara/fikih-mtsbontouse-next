'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, PenSquare, FileText, Plus } from 'lucide-react';
import Link from 'next/link';
import { useCurrentUser } from '@/hooks/use-auth';
import { useAuthStore } from '@/store/auth-store';
import { ROUTES } from '@/config/constants';
import { Skeleton } from '@/components/ui/skeleton';

export function InstructorDashboardPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { data: user, isLoading } = useCurrentUser();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push(ROUTES.LOGIN);
    } else if (user && user.type !== 'instructor') {
      router.push(ROUTES.DASHBOARD);
    }
  }, [isAuthenticated, user, router]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="mb-6 h-8 w-48" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const quickActions = [
    {
      icon: <Plus size={24} />,
      title: 'Buat Materi Baru',
      description: 'Tambah materi pembelajaran',
      href: ROUTES.CREATE_COURSE,
    },
    {
      icon: <PenSquare size={24} />,
      title: 'Buat Blog',
      description: 'Tulis artikel baru',
      href: ROUTES.CREATE_BLOG,
    },
    {
      icon: <BookOpen size={24} />,
      title: 'Kelola Materi',
      description: 'Edit dan atur materi',
      href: ROUTES.COURSES,
    },
    {
      icon: <FileText size={24} />,
      title: 'Kelola Blog',
      description: 'Edit dan atur artikel',
      href: '/instructor/blogs',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary md:text-3xl">
          Dashboard Instruktur
        </h1>
        <p className="mt-1 text-text-secondary">
          Selamat datang kembali, {user?.name?.split(' ')[0] || 'Instruktur'}
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action, index) => (
          <Link
            key={index}
            href={action.href}
            className="group rounded-xl border border-border bg-white p-6 transition-all hover:border-primary-main hover:shadow-md"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-main/10 text-primary-main group-hover:bg-primary-main group-hover:text-white transition-colors">
              {action.icon}
            </div>
            <h3 className="font-bold text-text-primary">{action.title}</h3>
            <p className="mt-1 text-sm text-text-secondary">{action.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
