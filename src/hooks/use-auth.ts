'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPost } from '@/lib/api/client';
import { AUTH } from '@/lib/api/endpoints';
import type { User, AuthResponse } from '@/types';
import { useAuthStore } from '@/store/auth-store';

export function useCurrentUser() {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      const res = await apiGet<{ student: User }>(AUTH.PROFILE);
      return res.student;
    },
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  const { setAuthenticated } = useAuthStore();

  return useMutation({
    mutationFn: async (credentials: { mobile: string; password: string }) => {
      return apiPost<AuthResponse>(AUTH.LOGIN, credentials);
    },
    onSuccess: (data) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('AUTH', JSON.stringify(data));
      }
      setAuthenticated(true);
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const { setAuthenticated } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      return apiGet(AUTH.LOGOUT);
    },
    onSuccess: () => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('AUTH');
      }
      setAuthenticated(false);
      queryClient.clear();
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: async (data: {
      name: string;
      mobile: string;
      password: string;
      type: string;
    }) => {
      return apiPost(AUTH.REGISTER, data);
    },
  });
}
