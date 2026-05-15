'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { useBlog } from '@/hooks/use-blogs';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate } from '@/lib/utils';

interface BlogDetailPageProps {
  blogId: string;
}

export function BlogDetailPage({ blogId }: BlogDetailPageProps) {
  const router = useRouter();
  const { data, isLoading } = useBlog(blogId);
  const blog = data?.blog;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="mb-4 h-8 w-2/3" />
        <Skeleton className="mb-6 h-64 w-full rounded-xl" />
        <div className="space-y-3">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-lg text-text-secondary">Artikel tidak ditemukan</p>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-primary-main transition-colors"
      >
        <ArrowLeft size={16} />
        Kembali
      </button>

      <h1 className="text-2xl font-bold text-text-primary md:text-3xl lg:text-4xl">
        {blog.title}
      </h1>

      {/* Meta */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-text-secondary">
        {blog.author && (
          <div className="flex items-center gap-1.5">
            <User size={14} />
            <span>{blog.author.name}</span>
          </div>
        )}
        {blog.createdAt && (
          <div className="flex items-center gap-1.5">
            <Calendar size={14} />
            <span>{formatDate(blog.createdAt)}</span>
          </div>
        )}
      </div>

      {/* Image */}
      {blog.image && (
        <div className="relative mt-6 h-64 w-full overflow-hidden rounded-xl bg-gray-100 md:h-80">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 800px"
            priority
          />
        </div>
      )}

      {/* Content */}
      <div
        className="prose prose-lg mt-8 max-w-none text-text-primary"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </article>
  );
}
