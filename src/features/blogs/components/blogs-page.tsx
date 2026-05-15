'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useBlogs } from '@/hooks/use-blogs';
import { CardSkeleton } from '@/components/ui/skeleton';
import { ROUTES } from '@/config/constants';
import { formatDate, truncateText } from '@/lib/utils';

export function BlogsPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useBlogs({ page });

  const blogs = data?.blogs || [];
  const totalResult = data?.result || 0;

  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-text-primary md:text-3xl">
          Blog
        </h1>
        <p className="mt-2 text-text-secondary">
          Artikel dan informasi terbaru
        </p>

        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="text-lg text-text-secondary">Belum ada artikel</p>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <Link
                  key={blog._id}
                  href={ROUTES.BLOG_DETAILS(blog._id)}
                  className="group overflow-hidden rounded-xl border border-border bg-white transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  {blog.image && (
                    <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="line-clamp-2 text-base font-bold text-text-primary group-hover:text-primary-main transition-colors">
                      {blog.title}
                    </h3>
                    {blog.description && (
                      <p className="mt-2 line-clamp-2 text-sm text-text-secondary">
                        {truncateText(blog.description, 120)}
                      </p>
                    )}
                    {blog.createdAt && (
                      <p className="mt-3 text-xs text-text-disabled">
                        {formatDate(blog.createdAt)}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {blogs.length < totalResult && (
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
