'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPost, apiPatch, apiDelete } from '@/lib/api/client';
import { TASKS } from '@/lib/api/endpoints';
import type { Task, Submission } from '@/types';

interface TasksResponse {
  tasks: Task[];
}

interface SubmissionsResponse {
  submissions: Submission[];
}

export function useTasks(courseId: string) {
  return useQuery({
    queryKey: ['tasks', courseId],
    queryFn: () => apiGet<TasksResponse>(TASKS.BY_COURSE(courseId)),
    enabled: !!courseId,
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { title: string; description: string; courseId: string; dueDate?: string }) => {
      return apiPost(TASKS.CREATE, data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tasks', variables.courseId] });
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: { id: string; title?: string; description?: string; dueDate?: string }) => {
      return apiPatch(TASKS.UPDATE(id), data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return apiDelete(TASKS.DELETE(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export function useSubmitTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ taskId, content }: { taskId: string; content: string }) => {
      return apiPost(TASKS.SUBMIT(taskId), { content });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export function useTaskSubmissions(taskId: string) {
  return useQuery({
    queryKey: ['submissions', taskId],
    queryFn: () => apiGet<SubmissionsResponse>(TASKS.SUBMISSIONS(taskId)),
    enabled: !!taskId,
  });
}

export function useScoreSubmission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ taskId, score }: { taskId: string; score: number }) => {
      return apiPatch(TASKS.UPDATE(taskId), { score });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['submissions'] });
    },
  });
}
