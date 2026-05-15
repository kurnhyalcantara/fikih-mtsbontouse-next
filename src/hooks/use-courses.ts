'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPatch } from '@/lib/api/client';
import { COURSES } from '@/lib/api/endpoints';
import type { Course, CourseCategory, PaginationParams } from '@/types';

interface CoursesResponse {
  courses: Course[];
  result: number;
}

export function useCourses(params?: PaginationParams) {
  const { page = 1, limit = 8, search = '', category = '' } = params || {};

  return useQuery({
    queryKey: ['courses', { page, limit, search, category }],
    queryFn: async () => {
      const queryParams = new URLSearchParams();
      queryParams.set('limit', String(page * limit));
      if (category) queryParams.set('category', category);
      if (search) queryParams.set('title[regex]', search);

      return apiGet<CoursesResponse>(`${COURSES.ALL}?${queryParams.toString()}`);
    },
    staleTime: 2 * 60 * 1000,
  });
}

export function useCourse(courseId: string) {
  return useQuery({
    queryKey: ['course', courseId],
    queryFn: () => apiGet<{ course: Course }>(COURSES.SINGLE(courseId)),
    enabled: !!courseId,
  });
}

export function useCourseCategories() {
  return useQuery({
    queryKey: ['courseCategories'],
    queryFn: () => apiGet<{ categories: CourseCategory[] }>(COURSES.CATEGORIES),
    staleTime: 10 * 60 * 1000,
  });
}

export function useEnrollCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ courseId, enrolled }: { courseId: string; enrolled: unknown[] }) => {
      return apiPatch(COURSES.ENROLL(courseId), { enrolled });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
}
