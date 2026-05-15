'use client';

import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/lib/api/client';
import { BLOGS } from '@/lib/api/endpoints';
import type { Blog, BlogCategory } from '@/types';

interface BlogsResponse {
  blogs: Blog[];
  result: number;
}

export function useBlogs(params?: { page?: number; limit?: number }) {
  const { page = 1, limit = 6 } = params || {};

  return useQuery({
    queryKey: ['blogs', { page, limit }],
    queryFn: () => apiGet<BlogsResponse>(`${BLOGS.ALL}?limit=${page * limit}`),
    staleTime: 2 * 60 * 1000,
  });
}

export function useBlog(blogId: string) {
  return useQuery({
    queryKey: ['blog', blogId],
    queryFn: () => apiGet<{ blog: Blog }>(BLOGS.SINGLE(blogId)),
    enabled: !!blogId,
  });
}

export function useBlogCategories() {
  return useQuery({
    queryKey: ['blogCategories'],
    queryFn: () => apiGet<{ categories: BlogCategory[] }>(BLOGS.CATEGORIES),
    staleTime: 10 * 60 * 1000,
  });
}
