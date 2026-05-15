'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPost, apiPatch, apiDelete } from '@/lib/api/client';
import { LESSONS } from '@/lib/api/endpoints';
import type { Lesson } from '@/types';

interface LessonsResponse {
  lessons: Lesson[];
}

export function useLessons(courseId: string) {
  return useQuery({
    queryKey: ['lessons', courseId],
    queryFn: () => apiGet<LessonsResponse>(LESSONS.BY_COURSE(courseId)),
    enabled: !!courseId,
  });
}

export function useCreateLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { title: string; content: string; courseId: string; videoUrl?: string }) => {
      return apiPost(LESSONS.CREATE, data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['lessons', variables.courseId] });
      queryClient.invalidateQueries({ queryKey: ['course', variables.courseId] });
    },
  });
}

export function useUpdateLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: { id: string; title?: string; content?: string; videoUrl?: string }) => {
      return apiPatch(LESSONS.UPDATE(id), data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lessons'] });
    },
  });
}

export function useDeleteLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return apiDelete(LESSONS.DELETE(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lessons'] });
    },
  });
}
